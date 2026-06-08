import { SafeAreaView, View, Text, StyleSheet, FlatList } from "react-native";
import { useEffect, useState } from "react";
import { getQuotes } from "../../services/quote.service";
import { Quote } from "../../models/Quote";
import QuoteCard from "../../components/QuoteCard";

export default function QuoteScreen() {
	const [quotes, setQuotes] = useState<Quote[]>([]);

	useEffect(() => {
		load();
	}, []);

	async function load() {
		const data = await getQuotes();
		setQuotes(data);
	}

	return (
		<SafeAreaView style={styles.safe}>
			<View style={styles.container}>
				<View style={styles.hero}>
					<Text style={styles.title}>Devis</Text>
					<Text style={styles.subtitle}>Historique et gestion des devis</Text>
				</View>

				<Text style={styles.resultText}>{quotes.length} devis</Text>

				<FlatList data={quotes} keyExtractor={(i) => i.id} renderItem={({ item }) => <QuoteCard quote={item} />} contentContainerStyle={styles.list} />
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
	resultText: { marginBottom: 10, color: '#334155', fontWeight: '700', fontSize: 14 },
	list: { paddingBottom: 140 },
});