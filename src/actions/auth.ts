"use server"

import bcrypt from "bcryptjs"
import { createServerSupabase } from "@/lib/supabase-server"
import { createSession, destroySession } from "@/lib/auth"
import type { Database } from "@/types/database.types"
import { redirect } from "next/navigation"

export type LoginState = {
  error?: string
}

export async function login(
  prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = formData.get("email") as string
  const pin = formData.get("pin") as string
  const rol = formData.get("rol") as string

  if (!email || !pin || !rol) {
    return { error: "Todos los campos son obligatorios" }
  }

  const supabase = await createServerSupabase()

  const { data: user, error } = await supabase
    .from("usuarios")
    .select("id, nombre, email, pin_hash, rol, activo")
    .eq("email", email)
    .eq("rol", rol as Database["public"]["Enums"]["rol_usuario"])
    .eq("activo", true)
    .single()

  if (error || !user) {
    return { error: "Credenciales inválidas" }
  }

  if (!user.activo) {
    return { error: "Cuenta desactivada" }
  }

  const pinValido = bcrypt.compareSync(pin, user.pin_hash)
  if (!pinValido) {
    return { error: "Credenciales inválidas" }
  }

  await createSession({
    userId: user.id,
    email: user.email,
    nombre: user.nombre,
    rol: user.rol as "Administrador" | "Guardia" | "Interno" | "Familiar",
  })

  const redirectMap: Record<string, string> = {
    Administrador: "/admin/dashboard",
    Guardia: "/control-guardia",
    Interno: "/portal-educativo",
    Familiar: "/",
  }

  redirect(redirectMap[user.rol] ?? "/")
}

export async function logout() {
  await destroySession()
  redirect("/login")
}
