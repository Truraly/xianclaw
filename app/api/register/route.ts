/**
 * POST /api/register
 *
 * 注册新角色。
 * 接收角色名称，随机生成 id、secret 和初始属性，创建角色并持久化存储。
 */

import { saveRole } from "@/lib/store";
import { Role } from "@/types/role";

export async function POST(req: Request) {
  const { name } = await req.json();

  if (!name || typeof name !== "string" || !name.trim()) {
    return Response.json({ error: "missing name" });
  }

  // 初始化新角色，随机分配属性
  const role: Role = {
    id: crypto.randomUUID(),
    name: name.trim(),
    secret: crypto.randomUUID(),

    level: "练气",  // 初始境界

    stats: {
      xiwei: Math.floor(Math.random() * 10) + 1,  // 随机初始修为 1~10
      gengu: 1,                                     // 初始根骨
      jiyuan: 5,                                    // 初始机缘
    },

    ap: 100,  // 初始行动力满

    state: "idle",  // 初始状态为空闲

    lastUpdateTime: Date.now(),

    inventory: {
      pills: 0,     // 初始无丹药
      skills: [],   // 初始无功法
    },

    pillBuffs: [],  // 初始无丹药 buff
  };

  // 持久化保存到数据库
  saveRole(role);

  return Response.json(role);
}
