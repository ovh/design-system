import { type ComponentVariant } from '@ovhcloud/ods-recipes';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { type Plugin } from 'vite';
import guidesInventory from './src/content/guides/guides.json';
import helpersInventory from './src/content/helpers/helpers.json';
import { extractStorySources, orderStories } from './src/demo/extractSource';
import { LOCALES } from '../ods-react/src/utils/locales';
import { componentOutline } from './src/doc/componentOutline';
import { CHART_SERIES_COLORS } from './src/doc/ports/constants/chartColors';
import { TOKEN_CATEGORY, type Token } from './src/doc/ports/constants/designTokens';
import { categorizeTokens, declaredTokens, splitPaletteTokens } from './src/doc/ports/helpers/designTokens';
import { createUniqueSlugs, slugify } from './src/doc/slug';
import { parseHelper, parseTechnicalSpec, type PropRow } from './src/doc/tech/typedoc';

/* The llms invariant (CDC P1): the platform emits its llms output natively at
   build time, from the exact same sources the pages render (MDX content,
   raw CSF stories, typedoc JSON) — no post-build scraping of the DOM.

   The output honors the contract of the previous extractor, spec'd by
   packages/docs/scripts/verify-llms.sh: same file naming, front-matter
   keys (title/slug/category/type/version/tokens/source), navigation files
   with relative links, absolute versioned front-matter sources, aggregate
   documents and the machine-readable llms-index.json. */

const here = dirname(fileURLToPath(import.meta.url));

const VERSION: string = JSON.parse(readFileSync(resolve(here, '../../lerna.json'), 'utf8')).version;
const BASE_URL = `https://ovh.github.io/design-system/v${VERSION}`;
const LLMS_URL = `${BASE_URL}/llms`;
const SITE_NAME = 'OVHcloud Design System';
const SITE_DESCRIPTION = 'OVHcloud Design System is a collection of assets, guidelines and UI components for building consistent user experiences across OVHcloud products';

// Rough token estimate (~4 characters per token) — same heuristic as the
// previous pipeline, good enough for context budgeting.
const estimateTokens = (text: string): number => Math.ceil(text.length / 4);

/* ------------------------------------------------------------------ *
 * Content inventory. Components and their pages are discovered from the
 * migrated content itself, and so is the guide list (src/content/guides);
 * guides carry their legacy llms slug so consumer URLs survive the platform
 * switch (naming came from Storybook title paths).
 * Excluded, as before: changelog, the llm-documentation meta page, tools.
 * ------------------------------------------------------------------ */

interface GuideEntry {
  mdx: string;
  slug: string;
  stories?: string;
  title: string;
}

/* The guide inventory (per-guide legacy slug/title metadata + the exclusion
   list) lives in src/content/guides/guides.json, next to the content it
   describes: this emitter, verify-llms.sh and the legacy ?path= redirects in
   src/main.tsx all consume that single file. discoverGuides() cross-checks it
   against the filesystem and fails the build loudly on any drift; exclusions
   are validated too — one without an MDX file fails the build. */
const GUIDE_EXCLUSIONS = new Set<string>(guidesInventory.exclusions);
const GUIDES: GuideEntry[] = guidesInventory.guides;

function discoverGuides(): GuideEntry[] {
  const all = readdirSync(resolve(here, 'src', 'content', 'guides'))
    .filter((name) => name.endsWith('.mdx'))
    .map((name) => name.slice(0, -'.mdx'.length));
  const found = all.filter((name) => !GUIDE_EXCLUSIONS.has(name));
  const mapped = GUIDES.map((guide) => guide.mdx);
  const unmapped = found.filter((name) => !mapped.includes(name));
  const stale = mapped.filter((name) => !found.includes(name));
  const duplicated = mapped.filter((name, index) => mapped.indexOf(name) !== index);
  const deadExclusions = [...GUIDE_EXCLUSIONS].filter((name) => !all.includes(name));
  if (unmapped.length || stale.length || duplicated.length || deadExclusions.length) {
    throw new Error(`llms: guide inventory drift — ${[
      ...unmapped.map((name) => `src/content/guides/${name}.mdx has no guides.json entry (add one, or exclude it explicitly)`),
      ...stale.map((name) => `guides.json entry '${name}' has no MDX file left`),
      ...duplicated.map((name) => `guides.json lists '${name}' more than once`),
      ...deadExclusions.map((name) => `guides.json exclusion '${name}' matches no MDX file`),
    ].join('; ')}`);
  }
  return GUIDES;
}

// Shared with the "View as Markdown" link (src/doc/llmsFile.ts): one inventory.
const HELPERS = helpersInventory;

const titleize = (kebab: string): string => kebab.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join(' ');
const humanize = (storyName: string): string => storyName.replace(/([a-z0-9])([A-Z])/g, '$1 $2');

/* ------------------------------------------------------------------ *
 * Source readers
 * ------------------------------------------------------------------ */

function readStories(ref: string): Record<string, string> {
  const name = ref.split('/')[1];
  const path = resolve(here, `./stories/${ref}/${name}.stories.tsx`);
  return existsSync(path) ? extractStorySources(readFileSync(path, 'utf8')) : {};
}

function readJson(path: string): unknown | null {
  const abs = resolve(here, path);
  return existsSync(abs) ? JSON.parse(readFileSync(abs, 'utf8')) : null;
}

/* A workspace package whose build is missing contributes nothing to the llms files, and nothing says so: warn once. */
const warnedBuilds = new Set<string>();
function readBuild<T>(path: string, pkg: string): T | null {
  const json = readJson(path) as T | null;
  if (json === null && !warnedBuilds.has(path)) {
    warnedBuilds.add(path);
    console.warn(`llms: ${path} is missing, so the ${pkg} entries are left out of the llms files (run pnpm --filter ${pkg} run build:prod)`);
  }
  return json;
}

/* ------------------------------------------------------------------ *
 * Build-time invariants over the component inventory. Two silent-drift
 * traps become hard build failures here:
 * - a renamed/typo'd stories file would drop every example from the llms
 *   output (readStories falls back to {}) and make the app route redirect
 *   to the homepage — every content component must have its stories file;
 * - the 'new'/'deprecated' badges COMPONENT_PAGES hardcodes in the nav
 *   model must mirror each story meta's `tags` (the same source Storybook
 *   displayed), in both directions.
 * ------------------------------------------------------------------ */

