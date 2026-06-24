import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function UnidadeCard({ unidade, onPress, destacar = false }) {
  // Campos vindos da API Dados Recife — "endereço" usa colchete por ter cedilha no nome do campo
  const nome = unidade.nome_oficial || '—';
  const bairro = unidade.bairro || '—';
  const endereco = unidade['endereço'] || '—';
  const tipo = unidade.tipo_servico || '';
  const horario = unidade.horario || '';
  const distancia = unidade.distancia_metros;

  return (
    <TouchableOpacity
      style={[styles.card, destacar && styles.cardDestacado]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {destacar && (
        <View style={styles.tag}>
          <Text style={styles.tagTexto}>Mais próxima</Text>
        </View>
      )}

      <Text style={styles.nome} numberOfLines={2}>{nome}</Text>
      {tipo ? <Text style={styles.tipo}>{tipo}</Text> : null}
      <Text style={styles.detalhe}>📍 {bairro}</Text>
      <Text style={styles.detalhe} numberOfLines={1}>{endereco}</Text>
      {horario ? <Text style={styles.detalhe}>🕐 {horario}</Text> : null}

      {distancia != null && (
        <Text style={styles.distancia}>
          {distancia < 1000 ? `${distancia} m de você` : `${(distancia / 1000).toFixed(1)} km de você`}
        </Text>
      )}
    </TouchableOpacity>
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
  cardDestacado: {
    borderLeftWidth: 4,
    borderLeftColor: '#1565C0',
    backgroundColor: '#E3F2FD',
  },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: '#1565C0',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 6,
  },
  tagTexto: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  nome: { fontSize: 15, fontWeight: '700', color: '#1A237E', marginBottom: 2 },
  tipo: { fontSize: 12, color: '#5C6BC0', marginBottom: 4, fontStyle: 'italic' },
  detalhe: { fontSize: 13, color: '#555', marginTop: 2 },
  distancia: { marginTop: 6, fontSize: 13, fontWeight: '600', color: '#2E7D32' },
});
