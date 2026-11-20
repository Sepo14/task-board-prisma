"use server"

import { cookies } from "next/headers"
import CreateUser from "./create_user_launch"

const COOKIE_MAX_AGE = 60 * 60 * 24 * 30

export async function CreateCookie() {
    const cookieStore = await cookies()
    const id = cookieStore.get("id")?.value

    if (!id) {
        const user = await CreateUser()
        cookieStore.set("id", user.idUser, { maxAge: COOKIE_MAX_AGE })
        return { created: true }
    }

    cookieStore.set("id", id, { maxAge: COOKIE_MAX_AGE })
    return { created: false }
}