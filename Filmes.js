import { FlatList, StyleSheet, Text, View } from 'react-native';

const filmes = [
  { id: '1', titulo: '🌸 A Culpa é das Estrelas', ano: '2014', nota: '⭐ 7.7' },
  { id: '2', titulo: '🌷 Diário de uma Paixão', ano: '2004', nota: '⭐ 7.9' },
  { id: '3', titulo: '🎀 Barbie', ano: '2023', nota: '⭐ 7.0' },
  { id: '4', titulo: '🌺 La La Land', ano: '2016', nota: '⭐ 8.0' },
  { id: '5', titulo: '🦋 Mamma Mia', ano: '2008', nota: '⭐ 6.9' },
  { id: '6', titulo: '🌸 Crepúsculo', ano: '2008', nota: '⭐ 5.2' },
];

export default function Filmes() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🎬 Filmes</Text>
      <FlatList
        data={filmes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.titulo}</Text>
            <Text style={styles.info}>📅 {item.ano}</Text>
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
  card: { backgroundColor: '#ffe4ef', padding: 14, borderRadius: 16, marginBottom: 10, borderLeftWidth: 5, borderLeftColor: '#ff69b4', shadowColor: '#ff69b4', shadowOpacity: 0.2, shadowRadius: 4, elevation: 3 },
  nome: { fontSize: 16, fontWeight: 'bold', color: '#880044' },
  info: { fontSize: 13, color: '#c06080', marginTop: 4 },
  nota: { fontSize: 13, color: '#ff69b4', marginTop: 4, fontWeight: 'bold' },
});