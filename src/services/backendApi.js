import axios from 'axios';

// IP da sua máquina na rede local (dispositivo físico precisa do IP, não localhost)
const BACKEND_URL = 'http://192.168.1.7:3000';

const api = axios.create({
  baseURL: BACKEND_URL,
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

export async function salvarLocalizacao(payload) {
  const res = await api.post('/api/localizacoes', payload);
  return res.data;
}

export async function buscarHistorico() {
  const res = await api.get('/api/localizacoes');
  return res.data;
}

export async function removerLocalizacao(id) {
  const res = await api.delete(`/api/localizacoes/${id}`);
  return res.data;
}
