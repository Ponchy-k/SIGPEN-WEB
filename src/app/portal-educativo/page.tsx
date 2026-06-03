import { ArrowRight, Flame, BookOpen, Hammer, Globe, Award, BookCheck, Lightbulb, Brain } from "lucide-react"

const courses = [
  {
    title: "Computación Básica",
    progress: 65,
    icon: BookOpen,
    color: "from-blue-600 to-blue-800",
  },
  {
    title: "Carpintería",
    progress: 30,
    icon: Hammer,
    color: "from-amber-600 to-amber-800",
  },
  {
    title: "Inglés Básico",
    progress: 95,
    icon: Globe,
    color: "from-emerald-600 to-emerald-800",
  },
]

const badges = [
  { label: "Primera semana", icon: Award },
  { label: "Lector frecuente", icon: BookCheck },
  { label: "Emprendedor", icon: Lightbulb },
  { label: "Genio Matemático", icon: Brain },
]

export default function PortalEducativoPage() {
  return (
    <div className="min-h-screen bg-[#0a0e14] p-6 text-white lg:p-10">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* HEADER — Bienvenida + Racha */}
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold">¡Hola, Juan!</h1>
            <p className="mt-1 text-sm text-zinc-500">
              Sigue con tu formación — cada día cuenta.
            </p>
          </div>

          {/* Circular streak indicator */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-zinc-500">Racha imparable</span>
            <div className="relative flex size-20 items-center justify-center">
              <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18" cy="18" r="15.5"
                  fill="none"
                  stroke="rgb(39 39 42)"
                  strokeWidth="3"
                />
                <circle
                  cx="18" cy="18" r="15.5"
                  fill="none"
                  stroke="url(#streakGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${(34 / 365) * 100} 100`}
                />
                <defs>
                  <linearGradient id="streakGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#ef4444" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute flex items-center gap-1 text-lg font-bold text-amber-400">
                <Flame className="size-5" />
                34
              </span>
            </div>
          </div>
        </div>

        {/* TUS CURSOS */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-zinc-300">Tus Cursos</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const Icon = course.icon
              return (
                <div
                  key={course.title}
                  className="group relative overflow-hidden rounded-xl border border-white/5 bg-[#0d121a] transition hover:border-white/10"
                >
                  {/* Thumbnail strip */}
                  <div
                    className={`h-20 bg-gradient-to-br ${course.color} flex items-center justify-center`}
                  >
                    <Icon className="size-10 text-white/40" />
                  </div>

                  <div className="space-y-3 p-4">
                    <h3 className="text-sm font-semibold">{course.title}</h3>

                    {/* Progress bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-zinc-500">
                        <span>Progreso</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Continue button */}
                    <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 px-4 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90">
                      Continuar
                      <ArrowRight className="size-4" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* LOGROS RECIENTES */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-zinc-300">Logros Recientes</h2>
          <div className="flex flex-wrap gap-4">
            {badges.map((badge) => {
              const Icon = badge.icon
              return (
                <div
                  key={badge.label}
                  className="flex items-center gap-3 rounded-lg border border-white/5 bg-[#0d121a] px-5 py-3"
                >
                  <div className="flex size-10 items-center justify-center rounded-full bg-amber-500/10">
                    <Icon className="size-5 text-amber-400" />
                  </div>
                  <span className="text-sm font-medium text-zinc-300">{badge.label}</span>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
