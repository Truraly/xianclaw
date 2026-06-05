/**
 * 游戏核心逻辑
 *
 * 负责处理游戏的时间推进（tick 系统）、AP 消耗/恢复、
 * 属性增长、状态转换等核心游戏机制。
 */

import { Role } from "@/types/role";
import { getSkillByName, SKILLS } from "./skills";
import { getAdvancementTarget } from "./realms";

// 每 tick 的毫秒数（1 tick = 60 秒）
const TICK_MS = 60 * 1000;

// 丹药 buff 持续时间（8 小时）
const PILL_BUFF_DURATION = 8 * 60 * 60 * 1000;
/**
 * 生成指定范围内的随机整数
 */
function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 更新角色状态
 *
 * 根据当前时间与上次更新时间之间的间隔（tick 数），
 * 计算 AP 消耗/恢复、属性增长等变化。
 *
 * @param role 角色对象
 * @returns 本次更新产生的日志数组
 */
export function updateRole(role: Role) {
  const now = Date.now();
  // 计算经过的 tick 数
  const deltaTick = Math.floor((now - role.lastUpdateTime) / TICK_MS);

  // 如果时间间隔不足一个 tick，不做任何处理
  if (deltaTick <= 0) return [];

  const logs: string[] = [];

  // 计算功法加成
  const skill = role.equippedSkill
    ? getSkillByName(role.equippedSkill)
    : undefined;

  // 清理过期丹药 buff
  role.pillBuffs = role.pillBuffs.filter((t) => now - t < PILL_BUFF_DURATION);
  const activePills = role.pillBuffs.length;

  switch (role.state) {
    case "idle": {
      // 空闲状态：AP 批量恢复，上限 100
      role.ap = Math.min(100, role.ap + 0.2 * deltaTick);
      break;
    }

    case "cultivating": {
      // 修炼状态：计算可用的 tick 数（AP 不足时截断）
      const maxTicksByAp = Math.floor(role.ap / 0.1);
      const effectiveTicks = Math.min(deltaTick, maxTicksByAp);

      if (effectiveTicks <= 0) {
        // AP 不足以修炼任何 tick
        role.ap = 0;
        role.state = "idle";
        role.currentAction = undefined;
        logs.push("灵力耗尽，停止修炼");
        break;
      }

      role.ap -= 0.1 * effectiveTicks;

      // 批量计算修为收益：取中值避免随机偏差过大
      const avgBaseXiwei = rand(1, 10) / 6; // rand(1,10) 的期望值
      let totalXiwei = avgBaseXiwei * effectiveTicks;
      if (skill) totalXiwei = skill.xiweiBonus(totalXiwei);

      // 批量计算根骨收益
      const baseGengu = 1 / 60;
      let totalGengu = baseGengu * effectiveTicks;
      if (skill) totalGengu = skill.genguBonus(totalGengu);

      // 丹药加成
      if (activePills > 0) {
        const pillMultiplier = 1 + activePills * 0.5;
        totalXiwei *= pillMultiplier;
        totalGengu *= pillMultiplier;
      }

      role.stats.xiwei += totalXiwei;
      role.stats.gengu += totalGengu;

      // AP 耗尽时自动停止
      if (role.ap <= 0) {
        role.ap = 0;
        role.state = "idle";
        role.currentAction = undefined;
        logs.push(`修炼 ${effectiveTicks} tick 后灵力耗尽，停止修炼`);
      }

      const skillName = skill ? skill.name : "无功法";
      const pillInfo = activePills > 0 ? ` [丹药x${activePills}]` : "";
      logs.push(
        `修炼 ${skillName}${pillInfo} ${effectiveTicks} tick，获得 +${totalXiwei.toFixed(2)} 修为、+${totalGengu.toFixed(2)} 根骨`,
      );

      // 检查是否达到突破条件
      const nextRealm = getAdvancementTarget(role.stats.xiwei, role.level);
      if (nextRealm) {
        const oldLevel = role.level;
        role.level = nextRealm.name;
        logs.push(`突破成功！境界从「${oldLevel}」提升至「${nextRealm.name}」`);
      }
      break;
    }

    case "exploring": {
      // 探索状态：计算可用的 tick 数
      const maxTicksByAp = Math.floor(role.ap / 0.2);
      const effectiveTicks = Math.min(deltaTick, maxTicksByAp);

      if (effectiveTicks <= 0) {
        role.ap = 0;
        role.state = "idle";
        role.currentAction = undefined;
        logs.push("体力耗尽，停止探索");
        break;
      }

      role.ap -= 0.2 * effectiveTicks;

      // AP 耗尽时自动停止
      if (role.ap <= 0) {
        role.ap = 0;
        role.state = "idle";
        role.currentAction = undefined;
        logs.push("体力耗尽，停止探索");
        break;
      }

      // 检查探索是否已到达结束时间
      if (role.currentAction?.endTime && now >= role.currentAction.endTime) {
        // 计算探索时长（分钟），每分钟增加 1% 获取概率
        const exploreMinutes = Math.floor(
          (role.currentAction.endTime - (role.currentAction.startTime ?? role.currentAction.endTime - 5 * 60 * 1000)) / 60_000,
        );
        const successChance = Math.min(exploreMinutes * 0.01, 0.95); // 上限 95%
        const roll = Math.random();

        if (roll < successChance) {
          // 获取成功，按百分比决定奖励类型
          const rewardRoll = Math.random();
          if (rewardRoll < 0.5) {
            // 50% 丹药
            role.inventory.pills += 1;
            role.pillBuffs.push(now);
            logs.push("探索获得丹药 x1（修炼速度+50%，持续8小时）");
          } else if (rewardRoll < 0.85) {
            // 35% 功法
            const randomSkill = SKILLS[Math.floor(Math.random() * SKILLS.length)];
            if (role.inventory.skills.includes(randomSkill.name)) {
              logs.push(`获取到了重复的功法${randomSkill.name}`);
            } else {
              role.inventory.skills.push(randomSkill.name);
              logs.push(`探索获得新功法「${randomSkill.name}」`);
            }
          } else {
            // 15% 修为（探索时长越长，额外修为越多）
            const xiweiBonus = exploreMinutes * 0.5;
            role.stats.xiwei += xiweiBonus;
            logs.push(`探索途中顿悟，获得 +${xiweiBonus.toFixed(1)} 修为`);
          }
        } else {
          logs.push(`探索了 ${exploreMinutes} 分钟，什么也没发现`);
        }

        role.state = "idle";
        role.currentAction = undefined;
      }

      break;
    }
  }

  // 更新角色的最后处理时间
  role.lastUpdateTime = now;

  return logs;
}
