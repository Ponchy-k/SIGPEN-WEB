"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  Users,
  Eye,
  Bell,
  Calendar,
  Scale,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import type { DashboardData } from "@/actions/dashboard"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Users, label: "Internos" },
  { icon: Eye, label: "Visitas" },
  { icon: Bell, label: "Alertas" },
  { icon: Calendar, label: "Actividades" },
  { icon: Scale, label: "Causas Judiciales" },
]

const priorityStyles: Record<string, string> = {
  "ALTA SEVERIDAD": "border-l-red-500 bg-red-500/10",
  "CRÍTICO": "border-l-red-600 bg-red-600/10",
  MEDIA: "border-l-orange-500 bg-orange-500/10",
  INFO: "border-l-blue-500 bg-blue-500/10",
}

const priorityDots: Record<string, string> = {
  "ALTA SEVERIDAD": "bg-red-500",
  "CRÍTICO": "bg-red-600",
  MEDIA: "bg-orange-500",
  INFO: "bg-blue-500",
}

const priorityLabels: Record<string, string> = {
  "ALTA SEVERIDAD": "Alta Seguridad",
  "CRÍTICO": "Crítico",
  MEDIA: "Media",
  INFO: "Info",
}

export function DashboardClient({
  internosRegistrados,
  visitasHoy,
  alertasActivas,
  ocupacion,
  estudiantesPorFacultad,
  eventos,
}: DashboardData) {
  const [collapsed, setCollapsed] = useState(false)

  const metricCards = [
    { label: "Internos Registrados", value: internosRegistrados.toLocaleString(), color: "text-cyan-400" },
    { label: "Visitas Hoy", value: visitasHoy.toLocaleString(), color: "text-blue-400" },
    { label: "Alertas Activas", value: alertasActivas.toLocaleString(), color: "text-red-400" },
    {
      label: "Capacidad Total",
      value: `${ocupacion.sobrecarga}%`,
      color: ocupacion.sobrecarga > 100 ? "text-orange-400" : "text-green-400",
      sub:
        ocupacion.sobrecarga > 100
          ? `Hacinamiento Crítico (${ocupacion.ocupacionActual}/${ocupacion.capacidadTotal})`
          : `Ocupación normal (${ocupacion.ocupacionActual}/${ocupacion.capacidadTotal})`,
    },
  ]

  const maxInscritos = Math.max(...estudiantesPorFacultad.map((f) => f.totalInscritos), 1)

  return (
    <div className="flex min-h-screen bg-[#0a0e14] text-white">
      {/* SIDEBAR */}
      <aside
        className={`flex flex-col border-r border-white/5 bg-[#0d121a] transition-all duration-200 ${
          collapsed ? "w-16" : "w-60"
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-white/5 px-4">
          {!collapsed && (
            <span className="text-sm font-bold tracking-tight text-cyan-400">SIGPEN</span>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-md p-1 text-zinc-500 hover:bg-white/5 hover:text-white"
          >
            {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-2 py-4">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.label}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  item.active
                    ? "bg-cyan-500/10 text-cyan-400"
                    : "text-zinc-500 hover:bg-white/5 hover:text-zinc-300"
                }`}
              >
                <Icon className="size-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </button>
            )
          })}
        </nav>
      </aside>

      {/* MAIN */}
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-white/5 px-6">
          <h2 className="text-lg font-semibold">Dashboard</h2>
          <div className="flex items-center gap-3 text-sm text-zinc-500">
            <Bell className="size-4" />
            <span>Admin</span>
            <div className="size-7 rounded-full bg-cyan-500/20" />
          </div>
        </header>

        <div className="flex flex-1 gap-5 overflow-auto p-6">
          {/* LEFT & CENTER */}
          <div className="flex flex-1 flex-col gap-5">
            {/* METRICS */}
            <div className="grid grid-cols-4 gap-4">
              {metricCards.map((card) => (
                <div key={card.label} className="rounded-xl border border-white/5 bg-[#0d121a] p-4">
                  <p className="text-xs text-zinc-500">{card.label}</p>
                  <p className={`mt-1 text-2xl font-bold ${card.color}`}>{card.value}</p>
                  {card.sub && <p className="mt-0.5 text-xs text-red-400">{card.sub}</p>}
                </div>
              ))}
            </div>

            {/* CHARTS */}
            <div className="grid grid-cols-5 gap-5">
              {/* DONUT */}
              <div className="col-span-3 rounded-xl border border-white/5 bg-[#0d121a] p-5">
                <h3 className="mb-4 text-sm font-semibold text-zinc-300">Ocupación de Campus</h3>
                <div className="flex items-center gap-8">
                  <div className="relative size-36 shrink-0">
                    <div
                      className="size-full rounded-full"
                      style={{
                        background: `conic-gradient(
                          #ef4444 0% ${Math.min(ocupacion.sobrecarga, 100)}%,
                          #1e293b ${Math.min(ocupacion.sobrecarga, 100)}% 100%
                        )`,
                      }}
                    />
                    <div className="absolute inset-3 flex flex-col items-center justify-center rounded-full bg-[#0d121a]">
                      <span className="text-2xl font-bold text-red-400">
                        {ocupacion.sobrecarga}%
                      </span>
                      <span className="text-[10px] text-zinc-500">Sobrecarga</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="size-2.5 rounded-full bg-red-500" />
                      <span className="text-zinc-400">
                        {ocupacion.ocupacionActual} internos
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="size-2.5 rounded-full bg-slate-700" />
                      <span className="text-zinc-400">
                        Cap. {ocupacion.capacidadTotal} plazas
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* BARRAS POR FACULTAD */}
              <div className="col-span-2 rounded-xl border border-white/5 bg-[#0d121a] p-5">
                <h3 className="mb-4 text-sm font-semibold text-zinc-300">
                  Inscritos por Facultad
                </h3>
                <div className="space-y-4">
                  {estudiantesPorFacultad.map((f) => {
                    const pct = Math.round((f.totalInscritos / maxInscritos) * 100)
                    return (
                      <div key={f.id}>
                        <div className="mb-1 flex justify-between text-xs">
                          <span className="text-zinc-400">{f.nombre}</span>
                          <span className="text-zinc-500">{f.totalInscritos}</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/5">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{ width: `${pct}%`, backgroundColor: f.color }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* FEED LATERAL */}
          <aside className="w-80 shrink-0 space-y-4">
            <h3 className="text-sm font-semibold text-zinc-300">Eventos del Campus</h3>
            <div className="space-y-2">
              {eventos.length === 0 && (
                <p className="text-xs text-zinc-600">No hay eventos recientes.</p>
              )}
              {eventos.map((ev) => (
                <div
                  key={ev.id}
                  className={`rounded-lg border-l-4 p-3 ${priorityStyles[ev.severidad] ?? "border-l-zinc-600 bg-white/5"}`}
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`size-2 rounded-full ${priorityDots[ev.severidad] ?? "bg-zinc-500"}`}
                    />
                    <p className="text-sm font-medium text-white">{ev.titulo}</p>
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">
                    {priorityLabels[ev.severidad] ?? ev.severidad}
                    {ev.ubicacion ? ` · ${ev.ubicacion}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
