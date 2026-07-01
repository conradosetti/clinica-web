import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, DollarSign, LogOut } from 'lucide-react';

export default function Sidebar() {
  const location = useLocation(); // Para sabermos em que página estamos e pintar o botão de "ativo"
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  // Lista das nossas rotas
  const menuItems = [
    { nome: 'Dashboard', rota: '/dashboard', icone: <LayoutDashboard size={20} /> },
    { nome: 'Pacientes', rota: '/pacientes', icone: <Users size={20} /> },
    { nome: 'Agenda', rota: '/agenda', icone: <Calendar size={20} /> },
    { nome: 'Financeiro', rota: '/financeiro', icone: <DollarSign size={20} /> },
  ];

  return (
    <aside style={{
      width: '250px',
      backgroundColor: '#1e293b', // Um tom de azul/cinza escuro bem elegante
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh', // Ocupa a altura total da tela
      position: 'sticky',
      top: 0
    }}>
      <div style={{ padding: '20px', fontSize: '20px', fontWeight: 'bold', borderBottom: '1px solid #334155' }}>
        Clínica Irmã
      </div>

      <nav style={{ flex: 1, padding: '20px 0', display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.rota;
          return (
            <Link 
              key={item.nome} 
              to={item.rota}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                padding: '12px 20px',
                color: isActive ? '#38bdf8' : '#cbd5e1', // Azul claro se ativo, cinza se inativo
                backgroundColor: isActive ? '#0f172a' : 'transparent',
                textDecoration: 'none',
                fontWeight: isActive ? 'bold' : 'normal',
                transition: 'all 0.2s'
              }}
            >
              {item.icone}
              {item.nome}
            </Link>
          );
        })}
      </nav>

      <div style={{ padding: '20px', borderTop: '1px solid #334155' }}>
        <button 
          onClick={handleLogout}
          style={{
            display: 'flex', alignItems: 'center', gap: '15px',
            width: '100%', padding: '10px',
            backgroundColor: 'transparent', color: '#f87171',
            border: 'none', cursor: 'pointer', fontSize: '16px'
          }}
        >
          <LogOut size={20} />
          Sair do Sistema
        </button>
      </div>
    </aside>
  );
}