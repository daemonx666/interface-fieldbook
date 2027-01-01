import { constants } from 'node:fs';
import { chmod, copyFile, lstat, mkdir, mkdtemp, readFile, realpath, utimes, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const files = [
  'LICENSE',
  'docs/brand-icon.svg',
  'plugin.json',
  'skills/interface-fieldbook/SKILL.md',
  'skills/interface-fieldbook/references/catalog.json',
  'skills/interface-fieldbook/references/page-audit.md',
  'skills/interface-fieldbook/scripts/find-prompts.py',
].sort();
const epoch = new Date('1980-01-01T00:00:00Z');

function outsideRepository(target) {
  const relative = path.relative(root, target);
  return relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative);
}

async function packagePlugin() {
  const args = process.argv.slice(2);
  if (args.length > 1 || args[0]?.startsWith('-')) {
    throw new Error('Usage: node scripts/package-plugin.mjs [output.zip outside this repository]');
  }
  const temporaryRoot = await realpath(tmpdir());
  if (!outsideRepository(temporaryRoot)) throw new Error('System temporary directory must be outside the repository.');
  let requestedOutput;
  if (args[0]) {
    const requested = path.resolve(args[0]);
    requestedOutput = path.join(await realpath(path.dirname(requested)), path.basename(requested));
    if (!outsideRepository(requestedOutput) || path.extname(requestedOutput).toLowerCase() !== '.zip') {
      throw new Error('Output must be a .zip file outside the repository, in an existing directory.');
    }
  }

  // Read only explicitly listed regular files; reject symlinks in every path segment.
  const sources = [];
  for (const name of files) {
    const segments = name.split('/');
    if (segments.some(segment => !segment || segment === '.' || segment === '..' || segment.includes('\\'))) {
      throw new Error('Unsafe package path: ' + name);
    }
    let source = root;
    for (let index = 0; index < segments.length; index++) {
      source = path.join(source, segments[index]);
      const info = await lstat(source);
      if (info.isSymbolicLink() || (index === segments.length - 1 ? !info.isFile() : !info.isDirectory())) {
        throw new Error('Package paths must be regular files with no symlink segments: ' + name);
      }
    }
    const contents = await readFile(source);
    if (contents.length > 100 * 1024 * 1024) throw new Error('Package file exceeds 100 MiB: ' + name);
    sources.push({ name, contents });
  }
  const manifest = JSON.parse(sources.find(source => source.name === 'plugin.json').contents.toString('utf8'));
  if (manifest.$schema !== 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json' ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(manifest.name) ||
      !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(manifest.version)) {
    throw new Error('Expected a portable manifest with a stable kebab-case name and semantic version.');
  }
  if (sources.reduce((total, source) => total + source.contents.length, 0) > 512 * 1024 * 1024) {
    throw new Error('Package exceeds 512 MiB uncompressed.');
  }

  const destination = await mkdtemp(path.join(temporaryRoot, 'interface-fieldbook-plugin-'));
  const staging = path.join(destination, 'package');
  for (const { name, contents } of sources) {
    const target = path.join(staging, name);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, contents, { flag: 'wx', mode: 0o644 });
    await chmod(target, 0o644);
    await utimes(target, epoch, epoch);
  }
  const archive = path.join(destination, manifest.name + '-' + manifest.version + '.zip');
  const result = spawnSync('zip', ['-X', '-D', '-q', '-9', archive, ...files], {
    cwd: staging,
    env: { ...process.env, TZ: 'UTC', ZIPOPT: '' },
    encoding: 'utf8',
  });
  if (result.error) throw new Error('Install the system zip command: ' + result.error.message);
  if (result.status !== 0) throw new Error('zip failed: ' + (result.stderr || result.stdout).trim());
  const contents = await readFile(archive);
  if (contents.length > 100_000_000) throw new Error('ZIP exceeds the 100 MB upload limit.');
  // COPYFILE_EXCL prevents overwriting an existing file or following an output symlink.
  if (requestedOutput) await copyFile(archive, requestedOutput, constants.COPYFILE_EXCL);
  console.log(JSON.stringify({
    zip: requestedOutput || archive,
    files: files.length,
    bytes: contents.length,
    sha256: createHash('sha256').update(contents).digest('hex'),
    staging,
  }, null, 2));
}

packagePlugin().catch(error => {
  console.error('Plugin packaging failed: ' + error.message);
  process.exitCode = 1;
});
