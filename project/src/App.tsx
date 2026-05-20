import { useState } from 'react';
import LoginPage from './pages/LoginPage';
import EcosystemPage from './pages/EcosystemPage';
import AdminDashboard from './pages/AdminDashboard';
import GuardInterface from './pages/GuardInterface';
import EducationalPortal from './pages/EducationalPortal';
import FamiliarProfile from './pages/FamiliarProfile';

type Page = 'login' | 'ecosystem' | 'admin' | 'guard' | 'education' | 'familiar';

const pageLabels: Record<Page, string> = {
  login: 'Login',
  ecosystem: 'Ecosistema',
  admin: 'Admin',
  guard: 'Guardia',
  education: 'Educativo',
  familiar: 'Familiar',
};

const demoPages: Page[] = ['login', 'ecosystem', 'admin', 'guard', 'education', 'familiar'];

function DemoNav({ current, onChange }: { current: Page; onChange: (p: Page) => void }) {
  return (
    <div
      className="fixed bottom-6 left-1/2 z-50 flex items-center gap-1 px-3 py-2 rounded-2xl shadow-2xl"
      style={{
        transform: 'translateX(-50%)',
        background: 'rgba(10,22,40,0.9)',
        backdropFilter: 'blur(12px)',
        border: '1px solid #1a2540',
      }}
    >
      <span className="text-xs mr-2 font-bold" style={{ color: '#4a6a8a' }}>DEMO</span>
      {demoPages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className="px-3 py-1 rounded-xl text-xs font-medium transition-all"
          style={{
            background: current === p ? '#00bcd4' : 'transparent',
            color: current === p ? '#fff' : '#6b8bb3',
          }}
        >
          {pageLabels[p]}
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>('login');

  const handleLogin = (role: string) => {
    if (role === 'Administrador') setPage('admin');
    else if (role === 'Guardia') setPage('guard');
    else if (role === 'Interno') setPage('education');
    else if (role === 'Familiar') setPage('familiar');
    else setPage('ecosystem');
  };

  const navigate = (target: string) => {
    const validPages: Page[] = ['login', 'ecosystem', 'admin', 'guard', 'education', 'familiar'];
    if (validPages.includes(target as Page)) setPage(target as Page);
  };

  return (
    <>
      {page === 'login' && <LoginPage onLogin={handleLogin} />}
      {page === 'ecosystem' && <EcosystemPage onNavigate={navigate} />}
      {page === 'admin' && <AdminDashboard onLogout={() => setPage('login')} />}
      {page === 'guard' && <GuardInterface onLogout={() => setPage('login')} />}
      {page === 'education' && <EducationalPortal onLogout={() => setPage('login')} />}
      {page === 'familiar' && <FamiliarProfile onLogout={() => setPage('login')} />}
      <DemoNav current={page} onChange={setPage} />
    </>
  );
}
