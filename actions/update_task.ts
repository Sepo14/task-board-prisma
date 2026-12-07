"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { getSessionUserId } from "@/lib/session"
import { updateTaskSchema, toFieldErrors, type ActionState } from "@/lib/validation"

export async function updateTask(_prev: ActionState, formData: FormData): Promise<ActionState> {
    const userId = await getSessionUserId()
    if (!userId) return { error: "No session" }

    const parsed = updateTaskSchema.safeParse(Object.fromEntries(formData))
    if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) }

    const { idTask, ...data } = parsed.data
    const { count } = await prisma.task.updateMany({
        where: { idTask, authorId: userId },
        data,
    })
    if (count === 0) return { error: "Task not found" }

    revalidatePath('/')
    return { success: true }
}
