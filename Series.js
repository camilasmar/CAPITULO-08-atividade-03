import { FlatList, StyleSheet, Text, View } from 'react-native';

const series = [
  { id: '1', titulo: '🌸 Bridgerton', temporadas: '3', nota: '⭐ 7.3' },
  { id: '2', titulo: '🎀 Emily em Paris', temporadas: '4', nota: '⭐ 7.2' },
  { id: '3', titulo: '🦋 Gossip Girl', temporadas: '6', nota: '⭐ 7.4' },
  { id: '4', titulo: '🌷 Sex and the City', temporadas: '6', nota: '⭐ 7.0' },
  { id: '5', titulo: '🌺 Virgin River', temporadas: '5', nota: '⭐ 7.4' },
  { id: '6', titulo: '💕 Gilmore Girls', temporadas: '7', nota: '⭐ 8.2' },
];

export default function Series() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📺 Séries</Text>
      <FlatList
        data={series}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.titulo}</Text>
            <Text style={styles.info}>🎞️ Temporadas: {item.temporadas}</Text>
            <Text style={styles.nota}>{item.nota}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff0f5', padding: 16 },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#d63384', marginBottom: 16, textAlign: 'center' },
  card: { backgroundColor: '#ffe4ef', padding: 14, borderRadius: 16, marginBottom: 10, borderLeftWidth: 5, borderLeftColor: '#ffb6c1', shadowColor: '#ff69b4', shadowOpacity: 0.2, shadowRadius: 4, elevation: 3 },
  nome: { fontSize: 16, fontWeight: 'bold', color: '#880044' },
  info: { fontSize: 13, color: '#c06080', marginTop: 4 },
  nota: { fontSize: 13, color: '#ff69b4', marginTop: 4, fontWeight: 'bold' },
});