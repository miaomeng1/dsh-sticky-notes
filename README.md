# Lab2 · dsh 项目便签与待办管理

本项目基于 [Saiful Pantho 的 Sticky Notes 0.3.1](https://github.com/Saifulpantho/deepseek-harness-sticky-notes) 修改，保留原作者版权和 GPL-2.0-only 许可。原项目介绍见 [UPSTREAM.md](UPSTREAM.md)。

## 安装与启动

日常使用选桌面端安装。临时演示选 Web 启动。两种方式任选一种，避免重复加载。测试用 DSH 版本为 `0.3.0-rc.2`。

### 方式一 · DSH 桌面端安装（macOS / Windows）

1. 打开 DeepSeek Harness，进入「插件」并选择安装插件。若只看到「查看安装任务」，先返回插件安装入口。
2. 在 npm 包名输入框中粘贴 `@miaomeng1/dsh-sticky-notes`。保留 `@miaomeng1/` 前缀，省略前缀会装到其他作者的插件。这里无需输入 `npx`。
3. 核对包名后安装并启用。按提示重启 DSH，在侧栏打开「便签」。新建一条记录，退出再打开桌面应用，检查入口和记录是否仍在。

macOS 已确认安装记录。Windows 桌面端与重启恢复仍需实机验证。如果提示版本不兼容，先核对包名和 DSH 版本。

### 方式二 · 临时启动 Web 面板

先安装 DeepSeek Harness 和带 npm 的 Node.js。终端中运行 `node -v` 和 `npm -v` 应显示版本号。

**macOS** 可直接运行已发布的 [npm 包](https://www.npmjs.com/package/@miaomeng1/dsh-sticky-notes)。

```sh
npx @miaomeng1/dsh-sticky-notes@0.4.0-lab.4
```

**Windows** 的 npm 版 lab.4 依赖 Bash。要试用本分支的 lab.5，请下载本分支源码并解压，在有 `package.json` 的目录打开 PowerShell 执行以下命令。macOS 源码也可以用同一命令。

```sh
node cli.js
```

lab.5 还未发布到 npm。发布后两端可用 `npx @miaomeng1/dsh-sticky-notes@0.4.0-lab.5`。Windows 批处理入口尚未用真实 DSH 验证。

首次使用 npx 时核对包名并输入 `y`。若浏览器未自动打开，请访问终端显示的本机地址。保持终端运行，按 Ctrl+C 停止。Web 启动只对本次进程加载插件，默认数据目录为 `~/.dsh/lab-sticky-notes`。

### 找不到 DSH 时

lab.5 优先采用 `DSH_BIN` 指定的文件，否则检查常见安装目录和 PATH。Windows 可以用 `where.exe dsh` 查询可用路径。找不到时，请先安装 DSH 的命令行工具，或把下面示例改为实际路径。批处理路径请避免 `&`、`%` 等特殊字符。

```powershell
# Windows PowerShell
$env:DSH_BIN = 'C:\Program Files\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd'
node cli.js
```

```sh
# macOS
DSH_BIN="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" node cli.js
```

## 启动和演示

在装有 DeepSeek Harness 的 Mac 上双击 `启动演示.command`，或在本目录运行 `bash 启动演示.command`。首次启动若出现预览版说明，点击「继续」。如果浏览器未自动打开，使用终端打印的本机链接。保持终端运行，结束时按 Ctrl+C。

1. 点击 dsh 左下角的「便签」，在项目名称里输入「SVG 编辑器」，添加一条设计备忘。
2. 切到「任务」，添加两项待办。勾选其中一项，展开「已完成」查看。
3. 点击面板顶部的「↓ CSV」并选择「导出全部」。刷新页面后再次打开便签，确认内容和完成状态仍然保留。

![运行截图](demo/board.png)

双击脚本将演示数据保存在 `~/.dsh-lab2-demo`，再次启动会保留记录。其他安装位置可通过环境变量 `DSH_BIN` 指向 dsh 可执行文件。原版与修改版使用相同的插件 ID，请避免在同一实例重复加载。

## 来源与修改范围

原项目提供中文界面、Markdown 便签、待办管理、项目分组、CSV 存储、AI 草稿审核和对话桥接。`index.js` 中的 MasterCsvNotesAdapter 管理文件和变更通知，`client.js` 中的 store 接收状态并通知 React 视图刷新。

2026 年 12 月 16 日的课程版修改包括本地相对路径加载、独立数据目录、启动脚本、浮层位置与背景修正、默认收起空紧急区、修复切换设置页时 React Hook 调用顺序、增加浏览器演示测试。分发时请保留源码、修改说明和 LICENSE。

## 验证

运行 `npm test` 执行单元测试。安装开发依赖后执行 `npm run test:demo`，需要本机 Chrome 和 dsh。浏览器测试使用临时 DSH_HOME，截图输出到 demo 目录。已在 macOS 的 dsh 0.3.0-rc.2 验证便签、待办、CSV 导出与刷新恢复，未测试联网 AI 工具或云同步。

## 课程版 lab.3 的操作改进

主面板的「未完成」和「已标星」显示当前项目、月份及搜索条件范围内的数量。点击任一项可以单独查看，再点一次取消。搜索会直接列出匹配项，包括原来折叠的已完成任务。「清除筛选」恢复所有项目，并保留之前的折叠状态。项目旁的待办数字指尚未完成的任务数。

主输入框支持 ⌘ / Ctrl + Enter 添加。空白内容无法提交，保存期间会拦截重复点击。快捷筛选只影响面板显示，CSV 仍按导出菜单所选项目和类型生成。
