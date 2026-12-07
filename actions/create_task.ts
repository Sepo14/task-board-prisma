"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { getSessionUserId } from "@/lib/session";
import { taskSchema, toFieldErrors, type ActionState } from "@/lib/validation";

export async function createTask(_prev: ActionState, formData: FormData): Promise<ActionState> {
    const userId = await getSessionUserId()
    if (!userId) return { error: "No session" }

    const parsed = taskSchema.safeParse(Object.fromEntries(formData))
    if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) }

    await prisma.task.create({ data: { ...parsed.data, authorId: userId } })
    revalidatePath('/')

    return { success: true }
}
