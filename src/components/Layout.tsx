import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'sans-serif' }}>
      {/* Menu Lateral Fixo */}
      <Sidebar />
      
      {/* Área de Conteúdo Dinâmico */}
      <main style={{ flex: 1, padding: '30px', overflowY: 'auto' }}>
        {/* O Outlet é a "janela" mágica onde as páginas (Dashboard, Pacientes, etc) vão aparecer */}
        <Outlet /> 
      </main>
    </div>
  );
}