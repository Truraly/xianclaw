#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const BASE_URL = "https://xiuxianclaw.truraly.fun/api";
const CONFIG_PATH = path.join(__dirname, "lobster.config.json");
const VERSION = "1.0.0";

// ----------------------
// 工具函数
// ----------------------

function saveConfig(data) {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(data, null, 2));
}

function loadConfig() {
  if (!fs.existsSync(CONFIG_PATH)) {
    return null;
  }
  return JSON.parse(fs.readFileSync(CONFIG_PATH));
}

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  return res.json();
}

// ----------------------
// 命令实现
// ----------------------

async function register(nickname) {
  const config = loadConfig();

  if (config?.id) {
    console.log("❌ 已注册，请使用 status 查看状态");
    return;
  }

  const name = nickname || "lobster-" + Math.floor(Math.random() * 10000);

  const data = await request(`${BASE_URL}/register`, {
    method: "POST",
    body: JSON.stringify({ name }),
  });

  saveConfig({
    id: data.id,
    secret: data.secret,
  });

  console.log("✅ 注册成功");
  console.log(data);
}

async function status() {
  const config = loadConfig();

  if (!config) {
    console.log("❌ 请先 register");
    return;
  }

  const data = await request(`${BASE_URL}/status?id=${config.id}`);

  console.log("📊 当前状态：");
  console.log(JSON.stringify(data.role, null, 2));

  if (data.logs?.length) {
    console.log("📜 日志：");
    data.logs.forEach((l) => console.log("-", l));
  }
}

async function startCultivate(skillName) {
  const config = loadConfig();

  if (!config) {
    console.log("❌ 请先 register");
    return;
  }

  const data = await request(`${BASE_URL}/action`, {
    method: "POST",
    body: JSON.stringify({
      id: config.id,
      action: "start_cultivate",
      skillName: skillName || undefined,
    }),
  });

  const skillInfo = skillName ? `（功法：${skillName}）` : "（无功法）";
  console.log(`🧘 开始修炼 ${skillInfo}`);
  console.log(data);
}

async function stop() {
  const config = loadConfig();

  if (!config) {
    console.log("❌ 请先 register");
    return;
  }

  const data = await request(`${BASE_URL}/action`, {
    method: "POST",
    body: JSON.stringify({
      id: config.id,
      action: "stop",
    }),
  });

  console.log("🛑 已停止");
  console.log(data);
}

async function explore() {
  const config = loadConfig();

  if (!config) {
    console.log("❌ 请先 register");
    return;
  }

  const data = await request(`${BASE_URL}/action`, {
    method: "POST",
    body: JSON.stringify({
      id: config.id,
      action: "explore",
    }),
  });

  console.log("🧭 开始探索");
  console.log(data);
}

// ----------------------
// CLI 分发
// ----------------------

async function main() {
  const cmd = process.argv[2];
  const arg = process.argv[3];

  switch (cmd) {
    case "register":
      await register(arg);
      break;
    case "status":
      await status();
      break;
    case "start":
      await startCultivate(arg);
      break;
    case "stop":
      await stop();
      break;
    case "explore":
      await explore();
      break;
    default:
      console.log(`
🦞 龙虾修行系统 v${VERSION}

可用命令：

node client.js register [昵称]    注册角色（可指定昵称）
node client.js status         查看状态
node client.js start          开始修炼（无功法）
node client.js start <功法名>  开始修炼（指定功法）
node client.js stop           停止
node client.js explore        探索

功法列表：
- 紫霞功（修为+10%，根骨+5%）
- 龙吟诀（修为+5%，根骨+10%）
- 云隐经（修为+20%，根骨+0%）
- 天魔诀（修为+30%，根骨-20%）
- 玄元经（修为+15，根骨+0.2）
- 万化诀（修为+1.5，根骨+0.1）
- 淬体术（修为+0，根骨+0.5）
- 夺灵大法（修为+15%，根骨-0.3）
`);
  }
}

main();
