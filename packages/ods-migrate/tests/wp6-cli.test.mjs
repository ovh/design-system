import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { alignLines, isIgnored, parseGitignore, run } from '../src/cli.mjs';
import { ignoredByOdsMigrate } from '../src/resolve.mjs';
import * as tokens from '../src/tokens.mjs';

const CLI = fileURLToPath(new URL('../src/cli.mjs', import.meta.url));
const FIXTURES = fileURLToPath(new URL('./fixtures/wp6/', import.meta.url));
const temps = [];
after(() => temps.forEach((dir) => rmSync(dir, { force: true, recursive: true })));

/** A fresh directory with the given files (`{ 'a/b.tsx': 'text' }`), or a copy of a fixture folder. */
function project(files = {}, fixture = null) {
  const dir = mkdtempSync(join(tmpdir(), 'ods-migrate-wp6-'));
  temps.push(dir);
  if (fixture) {
    cpSync(join(FIXTURES, fixture), dir, { recursive: true });
  }
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(join(dir, path, '..'), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
  return dir;
}

function cli(args, cwd, env = {}) {
  const result = spawnSync(process.execPath, [CLI, ...args], { cwd, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, env: { ...process.env, DEBUG: '', ...env } });
  return { code: result.status, stderr: result.stderr, stdout: result.stdout };
}

/** Runs the CLI in process and returns its exit code, output and JSON report. */
async function runIn(cwd, args, extra = {}) {
  let stdout = '';
  let stderr = '';
  const json = join(cwd, '.report.json');
  const code = await run([...args, '--json', json], { cwd, stderr: (text) => { stderr += text; }, stdout: (text) => { stdout += text; }, ...extra });
  const report = existsSync(json) ? JSON.parse(readFileSync(json, 'utf8')) : null;
  rmSync(json, { force: true });
  return { code, report, stderr, stdout };
}

const BADGE = "import { Badge } from '@ovhcloud/ods-react';\nexport const A = () => <Badge color=\"primary\" />;\n";
const V20 = "import { Badge } from '@ovhcloud/ods-react';\nexport const A = () => <Badge status=\"accent\" />;\n";
const fileOf = (report, name) => report.files.find((file) => file.file.endsWith(name));

describe('cli: usage and errors', () => {
  it('prints the help with --help and -h, exit 0', () => {
    for (const flag of ['--help', '-h']) {
      const { code, stdout } = cli([flag], tmpdir());
      assert.equal(code, 0);
      assert.match(stdout, /^Usage: ods-migrate <path\.\.\.>/);
      assert.match(stdout, /--config <file>/);
    }
  });

  it('rejects an unknown flag, a missing value, no path and --check --write with one line and exit 2', () => {
    const dir = project({ 'a.tsx': BADGE });
    for (const args of [['.', '--wirte'], ['.', '--json'], [], ['.', '--check', '--write'], ['.', '--from', 'next']]) {
      const { code, stderr, stdout } = cli(args, dir);
      assert.equal(code, 2, args.join(' '));
      assert.match(stderr, /^ods-migrate: /);
      assert.doesNotMatch(stderr, /\n\s+at /, 'no stack trace');
      assert.equal(stdout, '');
    }
    assert.equal(readFileSync(join(dir, 'a.tsx'), 'utf8'), BADGE);
  });

  it('shows the stack under DEBUG=ods-migrate', () => {
    const dir = project({ 'bad.css': '.a { color: var(--ods-color-primary-500)' });
    const { code, stderr } = cli(['.'], dir, { DEBUG: 'ods-migrate' });
    assert.equal(code, 2);
    assert.match(stderr, /\n\s+at /);
  });

  it('fails before writing anything when a path does not exist (ENOENT), exit 2', () => {
    const dir = project({ 'a.tsx': BADGE });
    const { code, stderr } = cli(['a.tsx', 'missing', '--write'], dir);
    assert.equal(code, 2);
    assert.match(stderr, /missing: no such file or directory/);
    assert.equal(readFileSync(join(dir, 'a.tsx'), 'utf8'), BADGE);
  });

  it('checks the --json target before --write touches a file', () => {
    const dir = project({ 'a.tsx': BADGE });
    for (const target of ['reports/out.json', '.']) {
      const { code, stderr } = cli(['.', '--write', '--json', target], dir);
      assert.equal(code, 2);
      assert.match(stderr, /--json/);
      assert.equal(readFileSync(join(dir, 'a.tsx'), 'utf8'), BADGE);
    }
  });

  it('exits 2 when a file fails to parse, and still migrates the others', () => {
    const dir = project({ 'a.tsx': BADGE, 'bad.css': '.a { color: var(--ods-color-primary-500)', 'package.json': '{ "name": "x", }' });
    const { code, stderr } = cli(['.', '--write'], dir);
    assert.equal(code, 2);
    assert.match(stderr, /✗ bad\.css: parse error/);
    assert.match(stderr, /✗ package\.json: parse error/);
    assert.equal(readFileSync(join(dir, 'a.tsx'), 'utf8'), V20);
  });

  it('reports a file it cannot write (WRITE), still migrates the others and writes the report and the side files', { skip: process.getuid?.() === 0 && 'root writes anything' }, async () => {
    const CSS = '.a { color: var(--ods-color-primary-500); }\n';
    const dir = project({
      'c.json': '{}',
      'src/A.tsx': BADGE,
      'src/B.tsx': BADGE,
      'src/C.tsx': BADGE,
      'src/a.css': CSS,
      'src/ods.ts': "export * from '@ovhcloud/ods-react';\n",
      'tools/package.json': `${JSON.stringify({ dependencies: { '@shikijs/langs': '^3.11.0' } }, null, 2)}\n`,
    });
    const configModule = {
      ConfigError: Error,
      defaultConfig: () => ({ file: null, look: {}, optOutCss: null, pending: [], version: 1 }),
      describeConfig: () => [],
      findConfig: () => null,
      loadConfig: (path) => ({ file: path, look: { 'button-radius': 'v19' }, optOutCss: join(path, '..', 'ods-v19-look.css'), pending: [], version: 1 }),
      optOutCss: () => '[data-ods="button"] { border-radius: 4px; }\n',
    };
    chmodSync(join(dir, 'src/B.tsx'), 0o444);
    chmodSync(join(dir, 'tools/package.json'), 0o444);
    try {
      const { code, report, stderr, stdout } = await runIn(dir, ['.', '--write', '--config', 'c.json'], { configModule });
      assert.equal(code, 2);
      assert.doesNotMatch(stderr, /internal error/);
      assert.match(stderr, /^✗ src\/B\.tsx: not written, left as it was: make it writable and run ods-migrate again \(cannot write the file \(EACCES\)\)$/m);
      assert.equal(readFileSync(join(dir, 'src/B.tsx'), 'utf8'), BADGE);
      for (const file of ['src/A.tsx', 'src/C.tsx']) {
        assert.equal(readFileSync(join(dir, file), 'utf8'), V20, file);
      }
      assert.doesNotMatch(readFileSync(join(dir, 'src/a.css'), 'utf8'), /--ods-color-primary-500/);
      assert.ok(existsSync(join(dir, 'ods-migrate.modules.json')));
      assert.ok(existsSync(join(dir, 'ods-v19-look.css')));
      assert.equal(report.summary.errors, 2);
      assert.equal(report.summary.filesChanged, 3);
      assert.equal(fileOf(report, 'B.tsx').errorCode, 'WRITE');
      assert.equal(fileOf(report, 'B.tsx').error, 'cannot write the file (EACCES)');
      // A package.json left as it was is not listed as migrated.
      assert.equal(fileOf(report, 'tools/package.json').errorCode, 'WRITE');
      assert.deepEqual(report.manifest, []);
      assert.match(stdout, /^3 files written\./m);
      assert.doesNotMatch(stdout, /^src\/B\.tsx/m);
    } finally {
      chmodSync(join(dir, 'src/B.tsx'), 0o644);
      chmodSync(join(dir, 'tools/package.json'), 0o644);
    }
  });

  it('reports a modules file, a v19-look stylesheet or a --json report that fails after its check, once the files are migrated', { skip: process.getuid?.() === 0 && 'root writes anything' }, async () => {
    const configModule = {
      ConfigError: Error,
      defaultConfig: () => ({ file: null, look: {}, optOutCss: null, pending: [], version: 1 }),
      describeConfig: () => [],
      findConfig: () => null,
      loadConfig: (path) => ({ file: path, look: { 'button-radius': 'v19' }, optOutCss: join(path, '..', 'ods-v19-look.css'), pending: [], version: 1 }),
      optOutCss: () => '[data-ods="button"] { border-radius: 4px; }\n',
    };
    const sideFiles = ['ods-migrate.modules.json', 'ods-v19-look.css', '.report.json'];
    const dir = project({
      '.report.json': '{}\n',
      'a.tsx': BADGE,
      'c.json': '{}',
      'ods-migrate.modules.json': '{ "about": "Generated by ods-migrate --write" }\n',
      'ods-v19-look.css': '/* Generated by ods-migrate from c.json */\n',
      'ods.ts': "export * from '@ovhcloud/ods-react';\n",
    });
    // Writable when checked, read-only once the run writes (the first patch of --diff comes after every check).
    const lock = (names) => (text) => {
      if (text.startsWith('Index: ')) names.forEach((name) => chmodSync(join(dir, name), 0o444));
    };
    const run2 = async (names) => {
      let stderr = '';
      const code = await run(['.', '--write', '--diff', '--config', 'c.json', '--json', '.report.json'], { configModule, cwd: dir, stderr: (text) => { stderr += text; }, stdout: lock(names) });
      sideFiles.forEach((name) => chmodSync(join(dir, name), 0o644));
      return { code, report: JSON.parse(readFileSync(join(dir, '.report.json'), 'utf8')), stderr };
    };
    try {
      const { code, report, stderr } = await run2(sideFiles.slice(0, 2));
      assert.equal(code, 2);
      assert.doesNotMatch(stderr, /internal error/);
      assert.match(stderr, /^✗ ods-migrate\.modules\.json: not written, left as it was: make it writable and run ods-migrate again \(cannot write the file \(EACCES\)\)$/m);
      assert.match(stderr, /^✗ ods-v19-look\.css: not written/m);
      assert.equal(readFileSync(join(dir, 'a.tsx'), 'utf8'), V20);
      assert.equal(report.summary.errors, 2);
      assert.deepEqual(report.files.filter((file) => file.errorCode === 'WRITE').map(({ file }) => file).sort(), sideFiles.slice(0, 2));
      assert.equal(report.modulesFile, null);
      assert.equal(report.optOutCss.written, false);
      // The --json target: one line and exit 2, after the files and the side files are written.
      writeFileSync(join(dir, 'a.tsx'), BADGE);
      const json = await run2(['.report.json']);
      assert.equal(json.code, 2);
      assert.match(json.stderr, /^ods-migrate: --json \.report\.json: EACCES$/m);
      assert.equal(readFileSync(join(dir, 'a.tsx'), 'utf8'), V20);
      assert.equal(readFileSync(join(dir, 'ods-v19-look.css'), 'utf8'), '/* Generated by ods-migrate from c.json */\n[data-ods="button"] { border-radius: 4px; }\n');
    } finally {
      sideFiles.forEach((name) => chmodSync(join(dir, name), 0o644));
    }
  });

  it('types the file errors in the JSON report', async () => {
    const dir = project({ 'bad.css': '.a { color: var(--ods-color-primary-500)' });
    const { code, report } = await runIn(dir, ['.']);
    assert.equal(code, 2);
    assert.equal(report.summary.errors, 1);
    assert.equal(fileOf(report, 'bad.css').errorCode, 'PARSE');
    assert.equal(typeof fileOf(report, 'bad.css').error, 'string');
  });
});

describe('cli: the files it scans', () => {
  it('does not follow symlinks met on the way: broken link, loop (p3, p4)', () => {
    const dir = project({ 'src/a.tsx': BADGE });
    symlinkSync('/nonexistent', join(dir, 'src', 'broken.tsx'));
    mkdirSync(join(dir, 'p4', 'a'), { recursive: true });
    symlinkSync('..', join(dir, 'p4', 'a', 'loop'));
    const { code, stdout } = cli(['.'], dir);
    assert.equal(code, 0);
    assert.match(stdout, /^1 files scanned/m);
  });

  it('reads a symlinked file given as an argument', () => {
    const dir = project({ 'real/a.tsx': BADGE });
    symlinkSync(join(dir, 'real', 'a.tsx'), join(dir, 'link.tsx'));
    const { code, stdout } = cli(['link.tsx'], dir);
    assert.equal(code, 0);
    assert.match(stdout, /^1 files scanned/m);
  });

  it('skips build output and generated files', () => {
    const files = { 'src/a.tsx': BADGE };
    for (const dir of ['storybook-static', '.next', 'out', 'dist', 'build', 'coverage', '.turbo', '.vite', '.cache', '.nx', '.output', '.docusaurus', 'node_modules/x']) {
      files[`${dir}/b.js`] = BADGE;
    }
    Object.assign(files, { 'src/vendor.min.js': BADGE, 'src/types.d.ts': BADGE, 'src/types.d.mts': BADGE });
    const dir = project(files);
    const { code, stdout } = cli(['.'], dir);
    assert.equal(code, 0);
    assert.match(stdout, /^1 files scanned/m);
  });

  it('follows the .gitignore files: patterns, negation, directories only, anchored', () => {
    const dir = project({
      '.gitignore': '# generated\n*.gen.tsx\n!keep.gen.tsx\ntmp/\n/root-only.tsx\nsrc/**/fixtures\n',
      'keep.gen.tsx': BADGE,
      'root-only.tsx': BADGE,
      'src/a.gen.tsx': BADGE,
      'src/a.tsx': BADGE,
      'src/deep/fixtures/x.tsx': BADGE,
      'src/root-only.tsx': BADGE,
      'src/tmp/x.tsx': BADGE,
      'src/tmp.tsx': BADGE,
      'sub/.gitignore': 'local.tsx\n',
      'sub/local.tsx': BADGE,
      'sub/other.tsx': BADGE,
    });
    const { code, stdout } = cli(['.'], dir);
    assert.equal(code, 0);
    const listed = [...stdout.matchAll(/^(\S+\.tsx)/gm)].map(([, file]) => file).sort();
    assert.deepEqual(listed, ['keep.gen.tsx', 'src/a.tsx', 'src/root-only.tsx', 'src/tmp.tsx', 'sub/other.tsx']);
  });

  it('reads the .gitignore files above the scanned folder, up to the git root', () => {
    const dir = project({ '.git/HEAD': 'ref: refs/heads/main\n', '.gitignore': 'legacy/\n', 'app/legacy/a.tsx': BADGE, 'app/src/a.tsx': BADGE });
    const { stdout } = cli(['app'], dir);
    assert.match(stdout, /^1 files scanned/m);
  });

  it('stops at the repository of the scanned folder: the .gitignore of an enclosing repository does not apply', () => {
    const dir = project({
      '.git/HEAD': 'ref: refs/heads/main\n',
      '.gitignore': 'lib/\n*\n',
      'apps/web/.git/HEAD': 'ref: refs/heads/main\n',
      'apps/web/src/lib/Kit.tsx': BADGE,
      // A submodule or a worktree: .git is a file.
      'apps/sub/.git': 'gitdir: ../../.git/modules/sub\n',
      'apps/sub/.gitignore': 'tmp/\n',
      'apps/sub/src/lib/Kit.tsx': BADGE,
      'apps/sub/src/tmp/x.tsx': BADGE,
    });
    for (const app of ['apps/web', 'apps/sub']) {
      const { code, stdout } = cli([app, '--check'], dir);
      assert.equal(code, 1, app);
      assert.match(stdout, /^1 files scanned/m, app);
      assert.match(stdout, new RegExp(`^${app}/src/lib/Kit\\.tsx`, 'm'), app);
    }
    // From inside the nested repository too.
    assert.match(cli(['.'], join(dir, 'apps/web')).stdout, /^1 files scanned/m);
    // And from the enclosing repository: its rules stop at the nested one, as for git.
    const outer = project({ '.git/HEAD': 'ref: refs/heads/main\n', '.gitignore': 'lib/\n', 'apps/web/.git/HEAD': 'ref: refs/heads/main\n', 'apps/web/src/lib/Kit.tsx': BADGE, 'src/lib/x.tsx': BADGE });
    const { stdout } = cli(['.'], outer);
    assert.match(stdout, /^1 files scanned/m);
    assert.match(stdout, /^apps\/web\/src\/lib\/Kit\.tsx/m);
  });

  it('gives the lint rules the same .odsmigrateignore files as the command: up to the repository root, its own included', () => {
    const dir = project({
      '.git/HEAD': 'ref: refs/heads/main\n',
      '.odsmigrateignore': 'lib/\n',
      'apps/web/.git': 'gitdir: ../../.git/worktrees/web\n',
      'apps/web/.odsmigrateignore': 'vendor/\n',
      'apps/web/src/lib/Kit.tsx': BADGE,
      'apps/web/src/vendor/v.tsx': BADGE,
      'src/lib/Kit.tsx': BADGE,
    });
    assert.equal(ignoredByOdsMigrate(join(dir, 'apps/web/src/lib/Kit.tsx')), false);
    assert.equal(ignoredByOdsMigrate(join(dir, 'apps/web/src/vendor/v.tsx')), true);
    assert.equal(ignoredByOdsMigrate(join(dir, 'src/lib/Kit.tsx')), true);
  });

  it('reads a .gitignore that starts with a UTF-8 BOM without losing its first pattern', () => {
    const dir = project({ '.gitignore': '\uFEFFlegacy/\n', '.odsmigrateignore': '\uFEFFvendor/\n', 'legacy/a.tsx': BADGE, 'src/a.tsx': BADGE, 'vendor/a.tsx': BADGE });
    assert.match(cli(['.'], dir).stdout, /^1 files scanned/m);
  });

  it('matches the ignore patterns without case on macOS and Windows, as git does there by default', () => {
    const dir = project({ '.gitignore': 'Legacy/\n*.GEN.tsx\n', 'legacy/a.tsx': BADGE, 'src/a.gen.tsx': BADGE, 'src/a.tsx': BADGE });
    const insensitive = ['darwin', 'win32'].includes(process.platform);
    assert.match(cli(['.'], dir).stdout, new RegExp(`^${insensitive ? 1 : 3} files scanned`, 'm'));
  });

  it('leaves alone what a .odsmigrateignore or --ignore names, --check included', () => {
    const CSS = '.a { color: var(--ods-color-primary-500); }\n';
    const dir = project({
      '.git/HEAD': 'ref: refs/heads/main\n',
      '.odsmigrateignore': '# copies of the website CSS, never loaded by the app\nsrc/styles/site-copies/\n',
      'src/a.tsx': V20,
      'src/styles/site-copies/site.css': CSS,
      'src/vendor/lib.tsx': BADGE,
    });
    const before = cli(['.', '--check'], dir);
    assert.equal(before.code, 1);
    assert.doesNotMatch(before.stdout, /site-copies/);
    assert.match(before.stdout, /src\/vendor\/lib\.tsx/);
    const after = cli(['.', '--check', '--ignore', 'src/vendor/'], dir);
    assert.equal(after.code, 0, after.stdout);
    assert.match(after.stdout, /^1 files scanned/m);
    // Read from above the scanned folder too, up to the git root.
    assert.match(cli(['src', '--ignore', 'src/vendor/'], dir).stdout, /^1 files scanned/m);
  });

  it('leaves a place the integrator decided (ods-v20: checked), so --check passes', () => {
    const css = "body {\n  > div[data-scope='dialog'][data-part='positioner'] {\n    z-index: 100;\n  }\n}\n";
    const tsx = "import { Modal } from '@ovhcloud/ods-react';\nexport const M = () => <Modal positionerStyle={{ zIndex: 150 }} />;\n";
    const dir = project({ 'src/index.css': css, 'src/M.tsx': tsx });
    assert.equal(cli(['.', '--check'], dir).code, 1);
    const marked = cli(['.', '--diff'], dir).stdout;
    assert.match(marked, /z-index: 100 on an ODS overlay: .* Once decided, put a comment `ods-v20: checked` right before it/);
    writeFileSync(join(dir, 'src/index.css'), css.replace('    z-index: 100;', '    /* ods-v20: checked: above the site header (99) */\n    z-index: 100;'));
    writeFileSync(join(dir, 'src/M.tsx'), tsx.replace('{{ zIndex', '{{ /* ods-v20: checked */ zIndex'));
    const after = cli(['.', '--check'], dir);
    assert.equal(after.code, 0, after.stdout);
  });

  it('never writes a file that is not UTF-8, and still migrates the others (a Latin-1 comment)', () => {
    const dir = project({ 'src/a.tsx': BADGE });
    const latin = Buffer.concat([Buffer.from('/* '), Buffer.from([0xe9, 0x71, 0x75, 0x69, 0x70, 0x65]), Buffer.from(' */\n.a { color: var(--ods-color-primary-500); }\n')]);
    writeFileSync(join(dir, 'src/latin.css'), latin);
    const { code, stderr } = cli(['.', '--write'], dir);
    assert.equal(code, 2);
    assert.match(stderr, /✗ src\/latin\.css: not UTF-8, migrate by hand \(not UTF-8: save it as UTF-8, then run ods-migrate again\)/);
    assert.deepEqual(readFileSync(join(dir, 'src/latin.css')), latin, 'its bytes are kept');
    assert.match(readFileSync(join(dir, 'src/a.tsx'), 'utf8'), /status="accent"/);
  });

  it('keeps the byte order mark of a file it changes, and reads a package.json that has one', async () => {
    const BOM = '\uFEFF';
    const manifest = `${BOM}{ "name": "app", "dependencies": { "@ovhcloud/ods-react": "^19.7.0", "@ovhcloud/ods-storybook": "^19.7.0" } }\n`;
    const dir = project({
      'package.json': manifest,
      'src/a.css': `${BOM}.a { color: var(--ods-theme-text-color); }\n`,
      'src/a.tsx': `${BOM}${BADGE}`,
      'src/kit.ts': `${BOM}export { Badge } from '@ovhcloud/ods-react';\n`,
      'src/b.tsx': "import { Badge } from './kit';\nexport const B = () => <Badge color=\"primary\" />;\n",
    });
    const { code, report, stderr } = await runIn(dir, ['.', '--write']);
    assert.equal(code, 0, stderr);
    assert.equal(report.summary.errors, 0);
    const css = readFileSync(join(dir, 'src/a.css'), 'utf8');
    assert.ok(css.startsWith(`${BOM}.a { color: var(--ods-`) && !css.includes('--ods-theme-text-color'), css);
    assert.equal(readFileSync(join(dir, 'src/a.tsx'), 'utf8'), `${BOM}${V20}`);
    // The module with a BOM is still found, and its importer migrated.
    assert.match(readFileSync(join(dir, 'src/b.tsx'), 'utf8'), /<Badge status="accent" \/>/);
    // The package.json is read: its ODS 19 is seen (a point to check), its storybook renamed, its BOM kept.
    const after = readFileSync(join(dir, 'package.json'), 'utf8');
    assert.ok(after.startsWith(`${BOM}{ "name": "app"`), after);
    assert.match(after, /"@ovhcloud\/ods-docs": "\^20\.0\.0"/);
    // A package of the repository whose package.json has one is still found by its name.
    const repo = project({
      'apps/web/package.json': '{ "name": "web", "dependencies": { "@acme/kit": "workspace:*" } }\n',
      'apps/web/src/a.tsx': "import { Badge } from '@acme/kit';\nexport const A = () => <Badge color=\"primary\" />;\n",
      'packages/kit/package.json': `${BOM}{ "name": "@acme/kit", "main": "src/index.ts", "dependencies": { "@ovhcloud/ods-react": "^19.7.0" } }\n`,
      'packages/kit/src/index.ts': "export { Badge } from '@ovhcloud/ods-react';\n",
    });
    assert.equal((await runIn(repo, ['.', '--write'])).code, 0);
    assert.match(readFileSync(join(repo, 'apps/web/src/a.tsx'), 'utf8'), /<Badge status="accent" \/>/);
    // A package on ODS 18 whose package.json has one is still left unchanged.
    const older = project({
      'apps/ips/package.json': `${BOM}{ "name": "ips", "dependencies": { "@ovhcloud/ods-react": "^18.6.0" } }\n`,
      'apps/ips/src/a.tsx': BADGE,
    });
    assert.equal((await runIn(older, ['.', '--write'])).code, 0);
    assert.equal(readFileSync(join(older, 'apps/ips/src/a.tsx'), 'utf8'), BADGE);
  });

  it('reports an unreadable script and still migrates the others', { skip: process.getuid?.() === 0 && 'root reads anything' }, () => {
    const dir = project({ 'src/a.tsx': BADGE, 'src/locked.tsx': BADGE });
    chmodSync(join(dir, 'src/locked.tsx'), 0o000);
    try {
      const { code, stderr } = cli(['.', '--write'], dir);
      assert.equal(code, 2);
      assert.match(stderr, /✗ src\/locked\.tsx: unreadable/);
      assert.doesNotMatch(stderr, /internal error/);
      assert.match(readFileSync(join(dir, 'src/a.tsx'), 'utf8'), /status="accent"/);
    } finally {
      chmodSync(join(dir, 'src/locked.tsx'), 0o644);
    }
  });

  it('never puts the `>` of a childless element written out into a `//` comment', () => {
    const dir = project({ 'src/P.tsx': "import { Pagination } from '@ovhcloud/ods-react';\nexport const P = () => (\n  <Pagination totalItems={ 10 } // eslint-disable-line\n  />\n);\n" });
    cli(['.', '--write'], dir);
    assert.match(readFileSync(join(dir, 'src/P.tsx'), 'utf8'), /\/\/ eslint-disable-line\n  >\n    <PaginationPages \/>\n  <\/Pagination>/);
  });

  it('scans .html files when the token engine can', () => {
    const dir = project({ 'index.html': '<style>.a { color: var(--ods-theme-text-color); }</style>\n' });
    const { stdout } = cli(['.'], dir);
    assert.match(stdout, /1 html/);
  });
});

describe('cli: gitignore parser', () => {
  it('matches like git', () => {
    const rules = parseGitignore('*.log\n!important.log\nbuild/\n/top\na/**/b\n**/deep\n[abc].txt\n\\#hash\n', '/r');
    const ignored = (path, isDir = false) => isIgnored(rules, `/r/${path}`, isDir);
    assert.equal(ignored('x.log'), true);
    assert.equal(ignored('sub/x.log'), true);
    assert.equal(ignored('important.log'), false);
    assert.equal(ignored('build', true), true);
    assert.equal(ignored('build'), false);
    assert.equal(ignored('top'), true);
    assert.equal(ignored('sub/top'), false);
    assert.equal(ignored('a/b', true), true);
    assert.equal(ignored('a/x/y/b', true), true);
    assert.equal(ignored('x/y/deep', true), true);
    assert.equal(ignored('b.txt'), true);
    assert.equal(ignored('d.txt'), false);
    assert.equal(ignored('#hash'), true);
  });

  it('strips a leading BOM, and matches without case when asked', () => {
    assert.equal(isIgnored(parseGitignore('\uFEFFa.tsx\nb.tsx\n', '/r'), '/r/a.tsx', false), true);
    const rules = parseGitignore('Legacy/\n[A-C].tsx\n', '/r', { ignoreCase: true });
    assert.equal(isIgnored(rules, '/r/legacy', true), true);
    assert.equal(isIgnored(rules, '/r/b.TSX', false), true);
    assert.equal(isIgnored(parseGitignore('Legacy/\n', '/r', { ignoreCase: false }), '/r/legacy', true), false);
  });
});

describe('cli: report (bugs [50], [61], [62], [71])', () => {
  it('maps the token lines back to the file on disk (p9 drift)', async () => {
    const dir = project({}, 'drift');
    const { report } = await runIn(dir, ['.']);
    const file = fileOf(report, 'drift.tsx');
    assert.deepEqual(file.changes.map(({ line, message }) => `${line} ${message.split(' ')[0]}`), ['2 import', '7 --ods-color-primary-500']);
    assert.deepEqual(file.markers.map(({ line }) => line), [8]);
  });

  it('aligns lines after deletions and insertions', () => {
    assert.deepEqual(alignLines('a\nb\nc\nd', 'a\nc\nd'), [1, 3, 4]);
    assert.deepEqual(alignLines('a\nb\nc', 'a\nm\nb\nc'), [1, 2, 2, 3]);
    assert.deepEqual(alignLines('a\nb\nc', 'a\nB\nc'), [1, 2, 3]);
    assert.deepEqual(alignLines('a\nb\nc\nd', 'a\nX\nY\nZ\nd'), [1, 2, 3, 3, 4]);
  });

  it('counts the files that only get markers, and the markers in the files (p18)', async () => {
    const dir = project({}, 'markers-only');
    const first = await runIn(dir, ['.', '--write']);
    assert.equal(first.code, 0);
    assert.equal(first.report.summary.filesChanged, 2);
    assert.equal(first.report.summary.markersAdded, 2);
    assert.match(first.stdout, /2 changed: 0 changes, 2 TODO\(ods-v20\) markers added/);
    assert.match(first.stdout, /^2 files written\./m);
    const second = await runIn(dir, ['.', '--write']);
    assert.equal(second.report.summary.filesChanged, 0);
    assert.equal(second.report.summary.markersAdded, 0);
    assert.equal(second.report.markersBefore, 2);
    assert.match(second.stdout, /^Nothing to write\./m);
  });

  it('counts markers, not the problems they hold', async () => {
    const dir = project({ 'a.css': '.a { box-shadow: 0 0 1px var(--ods-color-primary-500), 0 0 2px var(--ods-color-critical-500); }\n' });
    const { report } = await runIn(dir, ['.', '--write']);
    const markers = (readFileSync(join(dir, 'a.css'), 'utf8').match(/TODO\(ods-v20\)/g) ?? []).length;
    assert.equal(report.summary.markersAdded, markers);
    assert.equal(report.summary.markerItems >= markers, true);
  });

  it('writes the JSON report of the contract, every list sorted by line', async () => {
    const dir = project({ 'a.tsx': `${BADGE}const s = 'var(--ods-color-primary-500)';\nexport const B = () => <Badge color="neutral" />;\n` });
    const { report } = await runIn(dir, ['.']);
    assert.equal(report.version, 3);
    // The keys say what the text report says: markers, points to check, values for the type check.
    assert.deepEqual(Object.keys(report.summary).sort(), ['changes', 'errors', 'filesChanged', 'looks', 'markerItems', 'markersAdded', 'notOds', 'toCheck', 'toCheckByKind', 'typeCheck', 'untyped']);
    for (const key of ['mapping', 'config', 'from', 'scanned', 'markersBefore', 'files', 'byPackage', 'snapshots', 'manifest', 'optOutCss', 'notFinal', 'looks', 'notOds']) {
      assert.ok(key in report, key);
    }
    const file = fileOf(report, 'a.tsx');
    for (const key of ['changes', 'markers', 'toCheck', 'typeCheck', 'untyped', 'looks', 'notOds']) {
      assert.ok(Array.isArray(file[key]), key);
      assert.deepEqual(file[key].map(({ line }) => line), file[key].map(({ line }) => line).sort((a, b) => a - b));
    }
    assert.equal(file.changed, true);
  });

  it('lists the sites left to tsc in the text report', () => {
    const dir = project({ 'a.tsx': "import { Badge } from '@ovhcloud/ods-react';\nexport const A = ({ c }) => <Badge color={c} />;\n" });
    const { stdout } = cli(['.'], dir);
    assert.match(stdout, /^\s+2 {2}type <Badge status=\{…\}>: value computed at runtime: your type check verifies it once on v20 \(nothing to do if it passes\)$/m);
  });

  it('notes the llms files removed in v20 in code', async () => {
    const dir = project({ 'a.ts': "export const url = 'https://ovh.github.io/design-system/latest/llms/react-components-gallery.txt';\n" });
    const { report } = await runIn(dir, ['.']);
    assert.match(fileOf(report, 'a.ts').toCheck[0].message, /react-components-gallery\.txt: removed/);
    assert.equal(fileOf(report, 'a.ts').toCheck[0].kind, 'package');
  });
});

describe('cli: --check', () => {
  it('exits 1 when a file would change, and writes nothing', () => {
    const dir = project({ 'a.tsx': BADGE });
    const { code, stdout } = cli(['.', '--check'], dir);
    assert.equal(code, 1);
    assert.match(stdout, /Check: 1 files to migrate/);
    assert.equal(readFileSync(join(dir, 'a.tsx'), 'utf8'), BADGE);
  });

  it('exits 1 while a TODO(ods-v20) marker is left in the code, and lists it', () => {
    const dir = project({}, 'markers-only');
    cli(['.', '--write'], dir);
    const { code, stdout } = cli(['.', '--check'], dir);
    assert.equal(code, 1);
    assert.match(stdout, /already in the code/);
    assert.match(stdout, /Check: 0 files to migrate, 2 TODO\(ods-v20\) markers in the code\./);
  });

  it('exits 0 on migrated code', () => {
    const dir = project({ 'a.tsx': V20 });
    const { code, stdout } = cli(['.', '--check'], dir);
    assert.equal(code, 0);
    assert.match(stdout, /Check: nothing left to migrate\./);
  });

  it('lists the runtime values of untyped files without failing on them alone', () => {
    const dir = project({ 'a.jsx': "import { Badge } from '@ovhcloud/ods-react';\nexport const A = ({ c }) => <Badge color={c} />;\n" });
    const { code, stdout } = cli(['.', '--check'], dir);
    assert.match(stdout, /^\s+2 {2}untyped /m);
    assert.doesNotMatch(readFileSync(join(dir, 'a.jsx'), 'utf8'), /TODO/);
    assert.equal(code, 1, 'the file would change (color → status)');
  });
});

describe('cli: snapshots', () => {
  it('counts the v19 tokens of a .snap and never rewrites it', async () => {
    const snap = 'exports[`x 1`] = `<div style="color: var(--ods-color-primary-500)" />`;\n';
    const dir = project({ '__snapshots__/a.test.tsx.snap': snap });
    const { report, stdout } = await runIn(dir, ['.', '--write']);
    assert.equal(report.snapshots.files, 1);
    assert.equal(report.snapshots.tokens, 1);
    assert.match(stdout, /1 v19 tokens in 1 test snapshots/);
    assert.equal(readFileSync(join(dir, '__snapshots__/a.test.tsx.snap'), 'utf8'), snap);
  });

  it('does not count names that ODS v19 never declared', async () => {
    const dir = project({ 'a.snap': 'exports[`x 1`] = `<div class="bg-[--ods-color-blue-100]" />`;\n' });
    const { report } = await runIn(dir, ['.']);
    assert.equal(report.snapshots.tokens, 0);
    assert.equal(report.snapshots.unknown, 1);
  });
});

describe('cli: config and --from', () => {
  it('reads --config, prints it, and puts it in the report', async () => {
    const dir = project({ 'a.tsx': BADGE, 'look.json': JSON.stringify({ look: { 'badge-accent-filled': 'v19' }, version: 1 }) });
    const { code, report, stdout } = await runIn(dir, ['.', '--config', 'look.json']);
    assert.equal(code, 0);
    assert.match(stdout, /^Config: look\.json/m);
    assert.equal(report.config.file, join(dir, 'look.json'));
    assert.equal(report.config.look['badge-accent-filled'], 'v19');
  });

  it('finds ./ods-migrate.config.json', async () => {
    const dir = project({ 'a.tsx': BADGE, 'ods-migrate.config.json': '{}' });
    const { report, stdout } = await runIn(dir, ['.']);
    assert.match(stdout, /^Config: ods-migrate\.config\.json/m);
    assert.equal(report.config.file, join(dir, 'ods-migrate.config.json'));
  });

  it('rejects a broken config with exit 2, before writing', () => {
    for (const text of ['{ nope', JSON.stringify({ look: { 'badge-accent-filled': 'blue' } }), JSON.stringify({ colors: true }), JSON.stringify({ version: 2 })]) {
      const dir = project({ 'a.tsx': BADGE, 'c.json': text });
      const { code, stderr } = cli(['.', '--config', 'c.json', '--write'], dir);
      assert.equal(code, 2, text);
      assert.match(stderr, /^ods-migrate: /);
      assert.equal(readFileSync(join(dir, 'a.tsx'), 'utf8'), BADGE);
    }
    const { code } = cli(['.', '--config', 'missing.json'], project({ 'a.tsx': BADGE }));
    assert.equal(code, 2);
  });

  it('passes the v19 look to the codemod', () => {
    const dir = project({ 'a.tsx': BADGE, 'c.json': JSON.stringify({ look: { 'badge-accent-filled': 'v19' } }) });
    cli(['.', '--config', 'c.json', '--write'], dir);
    assert.match(readFileSync(join(dir, 'a.tsx'), 'utf8'), /status="accent" emphasis="high"/);
  });

  it('writes the opt-out CSS with --write only, and never over a file it did not write', async () => {
    const configModule = {
      ConfigError: Error,
      defaultConfig: () => ({ file: null, look: {}, optOutCss: null, pending: [], version: 1 }),
      describeConfig: () => ['button-radius: v19'],
      findConfig: () => null,
      loadConfig: (path) => ({ file: path, look: { 'button-radius': 'v19' }, optOutCss: join(path, '..', 'ods-v19-look.css'), pending: [], version: 1 }),
      optOutCss: () => '[data-ods="button"] { border-radius: 4px; }\n',
    };
    const dir = project({ 'a.tsx': BADGE, 'c.json': '{}' });
    const dry = await runIn(dir, ['a.tsx', '--config', 'c.json'], { configModule });
    assert.equal(dry.code, 0);
    assert.equal(existsSync(join(dir, 'ods-v19-look.css')), false);
    assert.deepEqual(dry.report.optOutCss, { path: 'ods-v19-look.css', upToDate: false, written: false });

    const wet = await runIn(dir, ['a.tsx', '--config', 'c.json', '--write'], { configModule });
    assert.equal(wet.code, 0);
    assert.equal(readFileSync(join(dir, 'ods-v19-look.css'), 'utf8'), '/* Generated by ods-migrate from c.json */\n[data-ods="button"] { border-radius: 4px; }\n');
    assert.match(wet.stdout, /Import it once, after the ODS theme, outside any CSS @layer/);
    assert.equal(wet.report.optOutCss.written, true);

    const own = project({ 'a.tsx': BADGE, 'c.json': '{}', 'ods-v19-look.css': '.mine {}\n' });
    const refused = await runIn(own, ['a.tsx', '--config', 'c.json', '--write'], { configModule });
    assert.equal(refused.code, 2);
    assert.match(refused.stderr, /not generated by ods-migrate/);
    assert.equal(readFileSync(join(own, 'ods-v19-look.css'), 'utf8'), '.mine {}\n');
    assert.equal(readFileSync(join(own, 'a.tsx'), 'utf8'), BADGE);
  });

  it('reads the ODS major from the nearest package.json, or takes --from', async () => {
    const dir = project({
      'apps/a/package.json': JSON.stringify({ dependencies: { '@ovhcloud/ods-react': '^20.0.0' } }),
      'apps/a/src/a.tsx': BADGE,
      'apps/b/package.json': JSON.stringify({ dependencies: { '@ovh-ux/muk': '^1.2.0' } }),
      'apps/b/src/b.tsx': BADGE,
      'apps/c/src/c.tsx': BADGE,
      'package.json': JSON.stringify({ devDependencies: { '@ovhcloud/ods-react': '~19.4.0' } }),
    });
    const { report } = await runIn(dir, ['.', '--built-on-ods', '@ovh-ux/muk']);
    assert.deepEqual(['a.tsx', 'b.tsx', 'c.tsx'].map((name) => fileOf(report, name).from), [20, 19, 19]);
    assert.equal(report.from, null);
    const forced = await runIn(dir, ['.', '--from', '20']);
    assert.equal(fileOf(forced.report, 'c.tsx').from, 20);
    assert.equal(forced.report.from, 20);
  });
});

describe('cli: package.json', () => {
  it('migrates package.json files with the lockfile next to them', async () => {
    const dir = project({
      'package-lock.json': '{}',
      'package.json': `${JSON.stringify({ dependencies: { '@shikijs/langs': '^3.11.0', react: '^19.0.0' } }, null, 2)}\n`,
      'tailwind.config.js': 'export default {};\n',
    });
    const { report } = await runIn(dir, ['.', '--write']);
    const manifest = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
    assert.equal(manifest.dependencies['@shikijs/langs'], '^4.3.0');
    assert.deepEqual(manifest.overrides, { '@types/react': '^19', '@types/react-dom': '^19' });
    assert.equal(report.manifest.length, 1);
    assert.equal(report.manifest[0].changes.length, 2);
    assert.equal(report.summary.filesChanged, 1);
  });

  it('writes an npm override that npm accepts on the Vite React TS template', async () => {
    const dir = project({
      'package-lock.json': '{}',
      'package.json': `${JSON.stringify({ name: 'vite-app', dependencies: { react: '^19.1.0', 'react-dom': '^19.1.0' }, devDependencies: { '@types/react': '^19.1.2', '@types/react-dom': '^19.1.2' } }, null, 2)}\n`,
    });
    await runIn(dir, ['.', '--write']);
    assert.deepEqual(JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).overrides, { '@types/react': '$@types/react', '@types/react-dom': '$@types/react-dom' });
  });
});

describe('cli: performance', () => {
  /* A pass that turns quadratic takes 16 times longer on 4 times the lines; a linear one about 4
     times. The ratio holds on a loaded CI worker, where an absolute bound did not. */
  it('migrates 4 times the lines of a file in less than 8 times the time', { timeout: 120_000 }, () => {
    const time = (lines) => {
      let source = "import { Badge } from '@ovhcloud/ods-react';\nexport const A = () => (<>\n";
      for (let i = 0; i < lines; i++) {
        source += i % 2 ? '  <Badge color="primary">a</Badge>\n' : '  <b style={{ boxShadow: "var(--ods-color-primary-500)" }} />\n';
      }
      source += '</>);\n';
      const dir = project({ 'big.tsx': source });
      const start = Date.now();
      const { code } = cli(['.'], dir);
      assert.equal(code, 0);
      return Date.now() - start;
    };
    const quarter = time(6_750);
    const full = time(27_000);
    assert.ok(full < 8 * quarter, `${quarter} ms, then ${full} ms`);
  });
});
