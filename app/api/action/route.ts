/**
 * POST /api/action
 *
 * 执行游戏动作。
 * 支持 start_cultivate（开始修炼）、stop（停止）、explore（探索）。
 * 执行前会先结算当前状态（tick 处理）。
 */

import { getRole, saveRoleImmediate } from "@/lib/store";
import { updateRole } from "@/lib/game";
import { getSkillByName } from "@/lib/skills";

export async function POST(req: Request) {
  const { id, action, skillName } = await req.json();

  const role = await getRole(id);

  if (!role) {
    return Response.json({ error: "role not found" });
  }

  // 先结算当前状态的收益（根据经过的时间计算）
  updateRole(role);

  switch (action) {
    case "start_cultivate":
      // 开始修炼：要求当前状态为空闲
      if (role.state !== "idle") {
        return Response.json({ error: "busy" });
      }

      // 验证功法名称（可选）
      if (skillName) {
        const skill = getSkillByName(skillName);
        if (!skill) {
          return Response.json({ error: "unknown skill" });
        }
        role.equippedSkill = skill.name;
      } else {
        role.equippedSkill = undefined;
      }

      role.state = "cultivating";
      role.currentAction = {
        type: "cultivating",
      };
      break;

    case "stop":
      // 立即停止当前动作
      role.state = "idle";
      role.currentAction = undefined;
      break;

    case "explore":
      // 开始探索：要求当前状态为空闲
      if (role.state !== "idle") {
        return Response.json({ error: "busy" });
      }

      // 探索时长：5~60 分钟随机
      const duration = (Math.floor(Math.random() * 55) + 5) * 60 * 1000;

      role.state = "exploring";
      role.currentAction = {
        type: "exploring",
        startTime: Date.now(),
        endTime: Date.now() + duration,
      };
      break;

    default:
      return Response.json({ error: "unknown action" });
  }

  // 保存更新后的角色状态（立即保存，确保后续 status 能读到最新数据）
  await saveRoleImmediate(role);

  return Response.json({ ok: true, role });
}