function checkComponentInvariants(componentKeys: string[]): void {
  const model = readFileSync(resolve(here, 'src/nav/model.ts'), 'utf8');
  const block = /const COMPONENT_PAGES[^=]*=\s*\[([\s\S]*?)\n\];/.exec(model)?.[1];
  const tuples = block ? [...block.matchAll(/\[\s*'([^']+)'\s*,\s*'[^']*'\s*(?:,\s*'([^']+)'\s*)?\]/g)] : [];
  if (!tuples.length) {
    throw new Error('llms: COMPONENT_PAGES not found in src/nav/model.ts — the badge drift check cannot run, update its parsing in vite-plugin-llms.ts');
  }
  const badges = new Map(tuples.map((tuple) => [tuple[1], tuple[2]]));

  for (const key of componentKeys) {
    const storiesPath = `stories/components/${key}/${key}.stories.tsx`;
    if (!existsSync(resolve(here, storiesPath))) {
      throw new Error(`llms: component 'src/content/components/${key}' has no stories file — expected ${storiesPath}`);
    }
    if (!badges.has(key)) {
      throw new Error(`llms: component '${key}' has no COMPONENT_PAGES entry in src/nav/model.ts`);
    }
    const meta = /^const meta[^=]*=\s*\{[\s\S]*?^\};/m.exec(readFileSync(resolve(here, storiesPath), 'utf8'))?.[0];
    if (!meta) {
      throw new Error(`llms: story meta not found in ${storiesPath} — the badge drift check cannot run, update its parsing in vite-plugin-llms.ts`);
    }
    const tags = [...(/tags:\s*\[([^\]]*)\]/.exec(meta)?.[1] ?? '').matchAll(/['"]([^'"]+)['"]/g)].map((match) => match[1]);
    const tagged = tags.includes('deprecated') ? 'deprecated' : tags.includes('new') ? 'new' : undefined;
    const badge = badges.get(key);
    const mirrored = badge === 'new' || badge === 'deprecated' ? badge : undefined;
    if (mirrored !== tagged) {
      throw new Error(`llms: badge drift on '${key}' — src/nav/model.ts declares ${mirrored ? `badge '${mirrored}'` : 'no status badge'} but ${storiesPath} meta tags declare ${tagged ? `'${tagged}'` : `neither 'new' nor 'deprecated'`}; align COMPONENT_PAGES with the story tags`);
    }
  }
}

/* Every component page follows the same outline, so readers (and the llms
   output) find a section at the same place on every page. The check requires
   an identity card, a level-3 "Dos & Don'ts" and the level-2 sections below in
   this order, but not where the card and the "Dos & Don'ts" sit (under
   Overview and Usage by convention). Placement and Variation are optional (not
   every component has a placement rule or variants); other level-2 headings
   are ignored, wherever they sit. A page that misses a required item yet is
   listed in COMPONENT_SECTION_GAPS, and the build fails once the page gets it,
   so that the entry is removed. Headings inside MDX comments and code blocks
   do not count, as they are not rendered (componentOutline.ts). */
const COMPONENT_SECTIONS = ['Overview', 'Usage', 'Placement', 'Behavior', 'Variation', 'Navigation', 'Accessibility'];
const OPTIONAL_COMPONENT_SECTIONS = new Set(['Placement', 'Variation']);
const COMPONENT_SECTION_GAPS: Record<string, string[]> = {
  card: ['Behavior'],
  divider: ['Behavior'],
  drawer: ["Dos & Don'ts"],
  'file-thumbnail': ["Dos & Don'ts"],
  logo: ['Behavior'],
  markdown: ["Dos & Don'ts"],
  medium: ['Behavior'],
  'message-bubble': ['Navigation', 'Accessibility'],
};

function checkComponentStructure(componentKeys: string[]): void {
  const errors: string[] = [];
  const required = [...COMPONENT_SECTIONS.filter((label) => !OPTIONAL_COMPONENT_SECTIONS.has(label)), "Dos & Don'ts", 'IdentityCard'];

  for (const [key, gaps] of Object.entries(COMPONENT_SECTION_GAPS)) {
    if (!componentKeys.includes(key)) {
      errors.push(`COMPONENT_SECTION_GAPS lists '${key}', which has no component page`);
    }
    const unknown = gaps.filter((label) => !required.includes(label));
    if (unknown.length) {
      errors.push(`COMPONENT_SECTION_GAPS lists [${unknown.join(', ')}] for '${key}', which are not required items`);
    }
  }

  for (const key of componentKeys) {
    const { hasIdentityCard, headings: allHeadings } = componentOutline(readFileSync(resolve(here, `src/content/components/${key}/documentation.mdx`), 'utf8'));
    const headings = (level: number): string[] => allHeadings.filter((heading) => heading.level === level).map((heading) => heading.label);
    const sections = headings(2).filter((label) => COMPONENT_SECTIONS.includes(label));
    const gaps = COMPONENT_SECTION_GAPS[key] ?? [];
    const missing = [
      ...COMPONENT_SECTIONS.filter((label) => !OPTIONAL_COMPONENT_SECTIONS.has(label) && !sections.includes(label)),
      ...(headings(3).includes("Dos & Don'ts") ? [] : ["Dos & Don'ts"]),
      ...(hasIdentityCard ? [] : ['IdentityCard']),
    ];
    const unexpected = missing.filter((label) => !gaps.includes(label));
    const filled = gaps.filter((label) => !missing.includes(label));
    const ordered = [...sections].sort((a, b) => COMPONENT_SECTIONS.indexOf(a) - COMPONENT_SECTIONS.indexOf(b));

    if (unexpected.length) {
      const dosLevels = allHeadings.filter((heading) => heading.label === "Dos & Don'ts" && heading.level !== 3).map((heading) => heading.level);
      const hint = unexpected.includes("Dos & Don'ts") && dosLevels.length ? ` ("Dos & Don'ts" is at level ${dosLevels.join(', ')}, expected level 3)` : '';
      errors.push(`'${key}' misses [${unexpected.join(', ')}]${hint}`);
    }
    if (filled.length) {
      errors.push(`'${key}' now has [${filled.join(', ')}]: remove it from COMPONENT_SECTION_GAPS`);
    }
    if (sections.join() !== ordered.join()) {
      errors.push(`'${key}' sections are out of order: [${sections.join(', ')}], expected [${ordered.join(', ')}]`);
    }
  }
  if (errors.length) {
    throw new Error(`llms: component page structure (see COMPONENT_SECTIONS in vite-plugin-llms.ts):\n- ${errors.join('\n- ')}`);
  }
}

