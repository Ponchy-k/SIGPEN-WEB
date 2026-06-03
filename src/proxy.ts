import { NextResponse, type NextRequest } from "next/server"
import { jwtVerify } from "jose"

const SECRET = new TextEncoder().encode(
  process.env.SESSION_SECRET ?? "sigpen-dev-secret-change-in-production-32chars"
)

const COOKIE_NAME = "session"

const publicPaths = ["/login", "/"]

const roleRoutes: Record<string, string[]> = {
  Administrador: ["/admin"],
  Guardia: ["/control-guardia"],
  Interno: ["/portal-educativo"],
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (publicPaths.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return NextResponse.next()
  }

  const token = request.cookies.get(COOKIE_NAME)?.value

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  try {
    const { payload } = await jwtVerify(
      token,
      SECRET,
      { algorithms: ["HS256"] }
    )
    const rol = payload.rol as string

    const allowedPrefix = roleRoutes[rol]
    if (!allowedPrefix?.some((prefix) => pathname.startsWith(prefix))) {
      return NextResponse.redirect(new URL("/login", request.url))
    }

    return NextResponse.next()
  } catch {
    return NextResponse.redirect(new URL("/login", request.url))
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
