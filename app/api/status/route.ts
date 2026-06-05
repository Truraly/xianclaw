/**
 * GET /api/status?id=xxx
 *
 * 查询角色状态。
 * 返回角色当前状态及从上次查询至今产生的游戏日志。
 * 同时会进行 tick 结算，计算属性变化。
 */

import { getRole, saveRole } from "@/lib/store";
import { updateRole } from "@/lib/game";
import { getRealmInfo } from "@/lib/realms";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return Response.json({ error: "missing id" });
  }

  const role = await getRole(id);

  if (!role) {
    return Response.json({ error: "role not found" });
  }

  // 结算从上次更新到现在的游戏进度
  const logs = updateRole(role);

  // 保存结算后的状态
  saveRole(role);

  const realmInfo = getRealmInfo(role.stats.xiwei, role.level);

  return Response.json({
    role,
    logs, // 返回本次结算产生的日志
    realmInfo,
  });
}
