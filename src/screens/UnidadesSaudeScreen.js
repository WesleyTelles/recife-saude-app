import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { buscarUnidadesSaude } from '../services/dadosRecife';
import UnidadeCard from '../components/UnidadeCard';

export default function UnidadesSaudeScreen() {
  const [unidades, setUnidades] = useState([]);
  const [filtradas, setFiltradas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [busca, setBusca] = useState('');

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await buscarUnidadesSaude();
      if (dados.length === 0) {
        setErro('A API não retornou registros. Verifique sua conexão.');
      } else {
        setUnidades(dados);
        setFiltradas(dados);
      }
    } catch {
      setErro('Não foi possível carregar os dados do Portal Dados Recife.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => { carregar(); }, [carregar]);

  // Filtra a lista localmente sempre que o texto de busca muda
  useEffect(() => {
    if (!busca.trim()) {
      setFiltradas(unidades);
      return;
    }
    const termo = busca.toLowerCase();
    setFiltradas(
      unidades.filter(u =>
        (u.nome_oficial || '').toLowerCase().includes(termo) ||
        (u.bairro || '').toLowerCase().includes(termo)
      )
    );
  }, [busca, unidades]);

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#1565C0" />
        <Text style={styles.textoInfo}>Buscando unidades no Dados Recife...</Text>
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
      <View style={styles.headerContainer}>
        <Text style={styles.totalTexto}>{filtradas.length} unidades encontradas</Text>
        <TextInput
          style={styles.input}
          placeholder="Buscar por nome ou bairro..."
          placeholderTextColor="#999"
          value={busca}
          onChangeText={setBusca}
          clearButtonMode="while-editing"
        />
      </View>

      <FlatList
        data={filtradas}
        keyExtractor={(item, index) => item.uid || String(index)}
        renderItem={({ item }) => <UnidadeCard unidade={item} />}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.semResultado}>Nenhuma unidade encontrada para "{busca}".</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  headerContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  totalTexto: { fontSize: 12, color: '#888', marginBottom: 8 },
  input: {
    backgroundColor: '#F0F4F8',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 9,
    fontSize: 14,
    color: '#333',
  },
  lista: { padding: 14, paddingBottom: 32 },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#F5F7FA' },
  textoInfo: { marginTop: 12, color: '#555', textAlign: 'center' },
  textoErro: { color: '#C62828', textAlign: 'center', marginBottom: 16 },
  btn: { backgroundColor: '#1565C0', borderRadius: 8, paddingHorizontal: 24, paddingVertical: 10 },
  btnTexto: { color: '#fff', fontWeight: '600' },
  semResultado: { textAlign: 'center', color: '#888', marginTop: 40 },
});
