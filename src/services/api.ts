// src/services/api.ts

import axios from 'axios';

// 1. Pega a URL base da API a partir das variáveis de ambiente.
const apiBaseURL = import.meta.env.VITE_API_BASE_URL;

// 2. Validação para garantir que a variável de ambiente está definida.
if (!apiBaseURL) {
  throw new Error("VITE_API_BASE_URL is not defined in the environment variables.");
}

// 3. Cria uma instância do Axios com a configuração base.
const api = axios.create({
  baseURL: apiBaseURL,
});

// 4. AQUI ESTÁ A MÁGICA: O INTERCEPTOR
// Este código será executado ANTES de CADA requisição feita pelo 'api'.
api.interceptors.request.use(
  (config) => {
    // Pega o token salvo no localStorage (que salvamos após o login)
    const token = localStorage.getItem('authToken');

    // Se o token existir, adiciona o cabeçalho 'Authorization' à requisição
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config; // Retorna a configuração modificada para a requisição continuar
  },
  (error) => {
    // Em caso de erro na configuração da requisição, rejeita a promise
    return Promise.reject(error);
  }
);

export default api;