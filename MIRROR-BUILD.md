# 镜像版悬浮球（dsh-orb fork）

一个从 [dsh-orb-cordis](https://github.com/mini-yifan/dsh-orb-cordis) fork 出来的精简版：
**一个 Agent、一个 Session、两个交互界面**。主窗口和悬浮球看的是同一份会话，
球不建会话、不写上下文、不另起 agent。

## 与上游的差别

删掉的：

| 模块 | 原作用 |
|---|---|
| `packages/computer-use` | 13 个 GUI 工具、`code_agent` 后台派活、套索截图服务 |
| `packages/desktop` | 后台桌面 agent 与平台原生库 |
| `packages/voice` | 唤醒词、语音输入、朗读（含 ~197 MB 本地模型） |
| mesh（vendor） | 互联、手机派活 |
| 独立 preset | `preset-computer-use` / `preset-desktop` / `preset-desktop-raw` |

保留并改造的：

- **helper**（球窗口本体）：56px 球（窗口 80 = 56 + 12×2），悬停展开、点击钉住、拖边收条
- **host**：`attachSession` 跟随主窗口会话；会话 id 落盘，Host 重启后恢复
- **native-selection**：划词工具条（搜索 / 翻译 / 发给 AI）
- **client-settings**：设置页，新增会话上报模块

## 三条链路怎么走

```
主窗口切会话 ──► uiSession.adapter.current ──► POST /.dsh-orb/active-session
                                              └─► OrbRuntime.attachSession(id)
                                                    └─► resolveAgent + 重放事件 ──► 球
球发消息 ─────► host 同一 sessionController.prompt({ sessionId })  ──► 主窗口同步显示
会话事件 ─────► 400ms 轮询 ──► 球缘状态：待机 / 思考 / 工具 / 审批 / 完成
```

审批只读：球上显示 `approval/asked` 的卡片和「去主窗口处理」，**不抢应答权**——
一个应答者 waterfall 只有一个赢家，球抢了主窗口就收不到。

## 构建与安装

```sh
pnpm install
pnpm build
pnpm --filter dsh-orb run pack     # -> dsh-orb-<版本>.tgz
dsh plugin add ./dsh-orb-<版本>.tgz
```

`run pack` 的 `run` 不能省：不带的那个是 pnpm 自带的 pack，捆绑的 `node_modules`
一个都不会进包。

## 撤销

设置 → 插件 → 移除 `dsh-orb`。profile 里的偏好文件在 `~/.dsh/dsh-orb/`，
删除即回到干净状态。

## 踩过的两个坑（都已在 0.4.0 修掉）

1. **客户端服务必须声明注入**。官方客户端插件都写
   `export const inject = ['sessions', 'remote', 'uiSession', 'slots', 'locale']`；
   只写 `['slots']` 时 `ctx.get('uiSession')` 恒为 `undefined`，上报逻辑一声不响地不跑。
2. **会话 id 在 `key` 上，不在 `sessionId` 上**。`uiSession.adapter.current` 给的是
   `{ key, hooks, keyedHooks, props }`；`key` 才是会话 id，未绑定时为 `undefined`。

页面里留了一个探针：首次绑定会 `POST /.dsh-orb/client-probe`，host 写
`~/.dsh/dsh-orb/client-probe.json`。再遇到「球不跟」时看一眼这个文件就能分清是
「模块没跑」（`bound:false`）还是「读不到会话」（`sessionId:''`）。

## 验证状态（0.4.0）

- 主窗口切会话 → 球跟着切：**实机确认**
- 球发消息进同一会话、状态五态、会话跨重启保留：单测 + 实机
- 审批卡片：只有审计事件的单测，没有真实审批事件触发过

