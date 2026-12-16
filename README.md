# Lab2 · dsh 项目便签与待办管理

本项目基于 [Saiful Pantho 的 Sticky Notes 0.3.1](https://github.com/Saifulpantho/deepseek-harness-sticky-notes) 修改，保留原作者版权和 GPL-2.0-only 许可。原项目介绍见 [UPSTREAM.md](UPSTREAM.md)。

## npm 启动

课程版 lab.4 增加命令行入口。需要 Node.js、npm、Bash 和已安装的 DeepSeek Harness。使用 [npm 公开包](https://www.npmjs.com/package/@miaomeng1/dsh-sticky-notes) 可直接运行 `npx @miaomeng1/dsh-sticky-notes`。从源码目录直接运行 `npm start`。两种方式均启动本机 dsh Web，默认使用 `~/.dsh/lab-sticky-notes`，不会永久修改宿主配置。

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
