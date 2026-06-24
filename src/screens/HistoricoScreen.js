import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { buscarHistorico, removerLocalizacao } from '../services/backendApi';
import HistoricoCard from '../components/HistoricoCard';

export default function HistoricoScreen() {
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const resultado = await buscarHistorico();
      setRegistros(resultado.dados || []);
    } catch {
      setErro('Não foi possível conectar ao backend. Verifique se o servidor está rodando.');
    } finally {
      setCarregando(false);
    }
  }, []);

  // Recarrega os dados toda vez que o usuário navega para esta tela
  useFocusEffect(
    useCallback(() => { carregar(); }, [carregar])
  );

  const handleRemover = (id) => {
    Alert.alert('Remover registro', 'Deseja remover este registro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          try {
            await removerLocalizacao(id);
            setRegistros(prev => prev.filter(r => r.id !== id));
          } catch {
            Alert.alert('Erro', 'Não foi possível remover o registro.');
          }
        },
      },
    ]);
  };

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#1565C0" />
        <Text style={styles.textoInfo}>Carregando histórico...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.textoErro}>{erro}</Text>
        <TouchableOpacity style={styles.btn} onPress={carregar}>
          <Text style={styles.btnTexto}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={registros}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => <HistoricoCard registro={item} onRemover={handleRemover} />}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <Text style={styles.headerTexto}>
            {registros.length === 0 ? 'Nenhum registro ainda.' : `${registros.length} registro(s) salvo(s)`}
          </Text>
        }
        ListEmptyComponent={
          <View style={styles.vazio}>
            <Text style={styles.vazioPrimario}>Nenhuma localização salva</Text>
            <Text style={styles.vazioSecundario}>Vá à aba Início e toque em "Salvar no Histórico".</Text>
          </View>
        }
        onRefresh={carregar}
        refreshing={carregando}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  lista: { padding: 14, paddingBottom: 32 },
  headerTexto: { fontSize: 12, color: '#888', marginBottom: 10 },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#F5F7FA' },
  textoInfo: { marginTop: 12, color: '#555', textAlign: 'center' },
  textoErro: { color: '#C62828', textAlign: 'center', marginBottom: 16, lineHeight: 20 },
  btn: { backgroundColor: '#1565C0', borderRadius: 8, paddingHorizontal: 24, paddingVertical: 10 },
  btnTexto: { color: '#fff', fontWeight: '600' },
  vazio: { alignItems: 'center', marginTop: 60 },
  vazioPrimario: { fontSize: 16, fontWeight: '600', color: '#555', marginBottom: 8 },
  vazioSecundario: { fontSize: 13, color: '#888', textAlign: 'center' },
});
