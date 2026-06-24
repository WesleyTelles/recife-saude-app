import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import * as Location from 'expo-location';
import { buscarUnidadesSaude, encontrarMaisProxima } from '../services/dadosRecife';
import { salvarLocalizacao } from '../services/backendApi';
import UnidadeCard from '../components/UnidadeCard';

export default function HomeScreen() {
  const [localizacao, setLocalizacao] = useState(null);
  const [maisProxima, setMaisProxima] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState(null);

  const inicializar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      // 1. Pede permissão de localização ao sistema operacional
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErro('Permissão de localização negada. Habilite nas configurações do dispositivo.');
        return;
      }

      // 2. Obtém as coordenadas do dispositivo com alta precisão (GPS)
      const posicao = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setLocalizacao(posicao.coords);

      // 3. Busca as unidades de saúde na API do Dados Recife e encontra a mais próxima
      const unidades = await buscarUnidadesSaude();
      const proxima = encontrarMaisProxima(unidades, posicao.coords.latitude, posicao.coords.longitude);
      setMaisProxima(proxima);
    } catch {
      setErro('Não foi possível obter a localização. Verifique as permissões do app.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => { inicializar(); }, [inicializar]);

  // Envia a localização atual + unidade mais próxima para o backend Node.js
  const handleSalvar = async () => {
    if (!localizacao || !maisProxima) return;
    setSalvando(true);
    try {
      await salvarLocalizacao({
        latitude: localizacao.latitude,
        longitude: localizacao.longitude,
        unidade_nome: maisProxima.nome_oficial || '',
        unidade_endereco: maisProxima['endereço'] || '',
        unidade_bairro: maisProxima.bairro || '',
        distancia_metros: maisProxima.distancia_metros,
      });
      Alert.alert('Sucesso', 'Localização salva no histórico!');
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar. Verifique se o servidor está rodando.');
    } finally {
      setSalvando(false);
    }
  };

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#1565C0" />
        <Text style={styles.textoInfo}>Obtendo sua localização...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.textoErro}>{erro}</Text>
        <TouchableOpacity style={styles.btn} onPress={inicializar}>
          <Text style={styles.btnTexto}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>Sua Localização</Text>

      {localizacao && (
        <View style={styles.cardLocalizacao}>
          <Text style={styles.label}>Latitude</Text>
          <Text style={styles.coordValor}>{localizacao.latitude.toFixed(6)}</Text>
          <Text style={styles.label}>Longitude</Text>
          <Text style={styles.coordValor}>{localizacao.longitude.toFixed(6)}</Text>
          {localizacao.accuracy && (
            <Text style={styles.precisao}>Precisão: ±{Math.round(localizacao.accuracy)} m</Text>
          )}
        </View>
      )}

      <Text style={styles.titulo}>Unidade de Saúde Mais Próxima</Text>

      {maisProxima ? (
        <UnidadeCard unidade={maisProxima} destacar />
      ) : (
        <Text style={styles.textoInfo}>Nenhuma unidade encontrada com coordenadas válidas.</Text>
      )}

      <TouchableOpacity
        style={[styles.btn, styles.btnSalvar, salvando && styles.btnDesabilitado]}
        onPress={handleSalvar}
        disabled={salvando}
      >
        {salvando
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.btnTexto}>Salvar no Histórico</Text>
        }
      </TouchableOpacity>

      <TouchableOpacity style={styles.btnOutline} onPress={inicializar}>
        <Text style={styles.btnOutlineTexto}>Atualizar Localização</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  conteudo: { padding: 16, paddingBottom: 32 },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#F5F7FA' },
  titulo: { fontSize: 16, fontWeight: '700', color: '#1A237E', marginBottom: 10, marginTop: 8 },
  label: { fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5 },
  coordValor: { fontSize: 18, fontWeight: '700', color: '#1565C0', marginBottom: 6 },
  precisao: { fontSize: 12, color: '#888', marginTop: 4 },
  cardLocalizacao: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 16, elevation: 2 },
  textoInfo: { marginTop: 12, color: '#555', textAlign: 'center', fontSize: 14 },
  textoErro: { color: '#C62828', textAlign: 'center', fontSize: 14, marginBottom: 16 },
  btn: { borderRadius: 10, padding: 14, alignItems: 'center', marginTop: 16 },
  btnSalvar: { backgroundColor: '#1565C0' },
  btnDesabilitado: { backgroundColor: '#90A4AE' },
  btnTexto: { color: '#fff', fontWeight: '700', fontSize: 15 },
  btnOutline: { borderWidth: 2, borderColor: '#1565C0', borderRadius: 10, padding: 12, alignItems: 'center', marginTop: 10 },
  btnOutlineTexto: { color: '#1565C0', fontWeight: '600', fontSize: 14 },
});
