"use server";

import prisma from "@/lib/prisma";
import { getSessionUserId, setSession } from "@/lib/session";

export async function ensureSession() {
  if (await getSessionUserId()) return { created: false };

  const user = await prisma.user.create({ data: {} });
  await setSession(user.idUser);

  return { created: true };
}
