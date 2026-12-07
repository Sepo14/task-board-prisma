"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { ensureSession } from "@/actions/ensure_session"

export default function InitCookie() {
    const router = useRouter()

    useEffect(() => {
        ensureSession().then((res) => {
        })
    }, [router])

    return null
}