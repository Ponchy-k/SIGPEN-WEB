import { Bell, Home, BookOpen, BookMarked, User, Trophy, TrendingUp, Send } from 'lucide-react';

interface EducationalPortalProps {
  onLogout: () => void;
}

export default function EducationalPortal({ onLogout }: EducationalPortalProps) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0f0f0f', color: '#fff' }}>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-3 border-b" style={{ background: '#141414', borderColor: '#2a2a2a' }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#f59e0b' }}>
            <BookOpen size={16} color="#000" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-none">Universidad UNIFRANZ</p>
            <p className="text-xs" style={{ color: '#6b6b6b', fontSize: '9px' }}>PORTAL EDUCATIVO</p>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <button className="text-sm font-bold" style={{ color: '#f59e0b', borderBottom: '2px solid #f59e0b', paddingBottom: '2px' }}>Simulaciones</button>
          <button className="text-sm" style={{ color: '#6b6b6b' }}>Progreso</button>
          <button className="text-sm" style={{ color: '#6b6b6b' }}>Cursos</button>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative">
            <Bell size={18} style={{ color: '#6b6b6b' }} />
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full" style={{ background: '#ef4444' }} />
          </button>
          <div className="flex items-center gap-2">
            <div className="text-right">
              <p className="text-white text-sm font-bold">Juan</p>
              <p className="text-xs" style={{ color: '#6b6b6b', fontSize: '9px' }}>Estudiante 48291</p>
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#2a2a2a' }}>
              <User size={16} style={{ color: '#a0a0a0' }} />
            </div>
          </div>
        </div>
      </nav>

      <div className="flex flex-1">
        {/* Main Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: '#f59e0b22' }}>
              <span style={{ color: '#f59e0b', fontSize: '14px' }}>⊙</span>
            </div>
            <h1 className="text-xl font-bold text-white">Simulaciones de Reinserción</h1>
          </div>

          {/* Simulation 1: Virtual Interview */}
          <div className="rounded-2xl overflow-hidden mb-6 border" style={{ background: '#1a1a1a', borderColor: '#2a2a2a' }}>
            <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#2a2a2a' }}>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: '#ef444422' }}>
                  <span style={{ color: '#ef4444', fontSize: '11px' }}>▶</span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Entrevista Laboral Virtual</p>
                  <p className="text-xs" style={{ color: '#6b6b6b' }}>Sesión interactiva con reclutador IA</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: '#10b98122', color: '#10b981' }}>EN VIVO</span>
            </div>

            <div className="flex gap-0">
              {/* Video Area */}
              <div className="w-72 relative" style={{ background: '#111' }}>
                <div className="aspect-video flex items-end p-3" style={{ background: 'linear-gradient(to bottom, #1a1a1a, #0a0a0a)' }}>
                  <div className="flex items-end gap-2 w-full">
                    <div className="flex-1">
                      <div className="w-20 h-20 rounded-full mx-auto mb-2 flex items-center justify-center" style={{ background: '#2a2a2a' }}>
                        <User size={36} style={{ color: '#a0a0a0' }} />
                      </div>
                      <div className="w-8 h-8 rounded-full mx-auto flex items-center justify-center" style={{ background: '#1a1a1a', border: '2px solid #2a2a2a' }}>
                        <User size={14} style={{ color: '#6b6b6b' }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2" style={{ background: '#1a1a1a' }}>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: '#10b981' }} />
                    <p className="text-xs" style={{ color: '#a0a0a0' }}>Reclutador: Sofia R.</p>
                  </div>
                </div>
              </div>

              {/* Chat/Answer Area */}
              <div className="flex-1 p-5">
                <div className="rounded-xl p-4 mb-4" style={{ background: '#222', border: '1px solid #333' }}>
                  <p className="text-sm italic" style={{ color: '#c0c0c0' }}>
                    "Juan, cuéntame sobre una situación difícil en tu pasado y cómo has trabajado para mejorar desde entonces. ¿Qué aprendiste de esa experiencia?"
                  </p>
                </div>
                <p className="text-xs font-bold mb-3" style={{ color: '#6b6b6b', letterSpacing: '0.1em' }}>SELECCIONA TU RESPUESTA:</p>
                <div className="flex flex-col gap-2">
                  {[
                    { key: 'A', text: '"Prefiero no hablar del pasado, solo quiero enfocarme en el futuro y en trabajar duro."', selected: false },
                    { key: 'B', text: '"He reflexionado mucho sobre mis errores. En la universidad aprendí a gestionar mi frustración y ahora uso la comunicación asertiva."', selected: true },
                    { key: 'C', text: '"Fue culpa de las circunstancias, pero ya cumplí mi tiempo y estoy listo para lo que sea."', selected: false },
                  ].map((opt) => (
                    <div
                      key={opt.key}
                      className="flex gap-3 p-3 rounded-xl cursor-pointer transition-all"
                      style={{
                        background: opt.selected ? '#1a2e1a' : '#1e1e1e',
                        border: `1px solid ${opt.selected ? '#10b981' : '#2a2a2a'}`,
                      }}
                    >
                      <span className="font-bold text-sm" style={{ color: opt.selected ? '#10b981' : '#6b6b6b' }}>{opt.key}.</span>
                      <p className="text-sm" style={{ color: opt.selected ? '#c0e0c0' : '#a0a0a0' }}>{opt.text}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end mt-4">
                  <button className="flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold" style={{ background: '#f59e0b', color: '#000' }}>
                    Enviar respuesta <Send size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Simulation 2: Rehab Dilemmas */}
          <div className="rounded-2xl overflow-hidden border" style={{ background: '#1a1a1a', borderColor: '#2a2a2a' }}>
            <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#2a2a2a' }}>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: '#f59e0b22' }}>
                  <span style={{ color: '#f59e0b', fontSize: '11px' }}>⚡</span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Dilemas de Rehabilitación</p>
                  <p className="text-xs" style={{ color: '#6b6b6b' }}>Escenarios de toma de decisiones éticas</p>
                </div>
              </div>
              <div className="flex items-center gap-1 px-3 py-1 rounded-full" style={{ background: '#f59e0b22' }}>
                <span style={{ color: '#f59e0b', fontSize: '11px' }}>⊙</span>
                <span className="text-xs font-bold" style={{ color: '#f59e0b' }}>Nivel 4</span>
              </div>
            </div>

            <div className="p-5">
              <div className="rounded-xl overflow-hidden mb-4" style={{ background: '#111' }}>
                <div className="h-24 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1a1a1a, #0a0a0a)' }}>
                  <div className="flex gap-2 opacity-40">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="w-6 h-12 rounded" style={{ background: '#333' }} />
                    ))}
                  </div>
                </div>
                <div className="px-4 py-3 text-center" style={{ background: '#1a1a1a' }}>
                  <p className="text-white font-bold text-sm mb-1">ESCENARIO: Conflicto en el Taller</p>
                  <p className="text-xs" style={{ color: '#8b8b8b' }}>Un compañero de trabajo te acusa falsamente de haber dañado una herramienta frente al supervisor.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { n: 1, text: 'Ignorar el comentario y seguir trabajando, esperando a que el supervisor se calme.' },
                  { n: 2, text: 'Confrontar al compañero inmediatamente y exigir una disculpa pública.' },
                  { n: 3, text: 'Pedir hablar con el supervisor en privado para explicar tu versión con calma.' },
                  { n: 4, text: 'Buscar un mediador del centro educativo para resolver el malentendido.' },
                ].map((opt) => (
                  <div key={opt.n} className="flex gap-3 p-3 rounded-xl" style={{ background: '#222', border: '1px solid #2a2a2a' }}>
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: '#2a2a2a', color: '#6b6b6b' }}>{opt.n}</span>
                    <p className="text-xs" style={{ color: '#a0a0a0' }}>{opt.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-72 p-6 border-l flex flex-col gap-4" style={{ background: '#141414', borderColor: '#2a2a2a' }}>
          {/* Progress */}
          <div className="rounded-2xl p-5" style={{ background: '#1a1a1a' }}>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={16} style={{ color: '#f59e0b' }} />
              <p className="text-sm font-bold text-white">Progreso de Reinserción</p>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Empatía', value: 85, color: '#10b981' },
                { label: 'Responsabilidad', value: 72, color: '#f59e0b' },
                { label: 'Comunicación', value: 92, color: '#10b981' },
                { label: 'Resolución de Conflictos', value: 60, color: '#f59e0b' },
              ].map((p) => (
                <div key={p.label}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs" style={{ color: '#a0a0a0' }}>{p.label}</span>
                    <span className="text-xs font-bold" style={{ color: p.color }}>{p.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: '#2a2a2a' }}>
                    <div className="h-1.5 rounded-full" style={{ background: p.color, width: `${p.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-xl" style={{ background: '#222' }}>
              <p className="text-xs font-bold text-white mb-1">¡Buen trabajo, Juan!</p>
              <p className="text-xs" style={{ color: '#8b8b8b' }}>Tus habilidades de comunicación han mejorado un 15% esta semana tras completar la simulación de entrevista.</p>
            </div>
          </div>

          {/* Nav */}
          <div className="rounded-2xl p-3" style={{ background: '#1a1a1a' }}>
            <p className="text-xs font-bold mb-2 px-2" style={{ color: '#6b6b6b', letterSpacing: '0.1em' }}>EXPLORAR</p>
            {[
              { icon: <Home size={14} />, label: 'Inicio', active: false },
              { icon: <span style={{ fontSize: '14px' }}>⊙</span>, label: 'Simulaciones', active: true },
              { icon: <BookMarked size={14} />, label: 'Biblioteca Digital', active: false },
              { icon: <BookOpen size={14} />, label: 'Mis Cursos', active: false },
              { icon: <User size={14} />, label: 'Perfil del Alumno', active: false },
            ].map((item) => (
              <button
                key={item.label}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left"
                style={{
                  background: item.active ? '#f59e0b22' : 'transparent',
                  color: item.active ? '#f59e0b' : '#6b6b6b',
                }}
              >
                {item.icon}
                <span className="text-xs">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Next Milestone */}
          <div className="rounded-2xl p-5" style={{ background: '#f59e0b' }}>
            <Trophy size={20} color="#000" className="mb-2" />
            <p className="font-bold text-sm text-black mb-1">Próximo Hito: Certificación Laboral</p>
            <p className="text-xs text-black opacity-70 mb-3">Completa 5 simulaciones con éxito para obtener tu certificado de competencias transversales.</p>
            <button className="w-full py-2 rounded-xl text-xs font-bold" style={{ background: '#000', color: '#f59e0b' }}>
              Ver requisitos
            </button>
          </div>

          <button onClick={onLogout} className="text-xs text-center" style={{ color: '#6b6b6b' }}>
            Cerrar Sesión
          </button>
        </div>
      </div>

      <footer className="flex justify-between items-center px-8 py-3 border-t text-xs" style={{ borderColor: '#2a2a2a', color: '#6b6b6b' }}>
        <span>© 2024 Universidad UNIFRANZ - Programa de Reinserción Social</span>
        <div className="flex gap-6">
          {['Privacidad', 'Ayuda', 'Reglamento'].map(l => (
            <button key={l} style={{ color: '#6b6b6b' }}>{l}</button>
          ))}
        </div>
      </footer>
    </div>
  );
}
