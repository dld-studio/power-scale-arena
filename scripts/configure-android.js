'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { appId } = require('../capacitor.config.json');
const { version } = require('../package.json');
const app = path.resolve(__dirname, '../android/app');
const main = path.join(app, 'src/main');
const java = path.join(main, 'java', ...appId.split('.'), 'MainActivity.java');
const gradle = path.join(app, 'build.gradle');
const source = fs.readFileSync(gradle, 'utf8');
const [major, minor, patch] = version.split('.').map(Number);
const code = major * 10000 + minor * 100 + patch;
if (!source.includes('applicationId "' + appId + '"') || !/versionName "[^"]+"/.test(source) ||
    !/versionCode \d+/.test(source) || !fs.existsSync(java)) {
  throw Error('未找到预期的 Capacitor Android 工程');
}
for (const file of ['index.html','src/data/roster.js','src/data/roster.json','src/ui/app.js','styles/main.css']) {
  const packaged = fs.readFileSync(path.join(main, 'assets/public', file));
  if (!packaged.equals(fs.readFileSync(path.join(__dirname, '..', file)))) throw Error('APK 资源不同步 ' + file);
}
fs.copyFileSync(path.join(__dirname, 'android/MainActivity.java'), java);
fs.writeFileSync(gradle, source.replace(/versionName "[^"]+"/, 'versionName "' + version + '"')
    .replace(/versionCode \d+/, 'versionCode ' + code));
console.log('Android ' + appId + ' ' + version + ' (' + code + ') 资源及原生入口已就绪。');
