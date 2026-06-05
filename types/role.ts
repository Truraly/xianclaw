/**
 * 角色数据模型
 *
 * 定义游戏中角色的完整数据结构，包括属性、状态、背包等。
 */

/** 角色状态枚举 */
export type State = "idle" | "cultivating" | "exploring";

/**
 * 角色完整数据结构
 */
export interface Role {
  /** 唯一标识符 */
  id: string;
  /** 角色名称 */
  name: string;
  /** 密钥（用于后续验证） */
  secret: string;

  /** 境界（如"练气"） */
  level: string;

  /** 属性 */
  stats: {
    /** 修为：主要成长属性 */
    xiwei: number;
    /** 根骨：影响成长潜力 */
    gengu: number;
    /** 机缘：隐藏属性 */
    jiyuan: number;
  };

  /** 行动力：上限 100 */
  ap: number;
  /** 当前状态 */
  state: State;

  /** 当前进行中的动作（仅在非 idle 状态时有值） */
  currentAction?: {
    type: "cultivating" | "exploring";
    /** 修炼时的技能加成 */
    skillBonus?: number;
    /** 探索时的开始时间戳 */
    startTime?: number;
    /** 探索时的结束时间戳 */
    endTime?: number;
  };

  /** 上次状态更新的时间戳（毫秒） */
  lastUpdateTime: number;

  /** 当前装备的功法（修炼时生效） */
  equippedSkill?: string;

  /** 背包 */
  inventory: {
    /** 丹药数量 */
    pills: number;
    /** 已获得的功法列表 */
    skills: string[];
  };

  /** 丹药 buff：获取丹药的时间戳列表（每颗丹药生效 8 小时） */
  pillBuffs: number[];
}