/* ------------------------------------------------------------------ *
 * Design tokens, rendered from the same theme data as the page
 * (packages/themes build output + the shared categorize/split helpers).
 * ------------------------------------------------------------------ */

function tokensTable(tokens: Token[]): string {
  return `| Token | Value |\n|---|---|\n${tokens.map((token) => `| \`${token.name}\` | \`${token.value}\` |`).join('\n')}`;
}

function renderDesignTokens(): string | null {
  const theme = readJson('../themes/dist/aluminium/light.tokens.json') as { refs?: Record<string, string>, root?: Record<string, string> } | null;
  if (!theme?.root) {
    return null;
  }
  const byCategory = categorizeTokens(declaredTokens({ refs: theme.refs, root: theme.root }));
  const { monoColors, opacities, palettes } = splitPaletteTokens(byCategory[TOKEN_CATEGORY.palette]);

  // Same sections as the DesignTokens port.
  const SECTIONS: [string, TOKEN_CATEGORY][] = [
    ['Color', TOKEN_CATEGORY.color],
    ['Size', TOKEN_CATEGORY.size],
    ['Font', TOKEN_CATEGORY.font],
    ['Focus', TOKEN_CATEGORY.focus],
    ['Elevation', TOKEN_CATEGORY.elevation],
    ['Motion', TOKEN_CATEGORY.motion],
    ['Other', TOKEN_CATEGORY.other],
  ];
  return [
    '## Theme Variables',
    ...SECTIONS
      .filter(([, category]) => byCategory[category].length > 0)
      .map(([label, category]) => `### ${label}\n\n${tokensTable(byCategory[category])}`),
    '## Color Palettes',
    ...palettes.map((palette) => tokensTable(palette)),
    tokensTable(monoColors),
    `### Opacity\n\n${tokensTable(opacities)}`,
  ].join('\n\n');
}

/* ------------------------------------------------------------------ *
 * MDX → markdown. The content MDX is import-free (contract components
 * only), so a fence-aware transform of the known tags is enough.
 * ------------------------------------------------------------------ */

function parseAttrs(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const attrRe = /(\w+)=(?:"([^"]*)"|\{\s*'([^']*)'\s*\}|\{\s*"([^"]*)"\s*\}|\{\s*([^{}]*?)\s*\})/g;
  let match: RegExpExecArray | null;
  while ((match = attrRe.exec(raw)) !== null) {
    attrs[match[1]] = match[2] ?? match[3] ?? match[4] ?? match[5] ?? '';
  }
  return attrs;
}

