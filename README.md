# 量级论大乱斗 V1.0.0（Power Scale Arena）

一款灵感来源于**贴吧量级论**与 **VS Battles Wiki（VSBW）** 的 1v1 策略对战 / 电子斗蛐蛐卡牌网页游戏。支持**自动斗蛐蛐**与**手动操控技能**双模式，内置可视化卡牌与词条编辑器，纯静态零构建，打开浏览器即可开打。

---

## 核心特色

- **严谨的 VSBW 对数量级体系（V1 街区级及以下 `T0 ~ T4`）**
  - 攻/防采用焦耳对数刻度 `L = log10(E)`，速度采用对数刻度 `V = log10(m/s)`，严格遵循 **AP（攻击强度）与 DC（破坏范围）分离原则**。
  - 血量采用全量级共享的相对血量池（`50 ~ 200`），通过攻防对数差 `ΔL` 映射线性伤害，彻底解决对数与线性混算问题。
- **速度碾压与跨量级机制压制**
  - 速度差 `ΔV` 触发 1~5 动连打与单体闪避（快 10,000 倍触发 Speed Blitz 5 动 + 95% 单体闪避），可被 `[范围洗地]` 与 `[领域必中]` 反制。
  - 技能独立标注表现力位格 `powerTier`，实现“低肉身 + 高位格异能抹消（如幻想杀手）”与“高量级对低位格机制衰减（`×0.1 / ×0.001`）”。
- **双模式对战 + 防自嗨 Cost 估价**
  - 支持 **自动斗蛐蛐** 与 **手动操控 P1（含防御蓄力）**。
  - 每张卡自动计算综合构建点数 **Cost**，支持 **自由斗蛐蛐** 与 **160 / 210 / 310 / 600 限点竞技房**。
- **贴吧风战报实况 & 可视化编辑器**
  - 内置 179 名 T0~T4 角色、13 组快捷对局与 90 条贴吧论战风播报文案。
  - 支持自由 DIY 捏卡、套用经典词条积木（不可侵、幻想杀手、超级赛亚人、动作归零、无量空处等），并一键导出/导入标准 JSON。

---

## 快速开始

- **本地运行**：克隆或下载本仓库后，直接双击根目录的 `index.html` 即可在浏览器运行（零构建、无需安装依赖）。
- **在线试玩**：在 GitHub 仓库 `Settings → Pages` 中将 Branch 设为 `main` / `/ (root)`，保存后即可获得免费在线访问链接。

---

Cloudflare Pages 同样使用仓库根目录，选择静态站点，构建命令留空，输出目录设为 `/`。网页无需安装 Node。文件模式从 `roster.js` 加载，HTTP 与 Android WebView 优先读取随站点提供的 `roster.json`，失败时回退至 JS 镜像。

## 备份与恢复

在图鉴点「导出整库 JSON」，或在编辑器点「导出单卡 JSON」，再到 JSON 区点「保存文件」。Android 使用系统文件选择器。遇到内嵌浏览器拦截下载，可用「复制 JSON」。恢复时选择「读取文件」或粘贴 JSON，检查后再「确认导入」。相同 ID 会覆盖本地卡牌。浏览器与 APK 的存档彼此独立，换设备、卸载或换签名前请先备份。

## Android APK

1. 将源码、锁文件及 `.github/workflows/build-apk.yml` 提交到 GitHub 默认分支，启用 Actions。
2. 在 **Actions → Build Android APK → Run workflow** 选择分支运行。成功后到该次运行的 **Artifacts** 下载 `liangjilun-arena-debug`，解压后安装 APK。
3. 发布版本时，在已推送的版本提交上运行 `git tag v1.0.0` 和 `git push origin v1.0.0`。推送 `v*` 标签会在构建成功后创建或更新对应 Release，手机可从 Assets 直接下载 `liangjilun-arena-debug.apk`。仓库策略需允许发布作业的 `contents: write` 权限。重跑同一标签会替换同名附件。

**签名**　云端产物由 Android Debug 密钥签名，适合测试。全新 runner 可能生成不同密钥，签名不一致时系统拒绝覆盖安装。长期发布请在 Android Studio 中打开下述生成的 `android/`，选择 Build → Generate Signed Bundle / APK → APK → release，使用独立保管的 Android 发布密钥。后续版本沿用同一密钥并递增 `package.json` 版本。切勿提交密钥和密码。

**本地复现**　准备 Node 22、JDK 17、Android SDK 34 和 Build Tools 34.0.0。Windows 本地 Gradle 建议在纯英文短路径下检出项目，以免 Android 构建工具拦截非 ASCII 路径。原目录仍可直接运行网页和 Node 校验。

```sh
npm ci --ignore-scripts
node scripts/sync-roster.js --check-only
node scripts/test-instant-kill.js
node scripts/prepare-apk-web.js
npx cap add android
npm run apk:sync
cd android
./gradlew assembleDebug
```

已有 Android 工程时跳过 `cap add`。Windows 用 `gradlew.bat assembleDebug`。每次改网页或原生入口后重新运行 `npm run apk:sync`，该命令重建临时 `www/`、同步离线资源并写入原生返回键及文档导出逻辑。持久修改请写入 `scripts/android/MainActivity.java`，生成目录不提交。

## 角色投稿与规则规范

- 项目总纲与数学规范见 [`DESIGN_MASTER.md`](./DESIGN_MASTER.md)。
- 标准化角色与词条录入规范（兼容 AI 辅助录卡）见 [`skills/power-scale-card-curator/SKILL.md`](./skills/power-scale-card-curator/SKILL.md)。
- 欢迎在网页编辑器中制作角色后点击 **「导出单卡 JSON」**，提交 Issue 分享你的角色卡！

---

## 免责声明

本项目为非盈利性质的个人兴趣与机制实验作品，内置测试角色名称与设定均源自公开动漫/影视/游戏作品，版权归原著作权方所有。
