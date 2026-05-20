import { Shield, UserPlus, AlertTriangle, Video, QrCode, Clock, CheckCircle, Bell, ArrowLeft } from 'lucide-react';

interface GuardInterfaceProps {
  onLogout: () => void;
}

const waitingList = [
  { name: 'Ricardo Paz', dni: '9942381 SC', dest: 'Rectorado', tag: 'FAMILIAR', tagColor: '#10b981' },
  { name: 'Ana García', dni: '7812345 LP', dest: 'Pabellón A', tag: 'DELIVERY', tagColor: '#f59e0b' },
];

const activityLog = [
  { icon: <CheckCircle size={14} style={{ color: '#10b981' }} />, bg: '#10b98133', name: 'Carlos Ruiz', sub: 'Residente autorizado', time: '14:28' },
  { icon: <AlertTriangle size={14} style={{ color: '#f59e0b' }} />, bg: '#f59e0b33', name: 'Puerta de servicio', sub: 'Apertura prolongada detectada', time: '13:45' },
];

export default function GuardInterface({ onLogout }: GuardInterfaceProps) {
  return (
    <div className="min-h-screen flex items-center justify-center py-8" style={{ background: '#0a0f1a' }}>
      <div className="w-full max-w-sm mx-auto rounded-3xl overflow-hidden shadow-2xl" style={{ background: '#0d1220' }}>
        {/* Header / Status Bar */}
        <div className="px-5 pt-6 pb-5" style={{ background: '#0d2a1e' }}>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center border-2" style={{ background: '#0a1f16', borderColor: '#10b981' }}>
                <Shield size={20} style={{ color: '#10b981' }} />
              </div>
              <div>
                <p className="text-white font-black text-sm leading-none">UNIFRANZ — TURNO</p>
                <p className="font-black text-sm" style={{ color: '#10b981' }}>ACTIVO</p>
                <p className="text-xs mt-1" style={{ color: '#6db88a' }}>Pabellón B | Oficial: Martínez, J.</p>
                <p className="text-xs" style={{ color: '#6db88a' }}>• ID: 8842</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white font-black text-3xl leading-none">14:30</p>
              <p className="text-xs mt-1" style={{ color: '#6db88a' }}>OCT 24,<br />2023</p>
            </div>
          </div>
        </div>

        {/* Action Grid */}
        <div className="p-4 grid grid-cols-2 gap-3">
          <button className="rounded-2xl p-5 flex flex-col items-center gap-2 transition-all hover:opacity-90" style={{ background: '#162033' }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#1a2f4a' }}>
              <UserPlus size={22} style={{ color: '#00bcd4' }} />
            </div>
            <p className="text-white font-bold text-sm text-center leading-tight">Registrar<br />Ingreso</p>
            <p className="text-xs" style={{ color: '#6b8bb3' }}>Personal / Staff</p>
          </button>

          <button className="rounded-2xl p-5 flex flex-col items-center gap-2 transition-all hover:opacity-90" style={{ background: '#0d2a1e' }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#0a1f16' }}>
              <UserPlus size={22} style={{ color: '#10b981' }} />
            </div>
            <p className="text-white font-bold text-sm text-center leading-tight">Registrar<br />Visita</p>
            <p className="text-xs" style={{ color: '#6db88a' }}>Nuevo Visitante</p>
          </button>

          <button className="rounded-2xl p-5 flex flex-col items-center gap-2 transition-all hover:opacity-90" style={{ background: '#2a1a00' }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#1a1000' }}>
              <AlertTriangle size={22} style={{ color: '#f59e0b' }} />
            </div>
            <p className="text-white font-bold text-sm text-center leading-tight">Reportar<br />Incidente</p>
            <p className="text-xs" style={{ color: '#c08030' }}>Alerta de Seguridad</p>
          </button>

          <button className="rounded-2xl p-5 flex flex-col items-center gap-2 transition-all hover:opacity-90" style={{ background: '#1a0a30' }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#100620' }}>
              <Video size={22} style={{ color: '#a855f7' }} />
            </div>
            <p className="text-white font-bold text-sm text-center leading-tight">Ver CCTV</p>
            <p className="text-xs" style={{ color: '#8040c0' }}>Cámaras en Vivo</p>
          </button>
        </div>

        {/* QR Scanner */}
        <div className="mx-4 mb-4 rounded-2xl px-5 py-4 flex items-center gap-3" style={{ background: '#1a2030' }}>
          <QrCode size={22} style={{ color: '#a0b4c8' }} />
          <p className="text-white font-bold text-sm tracking-wider">ESCANEAR INVITACIÓN QR</p>
        </div>

        {/* Activity Recent */}
        <div className="mx-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Clock size={13} style={{ color: '#6b8bb3' }} />
              <p className="text-xs font-bold tracking-wider" style={{ color: '#6b8bb3' }}>ACTIVIDAD RECIENTE</p>
            </div>
            <button className="text-xs font-bold" style={{ color: '#00bcd4' }}>VER BITÁCORA</button>
          </div>
          <div className="flex flex-col gap-2">
            {activityLog.map((log, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: '#0f1828' }}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: log.bg }}>
                  {log.icon}
                </div>
                <div className="flex-1">
                  <p className="text-white text-xs font-semibold">
                    {i === 0 ? 'Ingreso: ' : 'Alerta: '}<span className="font-bold">{log.name}</span>
                  </p>
                  <p className="text-xs" style={{ color: '#6b8bb3', fontSize: '10px' }}>{log.sub}</p>
                </div>
                <span className="text-xs" style={{ color: '#6b8bb3' }}>{log.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* En Espera */}
        <div className="mx-4 mb-4 rounded-2xl overflow-hidden" style={{ background: '#0f1828', border: '1px solid #1a2540' }}>
          <div className="flex items-center justify-between px-5 py-3 border-b" style={{ borderColor: '#1a2540' }}>
            <div className="flex items-center gap-2">
              <Bell size={14} style={{ color: '#f59e0b' }} />
              <p className="text-white font-bold text-sm">En Espera ({waitingList.length})</p>
            </div>
            <button className="text-xs font-bold" style={{ color: '#00bcd4' }}>Ver todos</button>
          </div>
          {waitingList.map((visitor, i) => (
            <div key={i} className={`px-5 py-4 ${i < waitingList.length - 1 ? 'border-b' : ''}`} style={{ borderColor: '#1a2540' }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center" style={{ background: '#1a2540' }}>
                  <UserPlus size={20} style={{ color: '#6b8bb3' }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-white font-bold text-sm">{visitor.name}</p>
                    <span className="px-2 py-0.5 rounded text-xs font-bold" style={{ background: `${visitor.tagColor}22`, color: visitor.tagColor, fontSize: '9px' }}>{visitor.tag}</span>
                  </div>
                  <p className="text-xs" style={{ color: '#6b8bb3' }}>DNI: {visitor.dni}</p>
                  <p className="text-xs" style={{ color: '#6b8bb3' }}>Destino: {visitor.dest}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-xl flex items-center justify-center gap-2 text-sm font-bold" style={{ background: '#10b981', color: '#fff' }}>
                  <CheckCircle size={14} /> Autorizar
                </button>
                <button className="flex-1 py-2 rounded-xl flex items-center justify-center gap-2 text-sm font-bold" style={{ background: '#ef4444', color: '#fff' }}>
                  ✕ Rechazar
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Logout */}
        <div className="px-4 pb-6">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm"
            style={{ color: '#6b8bb3', background: '#0f1828' }}
          >
            <ArrowLeft size={15} /> Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
}
