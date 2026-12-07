import prisma from "@/lib/prisma";

export async function getTasks(user?: string) {
    if (!user) return []
    return prisma.task.findMany({ where: { authorId: user } })
}