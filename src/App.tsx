import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout';
import type { JSX } from 'react/jsx-runtime';

// Um pequeno componente para proteger rotas: só deixa passar quem tem token
function RotaProtegida({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* Todas as rotas dentro deste bloco terão a Sidebar ao lado! */}
        <Route element={<RotaProtegida><Layout /></RotaProtegida>}>
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* Abaixo colocaremos as próximas páginas (estão vazias por enquanto para não dar erro) */}
          <Route path="/pacientes" element={<h2 style={{ color: '#64748b' }}>Módulo de Pacientes em Construção...</h2>} />
          <Route path="/agenda" element={<h2 style={{ color: '#64748b' }}>Módulo de Agenda em Construção...</h2>} />
          <Route path="/financeiro" element={<h2 style={{ color: '#64748b' }}>Módulo Financeiro em Construção...</h2>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}