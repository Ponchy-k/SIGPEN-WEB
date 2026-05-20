import { Bell, ArrowLeft, MapPin, CheckCircle, User } from 'lucide-react';

interface FamiliarProfileProps {
  onLogout: () => void;
}

export default function FamiliarProfile({ onLogout }: FamiliarProfileProps) {
  return (
    <div className="min-h-screen flex items-center justify-center py-8" style={{ background: '#070e1a' }}>
      <div className="w-full max-w-sm mx-auto rounded-3xl overflow-hidden shadow-2xl" style={{ background: '#0d1628' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-6 pb-4 border-b" style={{ borderColor: '#1a2540' }}>
          <button onClick={onLogout} className="w-8 h-8 flex items-center justify-center rounded-lg" style={{ background: '#162033' }}>
            <ArrowLeft size={16} style={{ color: '#a0b4c8' }} />
          </button>
          <div className="text-center">
            <p className="text-white font-bold text-sm">SIGPEN-CBBA</p>
            <p className="text-xs" style={{ color: '#4a6a8a' }}>UNIFRANZ</p>
          </div>
          <button className="relative w-8 h-8 flex items-center justify-center rounded-lg" style={{ background: '#162033' }}>
            <Bell size={16} style={{ color: '#a0b4c8' }} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: '#ef4444' }} />
          </button>
        </div>

        {/* Inmate Info */}
        <div className="px-5 py-5">
          <div className="flex items-start gap-4 mb-6">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl overflow-hidden flex items-center justify-center" style={{ background: '#1a2540', border: '2px solid #00bcd4' }}>
                <User size={32} style={{ color: '#6b8bb3' }} />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full" style={{ background: '#10b981', border: '2px solid #0d1628' }} />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">Juan Pérez García</h2>
              <div className="flex items-center gap-1 mb-1">
                <MapPin size={11} style={{ color: '#00bcd4' }} />
                <span className="text-xs" style={{ color: '#6b8bb3' }}>Pabellón B • Celda 12</span>
              </div>
              <p className="text-xs font-mono" style={{ color: '#4a6a8a' }}>ID: 28491-001</p>
            </div>
          </div>

          {/* Rehabilitation Summary */}
          <div className="rounded-2xl p-5 mb-5 border" style={{ background: '#0f1e33', borderColor: '#1a2f47' }}>
            <div className="flex justify-between items-center mb-4">
              <p className="text-white font-bold text-sm">Resumen de Rehabilitación</p>
              <span className="text-xs" style={{ color: '#00bcd4' }}>Actualizado hoy</span>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Conducta', value: 95, color: '#00bcd4' },
                { label: 'Educación (Talleres)', value: 78, color: '#00bcd4' },
                { label: 'Participación Social', value: 88, color: '#10b981' },
              ].map((p) => (
                <div key={p.label}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm" style={{ color: '#a0b4c8' }}>{p.label}</span>
                    <span className="text-sm font-bold" style={{ color: p.color }}>{p.value}%</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: '#1a2f47' }}>
                    <div className="h-2 rounded-full transition-all" style={{ background: p.color, width: `${p.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visit QR */}
          <div className="rounded-2xl overflow-hidden border" style={{ background: '#0f1e33', borderColor: '#1a2f47' }}>
            <div className="flex justify-end p-3">
              <div className="flex items-center gap-1 px-3 py-1 rounded-full border" style={{ borderColor: '#10b981' }}>
                <CheckCircle size={12} style={{ color: '#10b981' }} />
                <span className="text-xs font-bold" style={{ color: '#10b981' }}>VISITA APROBADA</span>
              </div>
            </div>
            <div className="text-center px-5 pb-4">
              <h3 className="text-white font-bold text-lg mb-4">Tu Próxima Visita</h3>
              <div className="rounded-2xl overflow-hidden mx-auto w-52 h-48 flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg, #1a3a4a, #0d2a38)' }}>
                <div className="bg-white rounded-xl p-4">
                  <div className="grid grid-cols-5 gap-0.5">
                    {[...Array(25)].map((_, i) => (
                      <div
                        key={i}
                        className="w-3.5 h-3.5 rounded-sm"
                        style={{
                          background: [0,1,2,3,4,5,9,10,14,15,19,20,21,22,23,24,7,8,11,12,16,17].includes(i) ? '#000' : '#fff'
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-black text-center mt-2" style={{ fontSize: '8px', fontFamily: 'monospace' }}>Secure Access</p>
                  <p className="text-black text-center" style={{ fontSize: '7px', fontFamily: 'monospace' }}>8af4ex2d</p>
                </div>
              </div>
              <p className="text-sm mb-6" style={{ color: '#6b8bb3' }}>
                Presenta este código al ingresar a la penitenciaría para validar tu identidad y la del interno.
              </p>
              <div className="flex justify-between text-xs border-t pt-3" style={{ borderColor: '#1a2f47' }}>
                <div className="text-left">
                  <p className="font-bold" style={{ color: '#4a6a8a' }}>VÁLIDO: 17 MAYO 2024</p>
                </div>
                <div className="text-right">
                  <p className="font-bold" style={{ color: '#4a6a8a' }}>TURNO: MAÑANA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