// '- Do this' quoted JS string array items → markdown list lines.
function parseStringArray(raw: string): string[] {
  return [...raw.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].replace(/\\'/g, "'"));
}

interface MdxContext {
  pageUrl: string;
  story: (name: string, from?: string) => string | null;
}

function transformProse(text: string, ctx: MdxContext): string {
  let out = text.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');

  out = out.replace(/<Heading([^>]*)\/>/g, (_, raw) => {
    const { label, level } = parseAttrs(raw);
    return `${'#'.repeat(Number(level) || 2)} ${label}`;
  });

  out = out.replace(/<IdentityCard([^>]*?)>([\s\S]*?)<\/IdentityCard>/g, (_, raw, children) => {
    const { figmaLink, githubUrl, name } = parseAttrs(raw);
    const aliases = parseStringArray(/aliases=\{\s*\[([\s\S]*?)\]\s*\}/.exec(raw)?.[1] ?? '');
    const rows = [
      `| Name | ${name} |`,
      aliases.length ? `| Also known as | ${aliases.join(', ')} |` : '',
      figmaLink ? `| Design | ${figmaLink} |` : '',
      githubUrl ? `| Source | ${githubUrl} |` : '',
    ].filter(Boolean);
    return `${children.trim()}\n\n| | |\n|---|---|\n${rows.join('\n')}`;
  });

  out = out.replace(/<BestPractices([\s\S]*?)\/>/g, (_, raw) => {
    const dos = parseStringArray(/dos=\{\s*\[([\s\S]*?)\]\s*\}/.exec(raw)?.[1] ?? '');
    const donts = parseStringArray(/donts=\{\s*\[([\s\S]*?)\]\s*\}/.exec(raw)?.[1] ?? '');
    return `**Do**\n\n${dos.join('\n')}\n\n**Don't**\n\n${donts.join('\n')}`;
  });

  out = out.replace(/<HelperSpecification([^>]*)\/>/g, (_, raw) => {
    const { name } = parseAttrs(raw);
    const utils = readJson('../ods-react/documentation/utils.json');
    const spec = utils ? parseHelper(utils as never, name) : null;
    if (!spec) {
      return '';
    }
    const args = spec.args.map((arg) => `| \`${arg.name}\` | \`${arg.type}\` | ${arg.default ?? '-'} | ${arg.description.replace(/\n/g, ' ')} |`);
    const links = spec.links.map((link) => `- [${link.label}](${link.href})`);
    return [
      spec.description,
      '',
      '| Argument | Type | Default | Description |',
      '|---|---|---|---|',
      ...args,
      ...(links.length ? ['', ...links] : []),
    ].join('\n');
  });

  out = out.replace(/<DocLink\s+to="([^"]*)"[^>]*>([\s\S]*?)<\/DocLink>/g, (_, to, label) => `[${label.trim()}](${BASE_URL}${to})`);
  out = out.replace(/<ExternalLink\s+href="([^"]*)"[^>]*>([\s\S]*?)<\/ExternalLink>/g,
    (_, href, label) => `[${label.trim()}](${href.startsWith('/') ? BASE_URL + href : href})`);
  out = out.replace(/<DownloadLink\s+file="([^"]*)"[^>]*>([\s\S]*?)<\/DownloadLink>/g, (_, file, label) => `[${label.trim()}](${BASE_URL}/${file})`);
  out = out.replace(/<Kbd[^>]*>([\s\S]*?)<\/Kbd>/g, (_, key) => `\`${key.trim()}\``);
  out = out.replace(/<MessageBody[^>]*>([\s\S]*?)<\/MessageBody>/g, (_, body) => `\n> ${body.trim().replace(/\n\s*/g, '\n> ')}\n`);
  out = out.replace(/<AccordionTrigger[^>]*>([\s\S]*?)<\/AccordionTrigger>/g, (_, question) => `\n**${question.trim()}**\n`);

  // Data-driven ports render from the same data as the pages.
  out = out.replace(/<DesignTokens\s*\/>/g, () => renderDesignTokens() ?? `_Interactive content — see ${ctx.pageUrl}_`);
  out = out.replace(/<ChartColorCards\s*\/>/g,
    () => `| Series | Color |\n|---|---|\n${CHART_SERIES_COLORS.map((color, i) => `| ${i + 1} | \`${color}\` |`).join('\n')}`);
  out = out.replace(/<OdsLocaleList\s*\/>/g, () => LOCALES.map((locale) => `- ${locale}`).join('\n'));
  out = out.replace(/<TokenPreview[^>]*token=\{\{([^}]*)\}\}[^>]*\/>/g, (_, inner) => {
    const name = /name:\s*'([^']*)'/.exec(inner)?.[1];
    const value = /value:\s*'([^']*)'/.exec(inner)?.[1];
    return name ? `<code>${name}</code>${value ? ` (default: <code>${value}</code>)` : ''}` : '';
  });

  // Live/interactive-only ports (recipe browser, form demos): point at the
  // page instead.
  out = out.replace(/<(Recipes|FormData|Component)\b[^>]*\/>/g,
    `_Interactive content — see ${ctx.pageUrl}_`);

  // Last of the tag ports: the story source it inserts is code, which the ports above would rewrite
  // (an AccordionTrigger turned into a bold label).
  out = out.replace(/<Canvas([^>]*)\/>/g, (_, raw) => {
    const { from, source, story } = parseAttrs(raw);
    if (source === 'none' || !story) {
      return '';
    }
    const code = ctx.story(story, from);
    return code ? `\`\`\`tsx\n${code}\n\`\`\`` : '';
  });

  // Leftover contract/ODS tags: drop the tags from PROSE, keep their text
  // content. Code is quoted verbatim and must survive: fences (the story
  // sources Canvas inserted above, R2) and inline code spans (`<Toggle />`)
  // both pass through untouched.
  const stripTags = (text: string): string => text.replace(/<\/?[A-Z]\w*(?:\s[^>]*?)?\/?>/g, '');
  // Split with capture groups: odd indices are the captures. Index parity is
  // the reliable discriminator — a startsWith('`') check would misfire on
  // unmatched remainders that merely begin with a backtick (``double``,
  // unclosed or newline-spanning spans) and skip stripping the whole segment.
  out = out
    .split(/(```[\s\S]*?```)/)
    .map((part, i) => (i % 2 === 1
      ? part
      : part.split(/(`[^`\n]+`)/).map((segment, j) => (j % 2 === 1 ? segment : stripTags(segment))).join('')))
    .join('');

  return out.replace(/\n{3,}/g, '\n\n');
}

function mdxToMarkdown(source: string, ctx: MdxContext): string {
  // Fences pass through untouched; only prose between them is transformed.
  return source
    .split(/(```[\s\S]*?```)/)
    .map((segment, i) => (i % 2 === 1 ? segment : transformProse(segment, ctx)))
    .join('')
    .trim();
}

/* ------------------------------------------------------------------ *
 * Documents
 * ------------------------------------------------------------------ */

interface Doc {
  body: string;
  category: 'component' | 'generic';
  filename: string;
  slug: string;
  title: string;
  tokens: number;
  type: 'documentation' | 'examples' | 'overview' | 'technical-information';
}

function makeDoc(partial: Omit<Doc, 'tokens'>): Doc {
  return { ...partial, tokens: estimateTokens(partial.body) };
}

function frontMatter(doc: Doc): string {
  return [
    '---',
    `title: "${doc.title}"`,
    `slug: ${doc.slug}`,
    `category: ${doc.category}`,
    `type: ${doc.type}`,
    `version: ${VERSION}`,
    `tokens: ${doc.tokens}`,
    `source: ${LLMS_URL}/${doc.filename}`,
    '---',
  ].join('\n');
}

const render = (doc: Doc): string => `${frontMatter(doc)}\n\n${doc.body}\n`;

function propsTable(props: PropRow[]): string {
  const rows = props.map((prop) =>
    `| \`${prop.name}\` | \`${prop.type}\` | ${prop.optional ? 'No' : 'Yes'} | ${prop.default || '-'} | ${prop.description.replace(/\n/g, ' ')}${prop.deprecated ? ' (deprecated)' : ''} |`);
  return ['| Property | Type | Required | Default | Description |', '|---|---|---|---|---|', ...rows].join('\n');
}

function componentDocs(component: string): { docs: Doc[], pages: Record<string, Doc> } {
  const title = titleize(component);
  const pageUrl = `${BASE_URL}/components/${component}`;
  const stories = readStories(`components/${component}`);
  const ctx: MdxContext = {
    pageUrl,
    story: (name, from) => (from ? readStories(`components/${from}`)[name] : stories[name]) ?? null,
  };

  const mdx = readFileSync(resolve(here, `src/content/components/${component}/documentation.mdx`), 'utf8');
  const documentation = makeDoc({
    body: `# ${title}\n\n${mdxToMarkdown(mdx, ctx)}`,
    category: 'component',
    filename: `react-components-${component}--documentation.txt`,
    slug: component,
    title,
    type: 'documentation',
  });

  const publicStories = orderStories(Object.keys(stories)).map((name) => [name, stories[name]] as const);
  const examples = publicStories.length
    ? makeDoc({
      body: `# ${title}\n\n${publicStories.map(([name, source]) => `## ${humanize(name)}\n\n\`\`\`tsx\n${source}\n\`\`\``).join('\n\n')}`,
      category: 'component',
      filename: `react-components-${component}--examples.txt`,
      slug: component,
      title,
      type: 'examples',
    })
    : null;

  const typedoc = readJson(`../ods-react/src/components/${component}/documentation/${component}.json`);
  const cssVariables = readJson(`../ods-react/src/components/${component}/documentation/cssVariable.json`) as Record<string, string> | null;
  let technical: Doc | null = null;
  let mainProps: PropRow[] = [];
  if (typedoc) {
    const spec = parseTechnicalSpec(typedoc as never, component.replace(/-/g, ''));
    mainProps = spec.components[0]?.props ?? [];
    const sections = [
      ...spec.components.map((comp) => [
        `## ${comp.name}`,
        comp.nativeElement ? `\nThis component extends all the native \`<${comp.nativeElement}>\` attributes.` : '',
        comp.props.length ? `\n${propsTable(comp.props)}` : '\n_No specific property._',
      ].join('\n')),
      ...(spec.enums.length ? [`## Enums\n\n${spec.enums.map((en) => `### ${en.name}${en.deprecated ? ' (deprecated)' : ''}\n\n${en.members.map((m) => `- \`${m.name}\` = \`${m.value}\``).join('\n')}`).join('\n\n')}`] : []),
      ...(spec.unions.length ? [`## Types\n\n${spec.unions.map((u) => `- \`${u.name}\`: \`${u.value}\``).join('\n')}`] : []),
      ...(cssVariables && Object.keys(cssVariables).length
        ? [`## CSS Variables\n\n| Variable | Default value |\n|---|---|\n${Object.entries(cssVariables).map(([name, value]) => `| \`${name}\` | \`${value}\` |`).join('\n')}`]
        : []),
    ];
    technical = makeDoc({
      body: `# ${title}\n\n${sections.join('\n\n')}`,
      category: 'component',
      filename: `react-components-${component}--technical-information.txt`,
      slug: component,
      title,
      type: 'technical-information',
    });
  }

  const intro = mdx.trimStart().startsWith('_') ? mdx.trimStart().split('\n')[0] : '';
  const overview = makeDoc({
    body: [
      `# ${title}`,
      intro,
      mainProps.length ? `## Props\n\n${propsTable(mainProps)}` : '',
      publicStories.length ? `## Examples\n\n${publicStories.map(([name]) => `- ${humanize(name)}`).join('\n')}` : '',
      '## Documentation pages',
      [
        `- [Documentation](./${documentation.filename})`,
        technical ? `- [Technical Information](./${technical.filename})` : '',
        examples ? `- [Examples](./${examples.filename})` : '',
      ].filter(Boolean).join('\n'),
    ].filter(Boolean).join('\n\n'),
    category: 'component',
    filename: `react-components-${component}.txt`,
    slug: component,
    title,
    type: 'overview',
  });

  const pages: Record<string, Doc> = { overview, documentation };
  if (technical) {
    pages['technical-information'] = technical;
  }
  if (examples) {
    pages.examples = examples;
  }
  return { docs: Object.values(pages), pages };
}

function guideDoc(entry: GuideEntry): Doc {
  const mdx = readFileSync(resolve(here, `src/content/guides/${entry.mdx}.mdx`), 'utf8');
  const ctx: MdxContext = {
    pageUrl: `${BASE_URL}/guides/${entry.mdx}`,
    story: (name, from) => readStories(from ? `components/${from}` : entry.stories ?? '')[name] ?? null,
  };
  return makeDoc({
    body: `# ${entry.title}\n\n${mdxToMarkdown(mdx, ctx)}`,
    category: 'generic',
    filename: `${entry.slug}.txt`,
    slug: entry.slug,
    title: entry.title,
    type: 'overview',
  });
}

function helperDocs(helper: typeof HELPERS[number]): Doc[] {
  const stories = readStories(helper.stories);
  const ctx: MdxContext = {
    pageUrl: `${BASE_URL}/helpers/${helper.mdx}`,
    story: (name, from) => (from ? readStories(`components/${from}`)[name] : stories[name]) ?? null,
  };
  const mdx = readFileSync(resolve(here, `src/content/helpers/${helper.mdx}.mdx`), 'utf8');
  const documentation = makeDoc({
    body: `# ${helper.name}\n\n${mdxToMarkdown(mdx, ctx)}`,
    category: 'generic',
    filename: `${helper.slug}--documentation.txt`,
    slug: helper.slug,
    title: helper.name,
    type: 'documentation',
  });
  const utils = readJson('../ods-react/documentation/utils.json');
  const spec = utils ? parseHelper(utils as never, helper.name) : null;
  const overview = makeDoc({
    body: [
      `# ${helper.name}`,
      spec?.description ?? '',
      spec?.args.length ? `## Arguments\n\n| Argument | Type | Default | Description |\n|---|---|---|---|\n${spec.args.map((arg) => `| \`${arg.name}\` | \`${arg.type}\` | ${arg.default ?? '-'} | ${arg.description.replace(/\n/g, ' ')} |`).join('\n')}` : '',
      `## Documentation pages\n\n- [Documentation](./${documentation.filename})`,
    ].filter(Boolean).join('\n\n'),
    category: 'generic',
    filename: `${helper.slug}.txt`,
    slug: helper.slug,
    title: helper.name,
    type: 'overview',
  });
  return [overview, documentation];
}

