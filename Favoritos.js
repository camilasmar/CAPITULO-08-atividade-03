import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const inicial = [
  { id: '1', titulo: '🎀 Barbie', tipo: '🎬 Filme' },
  { id: '2', titulo: '🌸 Bridgerton', tipo: '📺 Série' },
  { id: '3', titulo: '🌷 Diário de uma Paixão', tipo: '🎬 Filme' },
  { id: '4', titulo: '💕 Gilmore Girls', tipo: '📺 Série' },
];

export default function Favoritos() {
  const [favoritos, setFavoritos] = useState(inicial);

  const remover = (id) => {
    setFavoritos(favoritos.filter((item) => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>💖 Favoritos</Text>
      {favoritos.length === 0 ? (
        <Text style={styles.vazio}>Nenhum favorito ainda! 🌸</Text>
      ) : (
        <FlatList
          data={favoritos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View>
                <Text style={styles.nome}>{item.titulo}</Text>
                <Text style={styles.tipo}>{item.tipo}</Text>
              </View>
              <TouchableOpacity onPress={() => remover(item.id)} style={styles.botao}>
                <Text style={styles.botaoTexto}>💔 Remover</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff0f5', padding: 16 },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#d63384', marginBottom: 16, textAlign: 'center' },
  vazio: { color: '#c06080', textAlign: 'center', marginTop: 40, fontSize: 16 },
  card: { backgroundColor: '#ffe4ef', padding: 14, borderRadius: 16, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderLeftWidth: 5, borderLeftColor: '#ff69b4' },
  nome: { fontSize: 15, fontWeight: 'bold', color: '#880044' },
  tipo: { fontSize: 13, color: '#c06080', marginTop: 4 },
  botao: { backgroundColor: '#ff69b4', padding: 8, borderRadius: 10 },
  botaoTexto: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
});