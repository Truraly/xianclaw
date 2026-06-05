/**
 * GET /api/rank
 *
 * 返回修为排名前 20 的用户排行榜。
 * 包含：修为、境界、名称、状态、丹药加成、功法。
 *
 * 对修炼中的角色做虚拟 tick（不落库），确保排行榜修为实时准确。
 * idle/exploring 角色直接使用存储数据，没人修炼时零额外计算。
 */

import { getAllRoles } from "@/lib/store";
import { updateRole } from "@/lib/game";
import type { Role } from "@/types/role";

// 简单内存缓存防抖：相同结果 5 秒内不重复计算
let cache: { data: unknown; timestamp: number } | null = null;
const DEBOUNCE_MS = 5000;

export async function GET() {
  const now = Date.now();

  if (cache && now - cache.timestamp < DEBOUNCE_MS) {
    return Response.json(cache.data);
  }

  const roles = await getAllRoles();

  // 只对修炼中的角色做虚拟 tick，其余直接使用存储数据
  const projected = roles.map((role) => {
    if (role.state !== "cultivating") return role;
    const clone: Role = structuredClone(role);
    updateRole(clone);
    return clone;
  });

  // 按实时修为重新排序，取前 20
  projected.sort((a, b) => b.stats.xiwei - a.stats.xiwei);
  const top20 = projected.slice(0, 20);

  const leaderboard = top20.map((role) => ({
    name: role.name,
    level: role.level,
    xiwei: role.stats.xiwei,
    state: role.state,
    equippedSkill: role.equippedSkill ?? null,
    hasPillBuff: role.pillBuffs.some((t) => now - t < 8 * 60 * 60 * 1000),
  }));

  cache = { data: leaderboard, timestamp: now };
  return Response.json(leaderboard);
}
