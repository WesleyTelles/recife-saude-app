# Recife Saúde — App

App feito em React Native (Expo) como atividade da disciplina de Desenvolvimento Mobile. A ideia é mostrar as unidades de atenção básica à saúde do Recife, pegar a localização do usuário e salvar um histórico de qual unidade estava mais perto em cada momento.

Os dados vêm do [Portal de Dados Abertos do Recife](https://dados.recife.pe.gov.br). Escolhi o dataset de unidades de saúde porque ele tem as coordenadas de cada posto/UBS, o que torna natural cruzar com a localização do usuário.

## O que o app faz

Tem três telas:

**Início** — mostra sua latitude e longitude atual e qual unidade de saúde está mais próxima de você naquele momento. Tem um botão pra salvar esse snapshot no backend.

**Unidades** — lista todas as unidades que vieram da API, com um campo de busca por nome ou bairro.

**Histórico** — mostra tudo que foi salvo no backend: quando você abriu o app, onde estava, qual unidade era a mais próxima. Dá pra remover registros e puxar pra atualizar.

## Como rodar

Você vai precisar do Node.js 18+ e do app Expo Go no celular (ou Android Studio com emulador).

```bash
git clone https://github.com/seu-usuario/recife-saude-app.git
cd recife-saude-app
npm install
```

Antes de iniciar, abre `src/services/backendApi.js` e ajusta a URL do backend:
- Emulador Android → `http://10.0.2.2:3000`
- Celular físico → o IP da sua máquina na rede, tipo `http://192.168.1.10:3000`
- Emulador iOS → `http://localhost:3000`

Com o backend rodando, é só:

```bash
npm start
```

Escaneia o QR code com o Expo Go ou pressiona `a` pra abrir no emulador Android.

## Estrutura de pastas

```
src/
├── screens/
│   ├── HomeScreen.js           # tela principal com localização e unidade mais próxima
│   ├── UnidadesSaudeScreen.js  # lista da API Dados Recife
│   └── HistoricoScreen.js      # histórico vindo do backend
├── components/
│   ├── UnidadeCard.js
│   └── HistoricoCard.js
├── services/
│   ├── dadosRecife.js          # chamadas à API + cálculo de distância (Haversine)
│   └── backendApi.js           # chamadas ao backend Express
└── navigation/
    └── AppNavigator.js
```

## Sobre a API do Dados Recife

O arquivo `src/services/dadosRecife.js` tem dois resource IDs: um pro dataset de UBS (Unidades Básicas de Saúde) e outro pro de USF (Saúde da Família). Se der erro 404 ou os dados vierem vazios, provavelmente os IDs mudaram no portal. Pra atualizar: acessa dados.recife.pe.gov.br, abre o dataset de unidades de saúde, clica no recurso e pega o ID que aparece na URL.

## Dependências principais

- `expo-location` — pra pegar as coordenadas do dispositivo
- `@react-navigation/bottom-tabs` — navegação por abas
- `axios` — requisições HTTP

O backend fica no repositório `recife-saude-backend`.
