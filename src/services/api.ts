import axios from 'axios';

// Cria a instância do Axios apontando para a porta onde o .NET está rodando
const api = axios.create({
  baseURL: 'http://localhost:5156/api',
});

// Interceptor: Antes de qualquer requisição sair do React para o C#, ele roda este bloco
api.interceptors.request.use((config) => {
  // Busca o token salvo no navegador (que guardaremos na tela de Login)
  const token = localStorage.getItem('token');
  
  // Se o token existir, coloca a chave 'Bearer' no cabeçalho invisível
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});

export default api;