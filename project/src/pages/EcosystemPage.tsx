import { Shield, Zap, Lock, Monitor, ArrowRight } from 'lucide-react';

interface EcosystemPageProps {
  onNavigate: (page: string) => void;
}

export default function EcosystemPage({ onNavigate }: EcosystemPageProps) {
  return (
    <div className="min-h-screen" style={{ background: '#070e1a', color: '#fff' }}>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 border-b" style={{ borderColor: '#1a2540' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#00bcd4' }}>
            <Shield size={18} color="#fff" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-none">SIGPEN-CBBA</p>
            <p className="text-xs" style={{ color: '#4a6a8a' }}>Universidad UNIFRANZ</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-sm" style={{ color: '#6b8bb3' }}>Universidad UNIFRANZ</span>
          <button className="px-4 py-1.5 rounded-md text-xs font-bold" style={{ background: '#00bcd4', color: '#fff' }}>
            PRESENTACIÓN V1.0
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="text-center py-14 px-8">
        <h1 className="text-4xl font-black mb-3" style={{ fontFamily: 'Georgia, serif' }}>
          Ecosistema Digital de Seguridad
        </h1>
        <p className="text-sm max-w-lg mx-auto" style={{ color: '#6b8bb3' }}>
          Visualización del flujo integral de interfaces para la administración, seguridad y rehabilitación del sistema penitenciario de Cochabamba.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="max-w-5xl mx-auto px-8 pb-12">
        <div className="grid grid-cols-3 gap-4 mb-4">
          {/* Portal de Inicio */}
          <button
            onClick={() => onNavigate('login')}
            className="rounded-xl overflow-hidden border transition-all hover:border-cyan-400 text-left"
            style={{ background: '#0d1a2e', borderColor: '#1a2540' }}
          >
            <div className="h-40 flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, #0a1628, #0d1f3c)' }}>
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-xl border-2 flex items-center justify-center" style={{ borderColor: '#00bcd4' }}>
                  <Lock size={22} style={{ color: '#00bcd4' }} />
                </div>
                <div className="grid grid-cols-2 gap-1.5 w-32">
                  {['Administrador','Guardia','Interno','Familiar'].map(r => (
                    <div key={r} className="rounded text-center py-0.5 text-xs" style={{ background: '#162033', color: '#6b8bb3', fontSize: '9px' }}>{r}</div>
                  ))}
                </div>
              </div>
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-xs font-bold" style={{ background: '#00bcd4', color: '#fff', fontSize: '9px' }}>MOBILE/WEB</span>
            </div>
            <div className="p-4">
              <p className="text-white font-bold text-sm mb-1">1. Portal de Inicio</p>
              <p className="text-xs" style={{ color: '#6b8bb3' }}>Login centralizado con autenticación biométrica y roles dinámicos.</p>
            </div>
          </button>

          {/* Admin Dashboard - spans 2 cols */}
          <button
            onClick={() => onNavigate('admin')}
            className="col-span-2 rounded-xl overflow-hidden border transition-all hover:border-cyan-400 text-left"
            style={{ background: '#0d1a2e', borderColor: '#1a2540' }}
          >
            <div className="h-40 flex items-end p-3 relative" style={{ background: 'linear-gradient(135deg, #0a1628, #111f36)' }}>
              <div className="w-full">
                <div className="flex gap-2 mb-2">
                  {[1847, 234, 3, '847%'].map((v, i) => (
                    <div key={i} className="flex-1 rounded p-2" style={{ background: '#162033' }}>
                      <p className="text-white font-bold text-sm">{v}</p>
                      <div className="h-1 rounded mt-1" style={{ background: ['#00bcd4','#3b82f6','#ef4444','#f59e0b'][i], width: '70%' }} />
                    </div>
                  ))}
                </div>
              </div>
              <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-xs font-bold" style={{ background: '#10b981', color: '#fff', fontSize: '9px' }}>DESKTOP ADMIN</span>
            </div>
            <div className="p-4">
              <p className="text-white font-bold text-sm mb-1">2. Panel de Control Admin</p>
              <p className="text-xs" style={{ color: '#6b8bb3' }}>Gestión de recursos, estadísticas en tiempo real y supervisión departamental completa.</p>
            </div>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {/* Guard Interface */}
          <button
            onClick={() => onNavigate('guard')}
            className="rounded-xl overflow-hidden border transition-all hover:border-cyan-400 text-left"
            style={{ background: '#0d1a2e', borderColor: '#1a2540' }}
          >
            <div className="h-40 flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, #0f1f1a, #0a2018)' }}>
              <div className="grid grid-cols-2 gap-1.5">
                {['Ingreso','Visita','Incidente','CCTV'].map((item, i) => (
                  <div key={item} className="rounded-lg px-3 py-2 text-center" style={{ background: ['#162033','#162033','#1a1500','#1a0030'][i] }}>
                    <p className="text-xs font-bold" style={{ color: ['#00bcd4','#10b981','#f59e0b','#a855f7'][i], fontSize: '10px' }}>{item}</p>
                  </div>
                ))}
              </div>
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-xs font-bold" style={{ background: '#f59e0b', color: '#000', fontSize: '9px' }}>TABLET INTERFACE</span>
            </div>
            <div className="p-4">
              <p className="text-white font-bold text-sm mb-1">3. Interfaz de Seguridad</p>
              <p className="text-xs" style={{ color: '#6b8bb3' }}>Control de rondas, alertas inmediatas y seguimiento de internos para guardias en campo.</p>
            </div>
          </button>

          {/* Educational Portal */}
          <button
            onClick={() => onNavigate('education')}
            className="rounded-xl overflow-hidden border transition-all hover:border-amber-400 text-left"
            style={{ background: '#0d1a2e', borderColor: '#1a2540' }}
          >
            <div className="h-40 flex flex-col items-center justify-center gap-2 relative" style={{ background: 'linear-gradient(135deg, #1a1000, #0f0f0f)' }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#f59e0b22' }}>
                <span className="text-2xl">🎓</span>
              </div>
              <div className="text-center">
                <p className="text-xs font-bold" style={{ color: '#f59e0b' }}>Portal Educativo</p>
                <p className="text-xs" style={{ color: '#6b8bb3', fontSize: '10px' }}>Simulaciones • Biblioteca • Cursos</p>
              </div>
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-xs font-bold" style={{ background: '#10b981', color: '#fff', fontSize: '9px' }}>KIOSK PORTAL</span>
            </div>
            <div className="p-4">
              <p className="text-white font-bold text-sm mb-1">4. Portal Educativo</p>
              <p className="text-xs" style={{ color: '#6b8bb3' }}>Acceso a programas de capacitación, conducta y biblioteca virtual para el interno.</p>
            </div>
          </button>

          {/* Familiar App */}
          <button
            onClick={() => onNavigate('familiar')}
            className="rounded-xl overflow-hidden border transition-all hover:border-cyan-400 text-left"
            style={{ background: '#0d1a2e', borderColor: '#1a2540' }}
          >
            <div className="h-40 flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, #0a1f2e, #102030)' }}>
              <div className="text-center">
                <div className="flex justify-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full" style={{ background: '#1a3040' }} />
                  <div className="w-8 h-8 rounded-full" style={{ background: '#1a3040' }} />
                </div>
                <div className="rounded-lg px-4 py-2" style={{ background: '#162033' }}>
                  <p className="text-xs" style={{ color: '#00bcd4', fontSize: '10px' }}>QR Visita Aprobada</p>
                  <div className="w-8 h-8 mx-auto mt-1 rounded" style={{ background: '#0a1020' }} />
                </div>
              </div>
              <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-xs font-bold" style={{ background: '#3b82f6', color: '#fff', fontSize: '9px' }}>MOBILE APP</span>
            </div>
            <div className="p-4">
              <p className="text-white font-bold text-sm mb-1">5. App de Visitas</p>
              <p className="text-xs" style={{ color: '#6b8bb3' }}>Agendamiento de visitas familiares, videollamadas y trámites externos simplificados.</p>
            </div>
          </button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-4 gap-4 mt-12">
          {[
            { icon: <Zap size={20} style={{ color: '#00bcd4' }} />, title: 'Interconexión', desc: 'Sincronización en milisegundos entre todos los módulos.' },
            { icon: <Shield size={20} style={{ color: '#10b981' }} />, title: 'Seguridad Cero', desc: 'Encriptación de extremo a extremo y protocolos militares.' },
            { icon: <Monitor size={20} style={{ color: '#f59e0b' }} />, title: 'Predictivo', desc: 'IA para detección temprana de incidentes y anomalías.' },
            { icon: <ArrowRight size={20} style={{ color: '#a855f7' }} />, title: 'Multiplataforma', desc: 'Optimizado para web, tableta, kioscos y smartphones.' },
          ].map((f) => (
            <div key={f.title} className="p-4">
              <div className="mb-2">{f.icon}</div>
              <p className="text-white font-bold text-sm mb-1">{f.title}</p>
              <p className="text-xs" style={{ color: '#6b8bb3' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t px-8 py-4 flex justify-between items-center" style={{ borderColor: '#1a2540' }}>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: '#00bcd4' }}>
            <Shield size={10} color="#fff" />
          </div>
          <span className="text-xs" style={{ color: '#4a6a8a' }}>2024 SIGPEN-Cbba. Universidad UNIFRANZ. Todos los derechos reservados.</span>
        </div>
        <div className="flex gap-6">
          {['DOCUMENTACIÓN','SOPORTE','PRIVACIDAD'].map(l => (
            <button key={l} className="text-xs font-medium" style={{ color: '#6b8bb3' }}>{l}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
