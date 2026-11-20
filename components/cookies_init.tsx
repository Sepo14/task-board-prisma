"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { CreateCookie } from "@/actions/cookies"

export default function InitCookie() {
    const router = useRouter()

    useEffect(() => {
        CreateCookie().then((res) => {
            if (res.created) router.refresh()
        })
    }, [router])

    return null
}