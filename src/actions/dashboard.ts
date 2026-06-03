"use server"

import { createServerSupabase } from "@/lib/supabase-server"
import type { Database } from "@/types/database.types"

type EventoRow = Database["public"]["Tables"]["eventos"]["Row"]

export async function getInternosRegistrados() {
  const supabase = await createServerSupabase()
  const { count, error } = await supabase
    .from("internos")
    .select("*", { count: "exact", head: true })

  if (error) throw new Error(`Error al contar internos: ${error.message}`)
  return count ?? 0
}

export async function getVisitasHoy() {
  const supabase = await createServerSupabase()
  const { count, error } = await supabase
    .from("visitas")
    .select("*", { count: "exact", head: true })
    .eq("fecha_visita", new Date().toISOString().split("T")[0])

  if (error) throw new Error(`Error al contar visitas: ${error.message}`)
  return count ?? 0
}

export async function getAlertasActivas() {
  const supabase = await createServerSupabase()
  const { count, error } = await supabase
    .from("alertas")
    .select("*", { count: "exact", head: true })
    .eq("resuelta", false)

  if (error) throw new Error(`Error al contar alertas: ${error.message}`)
  return count ?? 0
}

export async function getOcupacionCampus() {
  const supabase = await createServerSupabase()

  const { data: pabellones, error: errPab } = await supabase
    .from("pabellones")
    .select("capacidad")

  if (errPab) throw new Error(`Error al consultar pabellones: ${errPab.message}`)

  const capacidadTotal = (pabellones ?? []).reduce(
    (sum: number, p: { capacidad: number }) => sum + p.capacidad,
    0
  )

  const { count: ocupacionActual, error: errInt } = await supabase
    .from("internos")
    .select("*", { count: "exact", head: true })

  if (errInt) throw new Error(`Error al contar internos: ${errInt.message}`)

  const sobrecarga =
    capacidadTotal > 0
      ? Math.round(((ocupacionActual ?? 0) / capacidadTotal) * 10000) / 100
      : 0

  return { capacidadTotal, ocupacionActual: ocupacionActual ?? 0, sobrecarga }
}

export async function getEstudiantesPorFacultad() {
  const supabase = await createServerSupabase()

  const { data, error } = await supabase.from("facultades").select(`
      id,
      nombre,
      color,
      cursos (
        id,
        nombre,
        inscripciones_cursos ( count )
      )
    `)

  if (error) throw new Error(`Error al consultar facultades: ${error.message}`)

  return ((data ?? []) as {
    id: string
    nombre: string
    color: string
    cursos: {
      id: string
      nombre: string
      inscripciones_cursos: { count: number }[]
    }[]
  }[]).map((facultad) => {
    const totalInscritos =
      facultad.cursos?.reduce((sum, curso) => {
        return sum + (curso.inscripciones_cursos?.[0]?.count ?? 0)
      }, 0) ?? 0

    return {
      id: facultad.id,
      nombre: facultad.nombre,
      color: facultad.color,
      totalInscritos,
    }
  })
}

export async function getEventosFeed() {
  const supabase = await createServerSupabase()

  const { data, error } = await supabase
    .from("eventos")
    .select("*")
    .order("fecha_evento", { ascending: false })
    .order("hora_evento", { ascending: false })
    .limit(10)

  if (error) throw new Error(`Error al consultar eventos: ${error.message}`)
  return (data ?? []) as EventoRow[]
}

export type DashboardData = {
  internosRegistrados: number
  visitasHoy: number
  alertasActivas: number
  ocupacion: {
    capacidadTotal: number
    ocupacionActual: number
    sobrecarga: number
  }
  estudiantesPorFacultad: {
    id: string
    nombre: string
    color: string
    totalInscritos: number
  }[]
  eventos: EventoRow[]
}
