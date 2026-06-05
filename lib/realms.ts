/**
 * 境界配置
 *
 * 定义游戏中所有境界及其突破阈值。
 * 使用数据驱动模式，便于扩展新境界。
 *
 * 境界设定（共 8 层）：
 * 练气 → 筑基 → 金丹 → 元婴 → 化神 → 大乘 → 渡劫 → 仙人
 *
 * 阈值采用指数增长设计，每级约 2.5x~4x 增幅，确保后期成长艰难。
 */

/**
 * 境界数据结构
 */
export interface Realm {
  /** 境界名称 */
  name: string;
  /** 进入该境界所需的最低修为值 */
  xiweiThreshold: number;
  /** 境界描述 */
  description: string;
}

/**
 * 游戏境界列表
 *
 * 阈值采用指数增长设计（每级约 2.5x-4x）：
 * 练气(0) → 筑基(1000) → 金丹(5000) → 元婴(20000)
 * → 化神(80000) → 大乘(300000) → 渡劫(1000000) → 仙人(5000000)
 */
export const REALMS: Realm[] = [
  {
    name: "练气",
    xiweiThreshold: 0,
    description: "吸纳天地灵气，淬炼肉身",
  },
  {
    name: "筑基",
    xiweiThreshold: 1000,
    description: "筑就道基，寿元渐增",
  },
  {
    name: "金丹",
    xiweiThreshold: 5000,
    description: "金丹凝成，神通自生",
  },
  {
    name: "元婴",
    xiweiThreshold: 20000,
    description: "元婴出窍，神游万里",
  },
  {
    name: "化神",
    xiweiThreshold: 80000,
    description: "神魂化虚，天人感应",
  },
  {
    name: "大乘",
    xiweiThreshold: 300000,
    description: "大乘境界，渡劫可期",
  },
  {
    name: "渡劫",
    xiweiThreshold: 1000000,
    description: "九天神雷，涅槃重生",
  },
  {
    name: "仙人",
    xiweiThreshold: 5000000,
    description: "超脱轮回，长生不死",
  },
];

/**
 * 根据名称获取境界
 */
export function getRealmByName(name: string): Realm | undefined {
  return REALMS.find((r) => r.name === name);
}

/**
 * 获取当前境界的下一境界
 * @param currentName 当前境界名称
 * @returns 下一境界，若已到最高境界则返回 undefined
 */
export function getNextRealm(currentName: string): Realm | undefined {
  const idx = REALMS.findIndex((r) => r.name === currentName);
  if (idx === -1 || idx >= REALMS.length - 1) return undefined;
  return REALMS[idx + 1];
}

/**
 * 检查修为是否已达到突破条件
 * @param xiwei 当前修为
 * @param currentRealmName 当前境界名称
 * @returns 可突破的下一境界，若未达标或已达最高则返回 undefined
 */
export function getAdvancementTarget(
  xiwei: number,
  currentRealmName: string,
): Realm | undefined {
  const idx = REALMS.findIndex((r) => r.name === currentRealmName);
  if (idx === -1) return undefined;
  if (idx >= REALMS.length - 1) return undefined;
  const nextRealm = REALMS[idx + 1];
  if (xiwei >= nextRealm.xiweiThreshold) {
    return nextRealm;
  }
  return undefined;
}

/**
 * 境界信息（供 API 返回给前端/CLI）
 */
export interface RealmInfo {
  currentRealm: Realm;
  nextRealm: Realm | null;
  currentXiwei: number;
  progressToNext: number; // 0-100 的百分比，已达最高返回 -1
  xiweiToNext: number; // 距离下一境界还需多少修为，已达最高返回 0
}

/**
 * 计算角色的境界进度信息
 * @param xiwei 当前修为
 * @param currentRealmName 当前境界名称
 * @returns 境界进度信息
 */
export function getRealmInfo(
  xiwei: number,
  currentRealmName: string,
): RealmInfo {
  const currentRealm = getRealmByName(currentRealmName) ?? REALMS[0];
  const nextRealm = getNextRealm(currentRealmName);

  if (!nextRealm) {
    return {
      currentRealm,
      nextRealm: null,
      currentXiwei: xiwei,
      progressToNext: -1,
      xiweiToNext: 0,
    };
  }

  const currentThreshold = currentRealm.xiweiThreshold;
  const nextThreshold = nextRealm.xiweiThreshold;
  const xiweiInCurrentRealm = xiwei - currentThreshold;
  const thresholdSpan = nextThreshold - currentThreshold;
  const progressToNext = (xiweiInCurrentRealm / thresholdSpan) * 100;

  return {
    currentRealm,
    nextRealm,
    currentXiwei: xiwei,
    progressToNext: Math.min(100, Math.max(0, progressToNext)),
    xiweiToNext: Math.max(0, nextThreshold - xiwei),
  };
}
