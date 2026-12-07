import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const NAME = "sid";
const MAX_AGE = 60 * 60 * 24 * 30;

const getSecret = () => {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is not set");
  return secret;
};

const sign = (id: string) =>
  createHmac("sha256", getSecret()).update(id).digest("base64url");

export function verify(value?: string) {
  if (!value) return null;
  const [id, sig] = value.split(".");
  if (!id || !sig) return null;
  const a = Buffer.from(sig);
  const b = Buffer.from(sign(id));
  return a.length === b.length && timingSafeEqual(a, b) ? id : null;
}

export async function getSessionUserId() {
  return verify((await cookies()).get(NAME)?.value);
}

export async function setSession(userId: string) {
  (await cookies()).set(NAME, `${userId}.${sign(userId)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}
