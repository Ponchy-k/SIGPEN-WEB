import { Users, Calendar, AlertTriangle, Building2, LayoutDashboard, Scale, LogOut, Search, Bell, UserPlus, FileText, BookOpen, Activity } from 'lucide-react';

interface AdminDashboardProps {
  onLogout: () => void;
}

const navItems = [
  { icon: <LayoutDashboard size={16} />, label: 'Dashboard', active: true },
  { icon: <Users size={16} />, label: 'Internos' },
  { icon: <Calendar size={16} />, label: 'Visitas' },
  { icon: <AlertTriangle size={16} />, label: 'Alertas' },
  { icon: <Activity size={16} />, label: 'Actividades' },
  { icon: <Scale size={16} />, label: 'Causas Judiciales' },
];

const events = [
  { severity: 'ALTA SEVERIDAD', color: '#ef4444', bg: '#3b0000', time: '14:28', title: 'Examen Final en Aula 204', desc: 'Inicio de evaluación parcial para la facultad de Ingeniería. Supervisores en sitio.', location: 'Pabellón A - Sede Central' },
  { severity: 'MEDIA', color: '#f59e0b', bg: '#2a1800', time: '14:15', title: 'Falla de suministro eléctrico', desc: 'Corte parcial en el área de cocina. Generadores activados.', location: 'Área Logística' },
  { severity: 'INFO', color: '#3b82f6', bg: '#001530', time: '14:01', title: 'Ingreso de Visitas Especiales', desc: 'Comitiva de Derechos Humanos ingresando a zona administrativa.', location: 'Entrada Principal' },
  { severity: 'CRÍTICO', color: '#ef4444', bg: '#3b0000', time: '13:45', title: 'Sobrepoblación detectada', desc: 'Pabellón C supera el 95% de capacidad. Protocolo activado.', location: 'Pabellón C' },
];

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#070e1a', color: '#fff' }}>
      {/* Sidebar */}
      <div className="w-48 flex flex-col py-6 px-4 border-r" style={{ background: '#0a1220', borderColor: '#1a2540' }}>
        <div className="flex items-center gap-2 mb-8 px-2">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-600 flex items-center justify-center">
            <Users size={16} style={{ color: '#ccc' }} />
          </div>
          <div>
            <p className="text-white font-bold text-xs">Rector UNIFRANZ</p>
            <p className="text-xs" style={{ color: '#6b8bb3', fontSize: '10px' }}>Gestión Universitaria</p>
          </div>
        </div>

        <nav className="flex-1 flex flex-col gap-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all"
              style={{
                background: item.active ? '#162033' : 'transparent',
                color: item.active ? '#fff' : '#6b8bb3',
                borderLeft: item.active ? '3px solid #00bcd4' : '3px solid transparent',
              }}
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-3 py-2 text-left"
          style={{ color: '#6b8bb3' }}
        >
          <LogOut size={15} />
          <span className="text-xs">Cerrar Sesión</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-3 border-b" style={{ borderColor: '#1a2540', background: '#0a1220' }}>
          <div className="flex items-center gap-3 flex-1">
            <Search size={15} style={{ color: '#6b8bb3' }} />
            <input
              type="text"
              placeholder="Buscar por nombre, ID o pabellón..."
              className="bg-transparent text-sm outline-none flex-1"
              style={{ color: '#a0b4c8' }}
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs font-bold text-white">24 May 2024</p>
              <p className="text-xs" style={{ color: '#6b8bb3' }}>14:30:45 UTC-4</p>
            </div>
            <button className="relative">
              <Bell size={18} style={{ color: '#6b8bb3' }} />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full text-white flex items-center justify-center" style={{ background: '#ef4444', fontSize: '8px' }}>3</span>
            </button>
          </div>
        </div>

        {/* Dashboard Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-xl font-bold text-white mb-0.5">Centro de Operaciones UNIFRANZ</h1>
              <p className="text-xs" style={{ color: '#6b8bb3' }}>Estado general de la sede en tiempo real.</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg border text-sm" style={{ borderColor: '#1a2540', color: '#a0b4c8' }}>
                <UserPlus size={14} /> Inscribir Estudiante
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium" style={{ background: '#162033', color: '#a0b4c8', border: '1px solid #1a2540' }}>
                <FileText size={14} /> Generar Reporte
              </button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Internos Registrados', value: '1,847', sub: '+2.1% desde ayer', icon: <Users size={18} />, color: '#00bcd4', up: true },
              { label: 'Visitas Hoy', value: '234', sub: '-5.0% esperado', icon: <Calendar size={18} />, color: '#3b82f6', up: false },
              { label: 'Alertas Activas', value: '3', sub: 'Protocolos activados', icon: <AlertTriangle size={18} />, color: '#ef4444', up: false },
              { label: 'Capacidad Total', value: '847%', sub: 'Critica: 4.2k internos excedidos', icon: <Building2 size={18} />, color: '#f59e0b', up: false },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-xl p-4 border" style={{ background: '#0d1a2e', borderColor: '#1a2540' }}>
                <div className="flex items-start justify-between mb-3">
                  <p className="text-xs" style={{ color: '#6b8bb3' }}>{kpi.label}</p>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${kpi.color}22`, color: kpi.color }}>
                    {kpi.icon}
                  </div>
                </div>
                <p className="text-2xl font-bold text-white mb-1">{kpi.value}</p>
                <p className="text-xs" style={{ color: kpi.up ? '#10b981' : '#ef4444' }}>{kpi.up ? '↑' : '↓'} {kpi.sub}</p>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {/* Ocupación */}
            <div className="rounded-xl p-5 border" style={{ background: '#0d1a2e', borderColor: '#1a2540' }}>
              <h3 className="text-sm font-bold text-white mb-4">Ocupación de Campus</h3>
              <div className="flex items-center justify-center mb-4">
                <div className="relative w-28 h-28">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1a2540" strokeWidth="12" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#ef4444" strokeWidth="12" strokeDasharray="220 31" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-xl font-bold" style={{ color: '#ef4444' }}>847%</p>
                    <p className="text-xs" style={{ color: '#6b8bb3', fontSize: '9px' }}>SOBRECARGA</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 justify-center">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: '#ef4444' }} />
                  <span className="text-xs" style={{ color: '#6b8bb3' }}>Ocupado</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: '#1a2540' }} />
                  <span className="text-xs" style={{ color: '#6b8bb3' }}>Disponible</span>
                </div>
              </div>
            </div>

            {/* Estudiantes por Facultad */}
            <div className="rounded-xl p-5 border" style={{ background: '#0d1a2e', borderColor: '#1a2540' }}>
              <h3 className="text-sm font-bold text-white mb-4">Estudiantes por Facultad</h3>
              <div className="flex flex-col gap-3">
                {[
                  { name: 'Ingeniería', count: 420, color: '#00bcd4', pct: 55 },
                  { name: 'Ciencias de la Salud', count: 890, color: '#f59e0b', pct: 85 },
                  { name: 'Empresariales', count: 320, color: '#ef4444', pct: 45 },
                  { name: 'Diseño y Tecnologías', count: 217, color: '#a855f7', pct: 30 },
                ].map((f) => (
                  <div key={f.name}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs" style={{ color: '#a0b4c8' }}>{f.name}</span>
                      <span className="text-xs" style={{ color: '#6b8bb3' }}>{f.count} pers.</span>
                    </div>
                    <div className="h-1 rounded-full" style={{ background: '#1a2540' }}>
                      <div className="h-1 rounded-full transition-all" style={{ background: f.color, width: `${f.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Events Live */}
            <div className="rounded-xl p-5 border" style={{ background: '#0d1a2e', borderColor: '#1a2540' }}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-white">Eventos del Campus</h3>
                <span className="px-2 py-0.5 rounded text-xs font-bold" style={{ background: '#ef444422', color: '#ef4444', fontSize: '9px' }}>VIVO</span>
              </div>
              <div className="flex flex-col gap-3 overflow-hidden" style={{ maxHeight: '180px' }}>
                {events.slice(0, 3).map((e, i) => (
                  <div key={i} className="rounded-lg p-2" style={{ background: e.bg }}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold" style={{ color: e.color, fontSize: '9px' }}>{e.severity}</span>
                      <span className="text-xs" style={{ color: '#6b8bb3', fontSize: '10px' }}>{e.time}</span>
                    </div>
                    <p className="text-xs font-semibold text-white mb-0.5" style={{ fontSize: '11px' }}>{e.title}</p>
                    <p className="text-xs" style={{ color: '#6b8bb3', fontSize: '10px' }}>{e.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Cards */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: <Scale size={18} />, title: 'Expedientes Académicos', sub: 'VER EXPEDIENTES', color: '#00bcd4' },
              { icon: <BookOpen size={18} />, title: 'Trámites de Grado', sub: '14 PENDIENTES', color: '#f59e0b' },
              { icon: <FileText size={18} />, title: 'Recursos de Laboratorio', sub: 'INSUMOS CRÍTICOS', color: '#10b981' },
            ].map((c) => (
              <button key={c.title} className="rounded-xl p-5 border text-left hover:border-cyan-600 transition-all" style={{ background: '#0d1a2e', borderColor: '#1a2540' }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ background: `${c.color}22`, color: c.color }}>
                  {c.icon}
                </div>
                <p className="text-sm font-bold text-white mb-1">{c.title}</p>
                <p className="text-xs font-bold" style={{ color: c.color }}>{c.sub}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
