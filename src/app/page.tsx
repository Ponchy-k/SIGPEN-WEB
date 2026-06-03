import Link from "next/link"
import { LayoutDashboard, BookOpen, ShieldAlert, LogIn } from "lucide-react"

const routes = [
  { href: "/login", label: "Iniciar Sesión", icon: LogIn, description: "Acceso al sistema" },
  { href: "/admin/dashboard", label: "Admin Dashboard", icon: LayoutDashboard, description: "Panel de administración" },
  { href: "/portal-educativo", label: "Portal Educativo", icon: BookOpen, description: "Recursos y formación" },
  { href: "/control-guardia", label: "Control de Guardia", icon: ShieldAlert, description: "Gestión de turnos y seguridad" },
]

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">SIGPEN-Cbba</h1>
        <p className="mt-2 text-muted-foreground">Sistema de Gestión Penitenciaria - Cochabamba</p>
      </div>
      <nav className="grid gap-4 sm:grid-cols-2">
        {routes.map((route) => {
          const Icon = route.icon
          return (
            <Link
              key={route.href}
              href={route.href}
              className="inline-flex h-auto flex-col items-center gap-2 rounded-lg border border-border bg-background p-6 text-center text-sm font-medium shadow-xs transition-colors hover:bg-muted hover:text-foreground"
            >
              <Icon className="size-6" />
              <span className="font-semibold">{route.label}</span>
              <span className="text-xs text-muted-foreground">{route.description}</span>
            </Link>
          )
        })}
      </nav>
    </main>
  )
}
