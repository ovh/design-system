import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Recipes always come from the server's bundle. Give this server its own copy
// so the fixture never replaces the recipes shipped by the package.
async function checkRecipeVariants(pkg, check) {
  const dir = mkdtempSync(join(pkg, 'tests', 'recipe-test-'));
  const client = new Client({ name: 'ods-mcp-recipes', version: '0.0.0' });
  const entry = "export { Wide } from './variants/wide/View';\nexport { Slim } from './variants/slim/View';";
  const card = {
    name: 'Card',
    odsComponents: [],
    reactTag: 'Card',
    source: {
      'css-modules': { 'index.tsx': entry },
      tailwind: { 'index.tsx': 'export const Card = () => null;' },
      'README.md': '# Card usage',
    },
    tags: [],
    variants: [{ name: 'wide', description: 'Wide card' }, { name: 'slim', description: 'Slim card' }],
    variantSource: {
      wide: { 'View.tsx': 'export const Wide = () => null;' },
      slim: { 'View.tsx': 'export const Slim = () => null;', 'view.module.scss': '.slim {}' },
    },
  };
  try {
    cpSync(join(pkg, 'dist'), join(dir, 'dist'), { recursive: true });
    mkdirSync(join(dir, 'content'));
    writeFileSync(join(dir, 'content/recipes.json'), JSON.stringify({ component: { card } }));
    await client.connect(new StdioClientTransport({
      args: [join(dir, 'dist/index.js')],
      command: process.execPath,
      cwd: pkg,
    }));
    const result = await client.callTool({ arguments: { name: 'card' }, name: 'get_recipe' });
    const text = result.content[0].text;
    const [css, rest] = text.split('## tailwind\n');
    check('get_recipe keeps the entry point and its relative imports', !result.isError && css.includes('## css-modules\n### index.tsx') && css.includes(entry), text);
    for (const [name, files] of Object.entries(card.variantSource)) {
      for (const [file, code] of Object.entries(files)) {
        const path = `variants/${name}/${file}`;
        const block = `### ${path}\n\`\`\`\n${code}\n\`\`\``;
        check(`get_recipe includes ${path} once under css-modules`, css.split(block).length === 2, css);
      }
    }
    check('get_recipe leaves Tailwind and README intact', rest === '### index.tsx\n```\nexport const Card = () => null;\n```\n\n## README.md\n# Card usage', rest);
  } finally {
    await client.close();
    rmSync(dir, { force: true, recursive: true });
  }
}

export { checkRecipeVariants };
