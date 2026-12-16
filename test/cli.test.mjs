import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../cli.js', import.meta.url));
const patch = fileURLToPath(new URL('../cordis.patch.yml', import.meta.url));
function run(bin, cwd) {
  return spawnSync(process.execPath, [cli, '--no-open'], {
    cwd, encoding: 'utf8', env: { ...process.env, DSH_BIN: bin },
  });
}
test('launcher preserves spaced paths, arguments and exit status outside package', t => {
  const dir = mkdtempSync(join(tmpdir(), 'dsh test '));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const win = process.platform === 'win32';
  const bin = join(dir, win ? 'fake dsh.cmd' : 'fake dsh');
  writeFileSync(bin, win
    ? '@echo off\r\nfor %%a in (%*) do echo %%~a\r\nexit /b 7\r\n'
    : '#!/bin/sh\nprintf "%s\\n" "$@"\nexit 7\n', { mode: 0o755 });
  const result = run(bin, dir);
  assert.equal(result.status, 7, result.stderr);
  assert.deepEqual(result.stdout.trim().split(/\r?\n/),
    ['web', '--patch', patch, '--no-open', '--host', '127.0.0.1', '--port', '0']);
});
test('missing explicit launcher reports DSH_BIN', () => {
  const result = run(join(tmpdir(), 'missing-dsh-123.exe'), tmpdir());
  assert.equal(result.status, 1);
  assert.match(result.stderr, /DSH_BIN/);
});
