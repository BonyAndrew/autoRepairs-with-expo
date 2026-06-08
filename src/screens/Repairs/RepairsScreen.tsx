import { SafeAreaView, View, Text, StyleSheet, FlatList } from 'react-native';
import { useEffect, useState } from 'react';
import { repairService } from '../../services/repair.service';
import { Repair } from '../../models/Repair';

export default function RepairsScreen() {
  const [repairs, setRepairs] = useState<Repair[]>([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await repairService.getRepairs();
    setRepairs(data);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.title}>Réparations</Text>
          <Text style={styles.subtitle}>Historique et gestion des interventions</Text>
        </View>

        <Text style={styles.resultText}>{repairs.length} interventions</Text>

        <FlatList
          data={repairs}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.description}</Text>
              <Text style={styles.cardMeta}>{item.date}</Text>
            </View>
          )}
          contentContainerStyle={styles.list}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F8FF' },
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 20 },
  hero: { backgroundColor: '#1B3459', borderRadius: 24, padding: 18, marginTop: 10, marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#D8E2FF', marginBottom: 12 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between' },
  actionButton: { flex: 1, backgroundColor: '#FFFFFF', paddingVertical: 12, borderRadius: 16, alignItems: 'center', marginRight: 8 },
  actionButtonText: { color: '#1B3459', fontWeight: '700' },
  searchBox: { marginTop: 14 },
  searchInput: { backgroundColor: '#FFFFFF', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15, color: '#0F172A' },
  resultText: { marginBottom: 10, color: '#334155', fontWeight: '700', fontSize: 14 },
  list: { paddingBottom: 140 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14, marginBottom: 12 },
  cardTitle: { fontWeight: '800', color: '#0F172A' },
  cardMeta: { color: '#64748B' },
});
