"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { getSessionUserId } from "@/lib/session"
import { taskIdSchema } from "@/lib/validation"

export async function deleteTask(idTask: number) {
    const userId = await getSessionUserId()
    const parsed = taskIdSchema.safeParse(idTask)
    if (!userId || !parsed.success) return

    await prisma.task.deleteMany({ where: { idTask: parsed.data, authorId: userId } })
    revalidatePath('/')
}