interface RecipeData {
  description?: string;
  name: string;
  odsComponents: string[];
  source: Record<string, unknown>;
  tags: string[];
  variants?: ComponentVariant[];
}

function readRecipes(): Record<string, RecipeData> | null {
  return readBuild<{ component?: Record<string, RecipeData> }>('../ods-recipes/dist/ods-recipes.json', '@ovhcloud/ods-recipes')?.component ?? null;
}

/* Types and constants (BUTTON_SIZE, type Foo) are not components. */
const componentNames = (names: string[]): string[] => names.filter((name) => !name.startsWith('type ') && !/^[A-Z0-9_]+$/.test(name));

function recipesDoc(): Doc | null {
  const recipes = readRecipes();
  if (!recipes) {
    return null;
  }
  const sections = Object.values(recipes).map((recipe) => [
    `## ${recipe.name}`,
    recipe.description ?? '',
    recipe.tags?.length ? `Tags: ${recipe.tags.join(', ')}` : '',
    recipe.variants?.length ? ['Variants:', ...recipe.variants.map((variant) => `- ${variant.name}: ${variant.description}`)].join('\n') : '',
    recipe.odsComponents?.length ? `ODS components used: ${componentNames(recipe.odsComponents).join(', ')}` : '',
  ].filter(Boolean).join('\n\n'));
  return makeDoc({
    body: `# Components\n\nProven UI patterns (recipes) combining several ODS components. Each recipe ships copyable source code in the online documentation: ${BASE_URL}/recipes/components\n\n${sections.join('\n\n')}`,
    category: 'generic',
    filename: 'recipes-components.txt',
    slug: 'recipes-components',
    title: 'Components',
    type: 'overview',
  });
}

