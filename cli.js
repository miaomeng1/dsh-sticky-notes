#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const env = process.env;
const windows = process.platform === 'win32';

function findDsh() {
  if (env.DSH_BIN) return env.DSH_BIN;
  if (windows) {
    const roots = [env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Programs'),
      env.ProgramFiles, env['ProgramFiles(x86)']].filter(Boolean);
    const dirs = roots.map(root => join(root, 'DeepSeek Harness', 'resources', 'runtime', 'cli', 'bin'));
    dirs.push(...(env.PATH || '').split(';').filter(Boolean));
    for (const dir of dirs) {
      for (const name of ['dsh.exe', 'dsh.cmd']) {
        const file = join(dir.replace(/^"|"$/g, ''), name);
        if (existsSync(file)) return file;
      }
    }
    return 'dsh.exe';
  }
  const mac = '/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh';
  return process.platform === 'darwin' && existsSync(mac) ? mac : 'dsh';
}

const patch = fileURLToPath(new URL('./cordis.patch.yml', import.meta.url));
const args = ['web', '--patch', patch, ...process.argv.slice(2), '--host', '127.0.0.1', '--port', '0'];
const bin = findDsh();

function launch() {
  if (!windows || !/\.(cmd|bat)$/i.test(bin)) {
    return spawn(bin, args, { stdio: 'inherit' });
  }
  // Batch files require cmd.exe. Quote every argument and reject shell expansion.
  const values = [bin, ...args];
  if (values.some(value => /["%\r\n!^&|<>]/.test(value))) {
    console.error('Windows 批处理路径或参数含特殊字符，请改用简单路径。');
    process.exit(1);
  }
  const command = values.map(value => '"' + value + '"').join(' ');
  return spawn(env.ComSpec || 'cmd.exe', ['/d', '/v:off', '/s', '/c', '"' + command + '"'],
    { stdio: 'inherit', windowsVerbatimArguments: true });
}

const child = launch();
child.once('error', error => {
  console.error('无法启动 DSH，请安装命令行工具或将 DSH_BIN 指向启动文件。', error.message);
  process.exitCode = 1;
});
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => child.kill(signal));
}
child.once('exit', code => { process.exitCode = code ?? 1; });
