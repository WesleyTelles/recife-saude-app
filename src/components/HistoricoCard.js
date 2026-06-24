import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function HistoricoCard({ registro, onRemover }) {
  const distancia = registro.distancia_metros;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.data}>{registro.criado_em}</Text>
        <TouchableOpacity onPress={() => onRemover(registro.id)} style={styles.btnRemover}>
          <Text style={styles.btnRemoverTexto}>✕</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.nome}>{registro.unidade_nome || 'Unidade não registrada'}</Text>

      {registro.unidade_bairro ? <Text style={styles.detalhe}>📍 {registro.unidade_bairro}</Text> : null}
      {registro.unidade_endereco ? <Text style={styles.detalhe}>{registro.unidade_endereco}</Text> : null}

      {distancia != null && (
        <Text style={styles.distancia}>
          {distancia < 1000 ? `${distancia} m` : `${(distancia / 1000).toFixed(1)} km`} da unidade
        </Text>
      )}

      <Text style={styles.coords}>
        {parseFloat(registro.latitude).toFixed(5)}, {parseFloat(registro.longitude).toFixed(5)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  data: { fontSize: 11, color: '#888' },
  btnRemover: { padding: 4 },
  btnRemoverTexto: { color: '#E53935', fontWeight: 'bold', fontSize: 14 },
  nome: { fontSize: 15, fontWeight: '700', color: '#1A237E', marginBottom: 4 },
  detalhe: { fontSize: 13, color: '#555', marginTop: 2 },
  distancia: { marginTop: 6, fontSize: 13, fontWeight: '600', color: '#2E7D32' },
  coords: { marginTop: 6, fontSize: 11, color: '#999', fontFamily: 'monospace' },
});