interface WebsiteVariant {
  description?: string;
  name: string;
}

interface WebsiteData {
  name: string;
  odsComponents: string[];
  readme: string;
  tags: string[];
  variants?: WebsiteVariant[];
}

interface WebsiteJson {
  component?: Record<string, WebsiteData>;
  recipe?: Record<string, WebsiteData>;
}

function readWebsite(): WebsiteJson | null {
  return readBuild<WebsiteJson>('../ods-website/dist/ods-website.json', '@ovhcloud/ods-website');
}

// The first paragraph of the README after its title, on one line.
const readmeSummary = (readme: string): string => readme.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).find((paragraph) => paragraph && !paragraph.startsWith('#'))?.replace(/\s*\n\s*/g, ' ') ?? '';

function websiteDoc(kind: 'component' | 'recipe'): Doc | null {
  const entries = readWebsite()?.[kind];
  if (!entries) {
    return null;
  }
  const plural = kind === 'component' ? 'components' : 'recipes';
  const sections = Object.values(entries).map((entry) => [
    `## ${entry.name}`,
    readmeSummary(entry.readme),
    entry.tags?.length ? `Tags: ${entry.tags.join(', ')}` : '',
    entry.variants?.length ? ['Variants:', ...entry.variants.map((variant) => `- ${variant.name}: ${variant.description ?? ''}`)].join('\n') : '',
    entry.odsComponents?.length ? `ODS components used: ${componentNames(entry.odsComponents).join(', ')}` : '',
  ].filter(Boolean).join('\n\n'));
  const title = kind === 'component' ? 'Website Components' : 'Website Recipes';
  return makeDoc({
    body: `# ${title}\n\nWebsite components and recipes: the blocks of an OVHcloud website, built from ODS components. Each entry ships copyable source code in the online documentation: ${BASE_URL}/website/${plural}\n\n${sections.join('\n\n')}`,
    category: 'generic',
    filename: `website-${plural}.txt`,
    slug: `website-${plural}`,
    title,
    type: 'overview',
  });
}

function welcomeDoc(componentTitles: string[]): Doc {
  return makeDoc({
    body: [
      '# Welcome',
      `> ${SITE_DESCRIPTION}`,
      `${SITE_NAME} provides React components, design tokens, helpers and usage guidelines for building OVHcloud products.`,
      `- Online documentation: ${BASE_URL}/`,
      '- Components documented in this set: ' + componentTitles.join(', '),
      `- Get started: ${BASE_URL}/guides/get-started`,
    ].join('\n\n'),
    category: 'generic',
    filename: 'ovhcloud-design-system-welcome.txt',
    slug: 'ovhcloud-design-system-welcome',
    title: 'Welcome',
    type: 'overview',
  });
}

/* ------------------------------------------------------------------ *
 * Aggregates, indexes, summary
 * ------------------------------------------------------------------ */

function componentsIndex(components: { pages: Record<string, Doc>, title: string }[]): string {
  const LABELS: Record<string, string> = { 'documentation': 'Documentation', 'examples': 'Examples', 'overview': 'Overview', 'technical-information': 'Technical Information' };
  const sections = components.map(({ pages, title }) => [
    `## ${title}`,
    '',
    ...['overview', 'documentation', 'technical-information', 'examples']
      .filter((type) => pages[type])
      .map((type) => `- [${LABELS[type]}](./${pages[type].filename}) (~${pages[type].tokens} tokens)`),
  ].join('\n'));
  return [
    `# ${SITE_NAME} - Components Index`,
    '',
    '> Individual component documentation files for targeted LLM context.',
    '> Use these files to provide only the documentation you need, instead of the full documentation.',
    '',
    sections.join('\n\n'),
    '',
  ].join('\n');
}

function genericIndex(docs: Doc[]): string {
  const lines = [...docs]
    .sort((a, b) => a.title.localeCompare(b.title))
    .map((doc) => `- [${doc.title}](./${doc.filename}) (~${doc.tokens} tokens)`);
  return [
    `# ${SITE_NAME} - Generic Documentation Index`,
    '',
    '> Individual documentation files (design tokens, styling, guides, FAQ, ...) for targeted LLM context.',
    '> Use these files to provide only the documentation you need, instead of the full documentation.',
    '',
    ...lines,
    '',
  ].join('\n');
}

function summary(): string {
  return [
    `# ${SITE_NAME} Documentation for LLMs`,
    '',
    `> ${SITE_DESCRIPTION}.`,
    '',
    '## Documentation Sets',
    '',
    '- [Complete documentation](./llms-full.txt): The complete OVHcloud Design System documentation including all components, styling, theming, guides, and tools',
    '- [Machine-readable index](./llms-index.json): JSON index of every documentation file with its type, token estimate and canonical URL',
    '',
    '- [Components](./ods-documentation-components.txt): Documentation for all React components in OVHcloud Design System.',
    '- [Components Index](./ods-components-index.txt): Individual per-component documentation files for targeted context',
    '- [Generic Documentation](./ods-documentation-generic.txt): Documentation for design tokens, styling, theming, guides, tools, and general information about OVHcloud Design System.',
    '- [Generic Documentation Index](./ods-generic-index.txt): Individual per-page documentation files for targeted context',
    '',
    '## Notes',
    '',
    '- The complete documentation includes all content from the official documentation',
    '- Category-specific documentation files contain only the content relevant to that category',
    '- Individual files are available for targeted LLM context (see the Components and Generic Documentation indexes)',
    '- The machine-readable index (JSON) lists every file with a token estimate for context budgeting',
    '- The content is automatically generated from the same source as the official documentation',
    `- This set documents version ${VERSION} and is kept immutably at ${LLMS_URL}/ — the site root llms.txt lists every available version`,
    '- The @ovhcloud/ods-react npm package ships these same files under dist/llms: prefer that local copy, it always matches the installed version',
    '',
  ].join('\n');
}

