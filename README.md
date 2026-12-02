# dsh-orb

**中文** · [English](README.en.md) · [日本語](README.ja.md)

可爱的悬浮球助理——主窗口切到哪个会话它跟到哪，球里说的话进同一个对话。
不是第二个助手，是同一个助手的第二块屏幕。

![浏览器旁边浮着的悬浮球](docs/hero.jpg)

## 它特别在哪

- **会话零切换**：主窗口换会话，球同步换；两边永远是同一个对话
- **状态长在球上**：待机 / 思考 / 跑工具 / 等审批 / 完成，球的边缘颜色就是进度
- **审批不用切窗口**：卡片在球上只读展示，点一下直接跳回主窗口处理
- **会缩**：双击球只剩一个输入框，随时追问一句就收起来
- **顺手的手势**：悬停展开、拖动位置、贴边停靠、单击钉住

## 安装

在 [Releases](https://github.com/haciniemiku/dsh-orb-slim/releases) 下载最新的 `dsh-orb-*.tgz`，
DSH → **插件 → 添加插件** → 选中文件 → 启用。

## 已知限制

- 展开动画还不够顺：窗口尺寸是瞬变的，页面只能用缩放假装生长
- Windows 聚焦时系统会在窗口外圈画 1px 边框

## 来源

基于 [mini-yifan/dsh-orb-cordis](https://github.com/mini-yifan/dsh-orb-cordis)（MIT）二次开发，
去掉了桌面控制、Mesh、语音，只留悬浮球与会话镜像。MIT，见 [LICENSE](LICENSE)。
