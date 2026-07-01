import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); // Evita que a página recarregue ao submeter o formulário
    setErro('');

    try {
      // Faz o POST para a nossa rota pública de autenticação
      const response = await api.post('/Auth/login', { email, senha });
      
      // Guarda o token no navegador (o nosso interceptador vai usá-lo depois!)
      localStorage.setItem('token', response.data.token);
      
      navigate('/dashboard');
      
    } catch (error) {
      setErro('E-mail ou senha inválidos. Tente novamente.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', fontFamily: 'sans-serif' }}>
      <h2 style={{ textAlign: 'center' }}>Clínica - Acesso Restrito</h2>
      
      {erro && <p style={{ color: 'red', textAlign: 'center' }}>{erro}</p>}
      
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="email"
          placeholder="E-mail (admin@clinicairma.com)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: '10px', fontSize: '16px' }}
        />
        
        <input
          type="password"
          placeholder="Senha (senha123)"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
          style={{ padding: '10px', fontSize: '16px' }}
        />
        
        <button type="submit" style={{ padding: '10px', fontSize: '16px', cursor: 'pointer' }}>
          Entrar no Sistema
        </button>
      </form>
    </div>
  );
}