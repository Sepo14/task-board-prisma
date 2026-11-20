import prisma from "@/lib/prisma";

export async function GetTasks(user?: string) {
    if (!user) return []
    return prisma.task.findMany({ where: { authorId: user } })
}