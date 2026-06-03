import { SignJWT, jwtVerify, type JWTPayload } from "jose"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

const SECRET = new TextEncoder().encode(
  process.env.SESSION_SECRET ?? "sigpen-dev-secret-change-in-production-32chars"
)

const COOKIE_NAME = "session"
const SESSION_DURATION = 60 * 60 * 24 // 24 hours

export type SessionPayload = {
  userId: string
  email: string
  nombre: string
  rol: "Administrador" | "Guardia" | "Interno" | "Familiar"
}

export async function createSession(payload: SessionPayload) {
  const expiresAt = new Date(Date.now() + SESSION_DURATION * 1000)

  const token = await new SignJWT(payload as unknown as JWTPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(expiresAt)
    .sign(SECRET)

  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
    path: "/",
  })
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token) return null

  try {
    const { payload } = await jwtVerify(token, SECRET)
    return payload as unknown as SessionPayload
  } catch {
    return null
  }
}

export async function destroySession() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
}

export async function requireAuth(): Promise<SessionPayload> {
  const session = await getSession()
  if (!session) redirect("/login")
  return session
}

export async function requireRole(allowed: SessionPayload["rol"][]) {
  const session = await requireAuth()
  if (!allowed.includes(session.rol)) redirect("/login")
  return session
}
