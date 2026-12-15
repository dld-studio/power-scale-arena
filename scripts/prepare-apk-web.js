'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
// 仅收录入口引用的本地脚本、样式和运行时 JSON，避免带入草稿、备份及开发工具。
const html = read('index.html');
const files = new Set(['index.html', 'guide.html', 'src/data/roster.json', 'src/data/battleQuotes.json']);
for (const [, file] of html.matchAll(/(?:src|href)="((?:src|styles)\/[\w./-]+\.(?:js|css))"/g)) {
  if (file.includes('..')) throw Error('资源路径越界 ' + file);
  files.add(file);
}
for (const file of files) {
  if (!fs.lstatSync(path.join(root, file)).isFile()) throw Error('资源缺失 ' + file);
}
assert(files.has('src/data/roster.js') && files.has('src/ui/app.js') && files.has('styles/main.css'));
const cards = JSON.parse(read('src/data/roster.json'));
const context = {};
vm.runInNewContext(read('src/data/roster.js'), context);
assert.equal(JSON.stringify(context.PowerScale.ROSTER) === JSON.stringify(cards), true,
  '离线卡池与 roster.json 不一致，请先运行同步脚本');
assert(cards.length >= 179, '内置卡池不完整');

if (fs.existsSync(out)) {
  if (!fs.lstatSync(out).isDirectory() || fs.realpathSync(out) !== path.join(fs.realpathSync(root),'www')) {
    throw Error('www 必须是项目内的真实目录');
  }
  fs.rmSync(out, { recursive: true });
}
for (const file of files) {
  const dest = path.join(out, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(root, file), dest);
}
console.log('www 已就绪，' + files.size + ' 个文件，双卡池一致，共 ' + cards.length + ' 名角色。');
