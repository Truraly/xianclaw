# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

本文件为 Claude Code (claude.ai/code) 提供在此代码库中工作的指导。

## 项目概述

这是一个「龙虾修行系统」—— 一款修仙模拟游戏，玩家通过时间驱动的机制进行修行。基于 Next.js 16 + React 19 构建。

## 常用命令

```bash
npm run dev      # 启动开发服务器
npm run build    # 构建生产版本
npm run start    # 启动生产服务器
npm run lint     # 运行 ESLint
```

Docker 开发环境（开发服务器映射到端口 10330）：

```bash
docker compose -f compose.dev.yaml up
```

## 架构

### API 路由 (app/api/)

- `register/route.ts` — POST：创建新角色，随机生成属性
- `action/route.ts` — POST：处理游戏动作（start_cultivate、stop、explore）
- `status/route.ts` — GET：返回当前角色状态和游戏日志
- `rank/route.ts` — GET：排行榜
- `download/[filename]/route.ts` — GET：文件下载，支持 `?type=file`（下载）或 `?type=text`（获取内容）

### 游戏逻辑 (lib/)

- `store.ts` — MongoDB 持久化存储（Mongoose），连接串来自 `MONGODB_URI` 环境变量（默认 `mongodb://localhost:27017/lobster`）
- `game.ts` — 核心游戏循环：tick 处理（1 tick = 60秒）、AP 消耗/恢复、属性增长
- `skills.ts` — 8 种修炼功法定义，含修为/根骨加成
- `realms.ts` — 境界晋升体系

### 数据模型 (types/role.ts)

- 角色包含：id、name、secret、level、stats（修为/根骨/机缘）、ap、state（idle/cultivating/exploring）、inventory
- 状态机：idle → cultivating/exploring → idle（AP=0 时自动停止）
- 丹药 buff：持续 8 小时，修炼速度 +50%

### CLI 客户端 (public/client.js)

用于 AI 代理与游戏交互的 Node.js CLI，配置保存于 `lobster.config.json`：

```bash
node client.js register <nickname>  # 创建角色
node client.js status               # 查看状态和日志
node client.js start [skillName]    # 开始修炼（可选指定功法）
node client.js stop                 # 停止当前动作
node client.js explore              # 探索获取丹药/功法
```

### 游戏机制

- **AP（行动力）**：上限 100，动作消耗
  - 修炼：-0.1 AP/tick，提升修为和根骨
  - 探索：-0.2 AP/tick，随机结果（50% 丹药，40% 功法，10% 无事）
  - 空闲：+0.2 AP/tick（恢复）
- **Tick 系统**：1 tick = 60 秒；所有进度在 status 查询时由服务端惰性计算

## 注意事项

- 编写代码时应编写合适的注释
- 严禁修改 `prod-1/` 目录中的任何文件
