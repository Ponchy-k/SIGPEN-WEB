"use client"

import { useState, useActionState } from "react"
import { Shield, Lock, GraduationCap, AlertCircle } from "lucide-react"
import { login, type LoginState } from "@/actions/auth"

const roles = ["Administrador", "Guardia", "Interno", "Familiar"] as const

const badgelets = [
  { icon: Lock, label: "GNU GPL", sub: "Licencia Libre" },
  { icon: Shield, label: "TLS", sub: "Cifrado Conexión Segura" },
  { icon: GraduationCap, label: "UNIFRANZ 2026", sub: "Cochabamba, BO" },
]

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<string>("Administrador")
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    login,
    {}
  )

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* LEFT PANEL */}
      <aside className="relative flex w-full flex-col justify-between bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-10 text-white md:w-1/2">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            SIGPEN-Cbba:
            <br />
            <span className="text-cyan-400">Sistema Penitenciario Inteligente</span>
            <br />
            — Cochabamba
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-blue-200/80">
            Plataforma centralizada para la gestión penitenciaria. Administración,
            control de guardia, portal educativo y seguimiento de internos en un
            solo entorno seguro.
          </p>
        </div>

        {/* BADGELETS */}
        <div className="flex flex-wrap gap-3">
          {badgelets.map((b) => {
            const Icon = b.icon
            return (
              <div
                key={b.label}
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur-sm"
              >
                <Icon className="size-5 shrink-0 text-cyan-400" />
                <div className="text-xs leading-tight">
                  <p className="font-semibold text-white">{b.label}</p>
                  <p className="text-blue-300/70">{b.sub}</p>
                </div>
              </div>
            )
          })}
        </div>
      </aside>

      {/* RIGHT PANEL */}
      <main className="flex w-full items-center justify-center bg-[#0b0d12] p-6 md:w-1/2">
        <form
          action={formAction}
          className="flex w-full max-w-sm flex-col gap-6"
        >
          {/* HEADER */}
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-white">Bienvenido de nuevo</h2>
            <p className="text-sm text-zinc-400">
              Selecciona tu rol e ingresa tus credenciales
            </p>
          </div>

          {/* ROLE TABS */}
          <div className="flex overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/50">
            {roles.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setSelectedRole(role)}
                className={`flex-1 px-3 py-2 text-center text-xs font-medium transition-colors ${
                  selectedRole === role
                    ? "bg-cyan-500/20 text-cyan-400 shadow-[inset_0_-2px_0_0_#06b6d4]"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Hidden role input */}
          <input type="hidden" name="rol" value={selectedRole} />

          {/* EMAIL */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400">
              Correo Electrónico
            </label>
            <input
              type="email"
              name="email"
              placeholder="usuario@correo.com"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20"
            />
          </div>

          {/* PIN */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400">
              PIN de Seguridad
            </label>
            <input
              type="password"
              name="pin"
              placeholder="••••••••"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20"
            />
          </div>

          {/* ERROR */}
          {state?.error && (
            <div className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
              <AlertCircle className="size-4 shrink-0" />
              <span>{state.error}</span>
            </div>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={pending}
            className="flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cyan-400 active:bg-cyan-600 disabled:opacity-50"
          >
            {pending ? "Ingresando..." : "Ingresar al Sistema"}
            <span className="text-lg leading-none">→</span>
          </button>
        </form>
      </main>
    </div>
  )
}
