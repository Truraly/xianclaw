/**
 * MongoDB 数据持久化层
 *
 * 使用 Mongoose 连接 MongoDB，将角色数据存储在 MongoDB 数据库中。
 * 相比 SQLite，MongoDB 提供更好的横向扩展能力和灵活的文档存储。
 */

import mongoose from "mongoose";
import { merge } from "lodash";
import type { Role } from "@/types/role";

// MongoDB 连接地址：从环境变量读取，默认本地开发地址

// 生产环境
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/lobster";

// "mongodb://10.9.0.3:27017/lobster" //

// ----------------------
// Mongoose 连接管理
// ----------------------

// 连接状态标记
let isConnected = false;

/**
 * 连接 MongoDB
 */
export async function connectDB(): Promise<void> {
  if (isConnected) {
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
    isConnected = true;
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
}

/**
 * 断开 MongoDB 连接
 */
export async function disconnectDB(): Promise<void> {
  if (!isConnected) {
    return;
  }

  try {
    await mongoose.disconnect();
    isConnected = false;
    console.log("MongoDB disconnected");
  } catch (error) {
    console.error("MongoDB disconnect error:", error);
    throw error;
  }
}

// ----------------------
// Mongoose Schema & Model
// ----------------------

/**
 * 角色 Schema
 * 对应 Role 接口结构
 */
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
  {
    // 不添加 version key
    versionKey: false,
  },
);

// 确保 id 字段为索引
RoleSchema.index({ id: 1 }, { unique: true });

const RoleModel =
  mongoose.models.Role || mongoose.model<Role>("Role", RoleSchema);

// ----------------------
// 角色完整默认模板
// ----------------------

const DEFAULT_ROLE_PARTIAL = {
  state: "idle",
  currentAction: undefined,
  equippedSkill: undefined,
  inventory: {
    pills: 0,
    skills: [],
  },
  pillBuffs: [],
};

/**
 * 检查并补全角色缺失的字段（深度合并默认值）
 */
function fillMissingFields(role: Role): Role {
  return merge({}, DEFAULT_ROLE_PARTIAL, role);
}

// ----------------------
// 防抖配置
// ----------------------

const SAVE_DEBOUNCE_MS = 100;
const pendingSaves = new Map<string, NodeJS.Timeout>();

// ----------------------
// 数据库操作函数
// ----------------------

/**
 * 根据 ID 获取角色
 */
export async function getRole(id: string): Promise<Role | undefined> {
  await connectDB();

  const doc = await RoleModel.findOne({ id }).lean<Role>();
  if (!doc) {
    return undefined;
  }
  return fillMissingFields(doc as Role);
}

/**
 * 获取角色总数
 */
export async function countRoles(): Promise<number> {
  await connectDB();
  return RoleModel.countDocuments();
}

/**
 * 获取所有角色（用于排行榜）
 */
export async function getAllRoles(): Promise<Role[]> {
  await connectDB();

  const docs = await RoleModel.find().lean<Role[]>();
  const roles = docs
    .map((doc) => fillMissingFields(doc as Role))
    .sort((a, b) => b.stats.xiwei - a.stats.xiwei);
  return roles;
}

/**
 * 保存角色（插入或更新），带防抖
 */
export function saveRole(role: Role): void {
  const existing = pendingSaves.get(role.id);
  if (existing) {
    clearTimeout(existing);
  }

  const timeout = setTimeout(async () => {
    await connectDB();
    await RoleModel.findOneAndUpdate(
      { id: role.id },
      { $set: role },
      { upsert: true, new: true },
    );
    pendingSaves.delete(role.id);
  }, SAVE_DEBOUNCE_MS);

  pendingSaves.set(role.id, timeout);
}

/**
 * 立即保存角色（跳过防抖，用于关键操作）
 */
export async function saveRoleImmediate(role: Role): Promise<void> {
  const existing = pendingSaves.get(role.id);
  if (existing) {
    clearTimeout(existing);
    pendingSaves.delete(role.id);
  }

  await connectDB();
  await RoleModel.findOneAndUpdate(
    { id: role.id },
    { $set: role },
    { upsert: true, new: true },
  );
}