/* ------------------------------------------------------------------ */

function generate(outDir: string, withRootSummary = true): number {
  mkdirSync(outDir, { recursive: true });

  const componentKeys = readdirSync(resolve(here, 'src', 'content', 'components'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  checkComponentInvariants(componentKeys);
  checkComponentStructure(componentKeys);

  const components = componentKeys.map((key) => ({ key, title: titleize(key), ...componentDocs(key) }));
  const componentFiles = components.flatMap((comp) => comp.docs);
  const genericFiles = [
    welcomeDoc(components.map((comp) => comp.title)),
    ...discoverGuides().map(guideDoc),
    ...HELPERS.flatMap(helperDocs),
    ...(recipesDoc() ? [recipesDoc() as Doc] : []),
  ];
  // The website documents are written and served (the "Markdown" link of its pages) but left out of
  // llms-index.json: packages/mcp copies that index, with its entries, into its published bundle.
  const websiteFiles = [websiteDoc('component'), websiteDoc('recipe')].filter((doc): doc is Doc => doc !== null);

  for (const doc of [...componentFiles, ...genericFiles, ...websiteFiles]) {
    writeFileSync(resolve(outDir, doc.filename), render(doc), 'utf8');
  }

  const componentsAggregate = [
    `# ${SITE_NAME} - Components`,
    '',
    'Documentation for all React components in OVHcloud Design System.',
    '',
    components.map((comp) => `## ${comp.title}\n\n${comp.docs.map(render).join('\n')}`).join('\n\n'),
  ].join('\n');
  const genericAggregate = [
    `# ${SITE_NAME} - Generic Documentation`,
    '',
    'Documentation for design tokens, styling, theming, guides, tools, and general information about OVHcloud Design System.',
    '',
    genericFiles.map((doc) => `## ${doc.title}\n\n${render(doc)}`).join('\n\n'),
  ].join('\n');
  const full = [
    `# ${SITE_NAME} - Complete Documentation`,
    '',
    `> ${SITE_DESCRIPTION}.`,
    '',
    'This document contains the complete OVHcloud Design System documentation including all components, styling, theming, guides, and tools.',
    '',
    [...componentFiles, ...genericFiles, ...websiteFiles].map((doc) => `## ${doc.title}\n\n${doc.body}`).join('\n\n'),
    '',
  ].join('\n');

  const index = {
    name: SITE_NAME,
    version: VERSION,
    baseUrl: LLMS_URL,
    generatedFrom: 'ods-docs native build emit',
    sets: {
      full: { url: './llms-full.txt' },
      components: { url: './ods-documentation-components.txt', index: './ods-components-index.txt' },
      generic: { url: './ods-documentation-generic.txt', index: './ods-generic-index.txt' },
    },
    components: components.map((comp) => ({
      slug: comp.key,
      title: comp.title,
      pages: Object.fromEntries(Object.entries(comp.pages).map(([type, doc]) => [type, { type: doc.type, tokens: doc.tokens, url: `./${doc.filename}` }])),
    })),
    generic: genericFiles.map((doc) => ({ slug: doc.slug, title: doc.title, type: doc.type, tokens: doc.tokens, url: `./${doc.filename}` })),
  };

  writeFileSync(resolve(outDir, 'llms.txt'), summary(), 'utf8');
  writeFileSync(resolve(outDir, 'llms-full.txt'), full, 'utf8');
  writeFileSync(resolve(outDir, 'ods-documentation-components.txt'), componentsAggregate, 'utf8');
  writeFileSync(resolve(outDir, 'ods-documentation-generic.txt'), genericAggregate, 'utf8');
  writeFileSync(resolve(outDir, 'ods-components-index.txt'), componentsIndex(components), 'utf8');
  writeFileSync(resolve(outDir, 'ods-generic-index.txt'), genericIndex(genericFiles), 'utf8');
  writeFileSync(resolve(outDir, 'llms-index.json'), `${JSON.stringify(index, null, 2)}\n`, 'utf8');
  if (withRootSummary) {
    // The summary is also served at the site root, as before.
    writeFileSync(resolve(outDir, '..', 'llms.txt'), summary(), 'utf8');
  }

  return componentFiles.length + genericFiles.length + websiteFiles.length + 7;
}

/* ------------------------------------------------------------------ *
 * Full-text search index — one entry per app route, plain-text body for
 * client-side scoring in the ⌘K palette. Emitted to dist/search-index.json
 * (NOT into llms/: it is an app asset, outside the verified llms contract,
 * and never committed). Lazy-fetched by the app on the first search.
 * ------------------------------------------------------------------ */

interface SearchEntry {
  b: string; // plain-text body, fences stripped, capped
  r: string; // app route
  s: string; // context label shown in the results
  t: string; // page title
}

function searchText(body: string): string {
  return body
    // Accents folded like the client's tokenize(): "modèle" matches "modele".
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    // Residual inline HTML (<br/>, <kbd>…) is markup, not searchable text.
    .replace(/<\/?[a-z][^>]*>?/g, ' ')
    .replace(/[#>*_`|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 6000);
}

/* The llms Markdown suffixes deprecated headings with " (deprecated)" where the
   page renders the bare label plus a badge (DesignTokens, TechnicalSpecification):
   the anchor is the slug of the bare label. */
const anchorSlug = (heading: string): string => slugify(heading.replace(/\s*\(deprecated\)$/i, ''));

/* One index entry per `## section` of the doc (plus the intro), so a palette
   hit deep-links to the section itself instead of the top of the page. */
function sectionEntries(doc: { body: string }, route: string, title: string, fallbackLabel: string): SearchEntry[] {
  const withoutFences = doc.body.replace(/```[\s\S]*?```/g, ' ');
  const [intro, ...rest] = withoutFences.split(/^## +(.+)$/m);
  const entries: SearchEntry[] = [];
  const introText = searchText(intro);
  if (introText.length > 40) {
    entries.push({ b: introText, r: route, s: fallbackLabel, t: title });
  }
  // Same renaming of repeated slugs as the rendered page (DocArticle), counted
  // over every heading level in document order.
  const unique = createUniqueSlugs();
  const ids = new Map<number, string>();
  for (const match of withoutFences.matchAll(/^(#{2,4}) +(.+)$/gm)) {
    const id = unique(anchorSlug(match[2].trim()));
    if (match[1] === '##') {
      ids.set(ids.size, id);
    }
  }
  for (let i = 0; i + 1 < rest.length; i += 2) {
    const heading = rest[i].trim();
    const text = searchText(rest[i + 1]);
    if (text.length > 0) {
      entries.push({ b: text, r: `${route}#${ids.get(i / 2) ?? anchorSlug(heading)}`, s: heading, t: title });
    }
  }
  return entries;
}

// No 'examples': those docs are code fences only, empty once fences are stripped.
const SECTION_ROUTES: Partial<Record<Doc['type'], { label: string, path: string }>> = {
  'documentation': { label: 'Documentation', path: '' },
  'overview': { label: 'Overview', path: '' },
  'technical-information': { label: 'Technical information', path: '/technical' },
};

function buildSearchIndex(): SearchEntry[] {
  const componentKeys = readdirSync(resolve(here, 'src', 'content', 'components'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  const entries: SearchEntry[] = [];
  for (const key of componentKeys) {
    const { pages } = componentDocs(key);
    for (const [type, doc] of Object.entries(pages)) {
      if (type === 'overview') {
        continue; // same route as documentation, subset of its content
      }
      const section = SECTION_ROUTES[type as Doc['type']];
      if (!section) {
        continue;
      }
      entries.push(...sectionEntries(doc, `/components/${key}${section.path}`, doc.title, section.label));
    }
  }
  for (const guide of discoverGuides()) {
    entries.push(...sectionEntries(guideDoc(guide), `/guides/${guide.mdx}`, guide.title, 'Guide'));
  }
  for (const helper of HELPERS) {
    for (const doc of helperDocs(helper)) {
      if (doc.type === 'documentation') {
        entries.push(...sectionEntries(doc, `/helpers/${helper.mdx}`, helper.name, 'Helper'));
      }
    }
  }
  // One entry per recipe page: its README (a "TODO" placeholder says nothing), tags and components.
  for (const [key, recipe] of Object.entries(readRecipes() ?? {})) {
    const readme = String(recipe.source['README.md'] ?? '').replace(/```[\s\S]*?```/g, ' ').replace(/\bTODO\b/g, ' ');
    const text = searchText([readme, (recipe.tags ?? []).join(' '), componentNames(recipe.odsComponents ?? []).join(' ')].join('\n\n'));
    if (text.length > 0) {
      entries.push({ b: text, r: `/recipes/${key}`, s: 'Recipe', t: recipe.name });
    }
  }
  // One entry per website page: its README (without fences and the TODO placeholder), tags and variant descriptions.
  for (const [group, label, kind] of [['components', 'Website component', 'component'], ['recipes', 'Website recipe', 'recipe']] as const) {
    for (const [key, entry] of Object.entries(readWebsite()?.[kind] ?? {})) {
      const readme = String(entry.readme ?? '').replace(/```[\s\S]*?```/g, ' ').replace(/\bTODO\b/g, ' ');
      const text = searchText([readme, (entry.tags ?? []).join(' '), (entry.variants ?? []).map((variant) => variant.description ?? '').join(' ')].join('\n\n'));
      if (text.length > 0) {
        entries.push({ b: text, r: `/website/${group}/${key}`, s: label, t: entry.name });
      }
    }
  }
  return entries;
}

function llmsEmit(): Plugin {
  return {
    name: 'ods-docs:llms-emit',
    // The client build only: the pre-render's server build (scripts/prerender.mjs) emits nothing.
    apply: (_config, { command, isSsrBuild }) => command === 'build' && !isSsrBuild,
    closeBundle() {
      const count = generate(resolve(here, 'dist', 'llms'));
      // Committed copy: the source ods-react's copy:llms ships in its npm
      // package (dist/llms) — its build runs BEFORE the docs build in a
      // release, so the files must live in git, not only in dist.
      rmSync(resolve(here, 'assets', 'llms'), { force: true, recursive: true });
      generate(resolve(here, 'assets', 'llms'), false);
      const searchEntries = buildSearchIndex();
      writeFileSync(resolve(here, 'dist', 'search-index.json'), JSON.stringify(searchEntries), 'utf8');
      this.info(`llms: ${count} files emitted natively (dist + committed assets), search index: ${searchEntries.length} entries`);
    },
  };
}

/* Dev-server counterpart of the build emissions: the palette's search index
   and the View-as-Markdown fetches must work in `pnpm start` too. The llms files
   are served from the committed assets copy; the search index is built once
   on first request. */
function llmsDevServe(): Plugin {
  const llmsRoot = resolve(here, 'assets', 'llms');
  let cachedIndex: string | undefined;
  return {
    name: 'ods-docs:llms-dev-serve',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url ?? '').split('?')[0];
        if (url === '/search-index.json') {
          cachedIndex ??= JSON.stringify(buildSearchIndex());
          res.setHeader('Content-Type', 'application/json');
          res.end(cachedIndex);
          return;
        }
        if (url.startsWith('/llms/')) {
          const file = resolve(llmsRoot, url.slice('/llms/'.length));
          if (file.startsWith(llmsRoot) && existsSync(file)) {
            res.setHeader('Content-Type', url.endsWith('.json') ? 'application/json' : 'text/plain; charset=utf-8');
            res.end(readFileSync(file, 'utf8'));
            return;
          }
        }
        next();
      });
    },
  };
}

export { generate, llmsDevServe, llmsEmit };
