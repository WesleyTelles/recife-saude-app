import axios from 'axios';

// API pública do Portal Dados Abertos do Recife
// Datasets: UBS (Unidades Básicas de Saúde) e USF (Saúde da Família)
const CKAN_URL = 'https://dados.recife.pe.gov.br/api/3/action/datastore_search';
const RESOURCE_UBS = '7927e663-6753-489c-943c-f20cdd72555e';
const RESOURCE_USF = '64cc8ab3-bd69-4629-b145-74552fe31e1c';

const api = axios.create({ timeout: 10000 });

async function fetchDataset(resourceId) {
  const res = await api.get(CKAN_URL, { params: { resource_id: resourceId, limit: 200 } });
  return res.data?.result?.records ?? [];
}

// Busca todas as unidades de saúde (UBS + USF) e combina em uma lista
export async function buscarUnidadesSaude() {
  const [ubs, usf] = await Promise.all([
    fetchDataset(RESOURCE_UBS),
    fetchDataset(RESOURCE_USF),
  ]);
  return [
    ...ubs.map(r => ({ ...r, uid: `ubs-${r._id}` })),
    ...usf.map(r => ({ ...r, uid: `usf-${r._id}` })),
  ];
}

// Fórmula de Haversine — distância em metros entre dois pontos geográficos
function calcularDistancia(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = d => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Retorna a unidade com menor distância em relação ao usuário
export function encontrarMaisProxima(unidades, userLat, userLon) {
  let melhor = null;
  let menorDist = Infinity;

  for (const u of unidades) {
    const lat = parseFloat(u.latitude);
    const lon = parseFloat(u.longitude);
    if (isNaN(lat) || isNaN(lon)) continue;

    const dist = calcularDistancia(userLat, userLon, lat, lon);
    if (dist < menorDist) {
      menorDist = dist;
      melhor = { ...u, distancia_metros: Math.round(dist) };
    }
  }

  return melhor;
}
