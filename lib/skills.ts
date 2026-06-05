/**
 * 功法配置
 *
 * 定义游戏中所有可用的功法及其属性加成。
 */

/**
 * 功法加成函数类型
 * @param base - 本次修炼的基础提升点
 * @returns 加成后的提升点
 */
export type SkillBonusFn = (base: number) => number;

/**
 * 功法数据结构
 */
export interface Skill {
  /** 功法名称 */
  name: string;
  /** 功法介绍 */
  description: string;
  /** 修为加成函数 */
  xiweiBonus: SkillBonusFn;
  /** 根骨加成函数 */
  genguBonus: SkillBonusFn;
}

/**
 * 游戏中的功法列表
 */
export const SKILLS: Skill[] = [
  {
    name: "紫霞功",
    description: "紫气东来，修为+10%，根骨+5%",
    xiweiBonus: (base) => base * 1.1,
    genguBonus: (base) => base * 1.05,
  },
  {
    name: "龙吟诀",
    description: "龙吟九天，修为+5%，根骨+10%",
    xiweiBonus: (base) => base * 1.05,
    genguBonus: (base) => base * 1.1,
  },
  {
    name: "云隐经",
    description: "云游四海，修为+20%，根骨+0%",
    xiweiBonus: (base) => base * 1.2,
    genguBonus: (base) => base,
  },
  {
    name: "天魔诀",
    description: "以命换力，修为+30%，根骨-20%（比例）",
    xiweiBonus: (base) => base * 1.3,
    genguBonus: (base) => base * 0.8,
  },
  {
    name: "玄元经",
    description: "稳扎稳打，修为+15（固定），根骨+0.2（固定）",
    xiweiBonus: (base) => base + 15,
    genguBonus: (base) => base + 0.2,
  },
  {
    name: "万化诀",
    description: "变化无穷，修为+1.5（固定），根骨+0.1（固定）",
    xiweiBonus: (base) => base + 1.5,
    genguBonus: (base) => base + 0.1,
  },
  {
    name: "淬体术",
    description: "以力证道，修为+0，根骨+0.5（固定）",
    xiweiBonus: (base) => base,
    genguBonus: (base) => base + 0.5,
  },
  {
    name: "夺灵大法",
    description: "夺天地灵韵，修为+15%，根骨-0.3（固定）",
    xiweiBonus: (base) => base * 1.15,
    genguBonus: (base) => Math.max(0, base - 0.3),
  },
];

/**
 * 根据功法名称获取功法数据
 */
export function getSkillByName(name: string): Skill | undefined {
  return SKILLS.find((s) => s.name === name);
}
