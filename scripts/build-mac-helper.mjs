#!/usr/bin/env node
/**
 * 仅在 macOS 下从 C++/Objective-C++ 源码构建桌面 Helper 的原生扩展：
 * `runtime/electron-helper/mac-window-helper.node`。
 *
 * 非 macOS 平台（Windows / Linux）静默跳过并返回退出码 0，保证跨平台 `npm run build` 畅通。
 * 使用 N-API v8 + `-undefined dynamic_lookup` 编译通用二进制（arm64 + x86_64，兼容 Node 与 Electron）。
 * @module dsh-pet-dshwe/scripts/build-mac-helper
 */
import { spawnSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

if (process.platform !== 'darwin') {
  console.log(`[build-mac-helper] skipping macOS native helper build on ${process.platform}`);
  process.exit(0);
}

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const SRC = join(ROOT, 'runtime', 'electron-helper', 'native', 'mac-window-helper.mm');
const OUT = join(ROOT, 'runtime', 'electron-helper', 'mac-window-helper.node');

if (!existsSync(SRC)) {
  console.error(`[build-mac-helper] missing native source: ${SRC}`);
  process.exit(1);
}

const force = process.argv.includes('--force');
if (!force && existsSync(OUT) && statSync(OUT).mtimeMs >= statSync(SRC).mtimeMs) {
  console.log('[build-mac-helper] up-to-date: runtime/electron-helper/mac-window-helper.node');
  process.exit(0);
}

const findIncludeDir = () => {
  const candidates = [
    process.env.npm_config_nodedir ? join(process.env.npm_config_nodedir, 'include', 'node') : '',
    join(dirname(process.execPath), '..', 'include', 'node'),
    '/opt/homebrew/include/node',
    '/usr/local/include/node',
  ].filter(Boolean);
  return candidates.find((dir) => existsSync(join(dir, 'node_api.h')));
};

const includeDir = findIncludeDir();
if (!includeDir) {
  console.error('[build-mac-helper] node_api.h not found (set npm_config_nodedir or install Node headers)');
  process.exit(1);
}

const compile = (archs) =>
  spawnSync(
    'clang++',
    [
      '-std=c++17',
      '-shared',
      '-undefined',
      'dynamic_lookup',
      '-fobjc-arc',
      ...archs.flatMap((a) => ['-arch', a]),
      '-mmacosx-version-min=11.0',
      '-framework',
      'Cocoa',
      '-I',
      includeDir,
      SRC,
      '-o',
      OUT,
    ],
    { cwd: ROOT, stdio: 'inherit' },
  );

// 优先构建通用二进制（arm64 + x86_64）；若宿主机 SDK 仅支持当前架构则回退单架构。
let res = compile(['arm64', 'x86_64']);
if (res.status !== 0) {
  const hostArch = process.arch === 'arm64' ? 'arm64' : 'x86_64';
  console.warn(`[build-mac-helper] universal build failed, retrying single-arch (${hostArch})...`);
  res = compile([hostArch]);
}

if (res.status !== 0) {
  console.error(`[build-mac-helper] clang++ exited with code ${res.status}`);
  process.exit(res.status || 1);
}

console.log('[build-mac-helper] ✓ runtime/electron-helper/mac-window-helper.node');
