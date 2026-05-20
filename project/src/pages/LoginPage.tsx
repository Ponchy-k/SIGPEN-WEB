import { useState } from 'react';
import { Shield, Mail, Key, ArrowRight, Scale, Lock, Building2, HelpCircle } from 'lucide-react';

type Role = 'Administrador' | 'Guardia' | 'Interno' | 'Familiar';

interface LoginPageProps {
  onLogin: (role: Role) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<Role>('Administrador');
  const [remember, setRemember] = useState(false);

  const roles: Role[] = ['Administrador', 'Guardia', 'Interno', 'Familiar'];

  return (
    <div className="min-h-screen flex" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0d1f3c 50%, #071020 100%)' }}>
      <div className="flex w-full max-w-5xl mx-auto my-auto rounded-2xl overflow-hidden shadow-2xl" style={{ minHeight: '580px' }}>
        {/* Left Panel */}
        <div className="w-[45%] flex flex-col justify-between p-10 relative" style={{ background: 'linear-gradient(160deg, #0d1f3c 0%, #071528 100%)' }}>
          <div>
            <div className="flex items-center gap-2 mb-12">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#00bcd4' }}>
                <Shield size={16} color="#fff" />
              </div>
              <span className="text-white font-bold text-sm tracking-wide">SIGPEN-Cbba</span>
            </div>
            <h1 className="text-white font-black text-4xl leading-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
              Sistema<br />Penitenciario<br />Inteligente —<br />Cochabamba
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: '#6b8bb3' }}>
              Plataforma centralizada para el control, seguridad y gestión administrativa del sistema penitenciario regional.
            </p>
          </div>
          <div className="flex gap-6">
            <div className="flex items-start gap-2">
              <Scale size={14} style={{ color: '#00bcd4', marginTop: 2 }} />
              <div>
                <p className="text-white text-xs font-semibold">GNU GPL</p>
                <p className="text-xs" style={{ color: '#6b8bb3' }}>Licencia Libre</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Lock size={14} style={{ color: '#00bcd4', marginTop: 2 }} />
              <div>
                <p className="text-white text-xs font-semibold">TLS Cifrado</p>
                <p className="text-xs" style={{ color: '#6b8bb3' }}>Conexión Segura</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Building2 size={14} style={{ color: '#00bcd4', marginTop: 2 }} />
              <div>
                <p className="text-white text-xs font-semibold">UNIFRANZ 2026</p>
                <p className="text-xs" style={{ color: '#6b8bb3' }}>Cochabamba, BO</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-[55%] flex flex-col justify-center px-12 py-10" style={{ background: '#0f1c30' }}>
          <h2 className="text-white font-bold text-2xl mb-1">Bienvenido de nuevo</h2>
          <p className="text-sm mb-8" style={{ color: '#6b8bb3' }}>Por favor, ingrese sus credenciales para continuar.</p>

          {/* Role Tabs */}
          <div className="flex gap-1 mb-6 p-1 rounded-lg" style={{ background: '#0a1628' }}>
            {roles.map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className="flex-1 py-1.5 px-2 rounded-md text-xs font-medium transition-all"
                style={{
                  background: selectedRole === role ? '#00bcd4' : 'transparent',
                  color: selectedRole === role ? '#fff' : '#6b8bb3',
                }}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="text-xs font-medium mb-2 block" style={{ color: '#a0b4c8' }}>Correo Electrónico</label>
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg" style={{ background: '#162033', border: '1px solid #1e2f47' }}>
              <Mail size={15} style={{ color: '#6b8bb3' }} />
              <input
                type="email"
                placeholder="ejemplo@correo.com"
                className="bg-transparent text-sm outline-none flex-1"
                style={{ color: '#a0b4c8' }}
              />
            </div>
          </div>

          {/* PIN */}
          <div className="mb-5">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-medium" style={{ color: '#a0b4c8' }}>PIN de Seguridad</label>
              <button className="text-xs" style={{ color: '#00bcd4' }}>¿Olvidó su PIN?</button>
            </div>
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg" style={{ background: '#162033', border: '1px solid #1e2f47' }}>
              <Key size={15} style={{ color: '#6b8bb3' }} />
              <input
                type="password"
                defaultValue="12345678"
                className="bg-transparent text-sm outline-none flex-1"
                style={{ color: '#a0b4c8' }}
              />
            </div>
          </div>

          {/* Remember */}
          <div className="flex items-center gap-2 mb-6">
            <button
              onClick={() => setRemember(!remember)}
              className="w-4 h-4 rounded flex items-center justify-center border transition-all"
              style={{ background: remember ? '#00bcd4' : 'transparent', borderColor: remember ? '#00bcd4' : '#2d4a6b' }}
            >
              {remember && <span className="text-white text-xs">✓</span>}
            </button>
            <span className="text-xs" style={{ color: '#6b8bb3' }}>Recordar sesión en este equipo</span>
          </div>

          {/* Login Button */}
          <button
            onClick={() => onLogin(selectedRole)}
            className="w-full py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
            style={{ background: '#00bcd4', color: '#fff' }}
          >
            Ingresar al Sistema <ArrowRight size={16} />
          </button>

          <p className="text-center text-xs mt-6" style={{ color: '#3d5472' }}>
            Uso restringido a personal autorizado.<br />
            Todas las actividades están siendo monitoreadas por seguridad.
          </p>
          <div className="flex justify-center mt-3">
            <button className="flex items-center gap-1 text-xs" style={{ color: '#6b8bb3' }}>
              <HelpCircle size={13} /> Centro de Ayuda
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
