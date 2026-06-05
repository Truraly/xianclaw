/**
 * JSON → MongoDB 导入脚本
 *
 * 读取 data/roles_202603301639.json，导入到 MongoDB。
 * 运行方式：npx tsx scripts/import-json-to-mongo.ts
 */

import mongoose from "mongoose";
import { readFileSync } from "fs";
import path from "path";
import { merge } from "lodash";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/lobster";
const JSON_PATH = path.join(process.cwd(), "data", "roles_202603301639.json");

// ----------------------
// 角色 Schema（与 lib/store.ts 保持一致）
// ----------------------

const RoleSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    secret: { type: String, required: true },
    level: { type: String, required: true },
    stats: {
      xiwei: { type: Number, default: 0 },
      gengu: { type: Number, default: 1 },
      jiyuan: { type: Number, default: 5 },
    },
    ap: { type: Number, default: 100 },
    state: {
      type: String,
      enum: ["idle", "cultivating", "exploring"],
      default: "idle",
    },
    currentAction: {
      type: {
        type: String,
        enum: ["cultivating", "exploring"],
      },
      skillBonus: Number,
      startTime: Number,
      endTime: Number,
    },
    lastUpdateTime: { type: Number, required: true },
    equippedSkill: String,
    inventory: {
      pills: { type: Number, default: 0 },
      skills: { type: [String], default: [] },
    },
    pillBuffs: { type: [Number], default: [] },
  },
  { versionKey: false },
);

RoleSchema.index({ id: 1 }, { unique: true });
const RoleModel = mongoose.model("Role", RoleSchema);

// ----------------------
// 导入逻辑
// ----------------------

const DEFAULT_ROLE_PARTIAL = {
  state: "idle",
  currentAction: undefined,
  equippedSkill: undefined,
  inventory: { pills: 0, skills: [] },
  pillBuffs: [],
};

function fillMissingFields(role: unknown): unknown {
  return merge({}, DEFAULT_ROLE_PARTIAL, role);
}

async function importJson() {
  // 1. 读取 JSON 文件
  console.log("📖 读取 JSON 文件:", JSON_PATH);
  const fileContent = readFileSync(JSON_PATH, "utf-8");
  const jsonData = JSON.parse(fileContent);

  const rows = jsonData.roles as { id: string; data: string }[];
  console.log(`   找到 ${rows.length} 条角色记录`);

  if (rows.length === 0) {
    console.log("✅ 无数据需要导入");
    return;
  }

  // 2. 连接 MongoDB
  console.log("🔌 连接 MongoDB:", MONGODB_URI);
  await mongoose.connect(MONGODB_URI);
  console.log("   已连接");

  // 3. 导入数据
  let success = 0;
  let failed = 0;

  for (const row of rows) {
    try {
      const role = fillMissingFields(JSON.parse(row.data));

      await RoleModel.findOneAndUpdate(
        // @ts-expect-error - 直接用 id 字段作为查询条件
        { id: (role as { id: string }).id },
        { $set: role },
        { upsert: true, new: true },
      );
      success++;
      console.log(`   ✅ ${(role as { name: string }).name}`);
    } catch (err) {
      failed++;
      console.error(`   ❌ ${row.id}:`, err);
    }
  }

  console.log(`\n📊 导入完成: 成功 ${success}, 失败 ${failed}`);

  await mongoose.disconnect();
  console.log("🔌 已断开 MongoDB");
}

importJson().catch(console.error);
