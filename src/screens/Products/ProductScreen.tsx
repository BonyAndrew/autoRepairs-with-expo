import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";

import { getProducts } from "../../services/product.service";
import { Product } from "../../models/Product";
import ProductCard from "../../components/ProductCard";

export default function ProductsScreen() {
	const [products, setProducts] = useState<Product[]>([]);
	const [filtered, setFiltered] = useState<Product[]>([]);
	const [searchQuery, setSearchQuery] = useState("");
	const [showSearch, setShowSearch] = useState(false);
	const [showFilters, setShowFilters] = useState(false);
	const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

	useEffect(() => {
		load();
	}, []);

	useEffect(() => {
		applyFilters();
	}, [products, searchQuery, selectedCategory]);

	async function load() {
		const data = await getProducts();
		setProducts(data);
		setFiltered(data);
	}

	function applyFilters() {
		let result = products;

		if (searchQuery.trim()) {
			const q = searchQuery.toLowerCase();
			result = result.filter((p) => `${p.nom} ${p.marque} ${p.categorie}`.toLowerCase().includes(q));
		}

		if (selectedCategory) {
			result = result.filter((p) => p.categorie === selectedCategory);
		}

		setFiltered(result);
	}

	const categories = Array.from(new Set(products.map((p) => p.categorie)));

	return (
		<SafeAreaView style={styles.safe} edges={["left", "right", "bottom"]}>
			<View style={styles.container}>
				<View style={styles.hero}>
					<Text style={styles.title}>Produits</Text>
					<Text style={styles.subtitle}>Parcourez les pièces et composants disponibles.</Text>
					<View style={styles.actionRow}>
						<TouchableOpacity style={styles.actionButton} onPress={() => setShowSearch((v) => !v)}>
							<Text style={styles.actionButtonText}>Recherche</Text>
						</TouchableOpacity>
						<TouchableOpacity style={styles.actionButton} onPress={() => setShowFilters((v) => !v)}>
							<Text style={styles.actionButtonText}>Filtres</Text>
						</TouchableOpacity>
					</View>

					{showSearch && (
						<View style={styles.searchBox}>
							<TextInput value={searchQuery} onChangeText={setSearchQuery} placeholder="Nom, marque, catégorie" placeholderTextColor="#94A3B8" style={styles.searchInput} />
						</View>
					)}

					{showFilters && (
						<View style={styles.filterBox}>
							<Text style={styles.filterLabel}>Catégorie</Text>
							<View style={styles.filterRow}>
								{categories.map((c) => (
									<TouchableOpacity key={c} style={[styles.filterChip, selectedCategory === c && styles.filterChipActive]} onPress={() => setSelectedCategory((cur) => (cur === c ? null : c))}>
										<Text style={[styles.filterChipText, selectedCategory === c && styles.filterChipTextActive]}>{c}</Text>
									</TouchableOpacity>
								))}
							</View>
						</View>
					)}
				</View>

				<Text style={styles.resultText}>{filtered.length} produits</Text>

				<FlatList data={filtered} keyExtractor={(i) => i.id.toString()} renderItem={({ item }) => <ProductCard product={item} />} contentContainerStyle={styles.list} />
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
	filterBox: { marginTop: 14, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 14 },
	filterLabel: { fontSize: 14, fontWeight: '700', color: '#334155', marginBottom: 10 },
	filterRow: { flexDirection: 'row', flexWrap: 'wrap' },
	filterChip: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 999, backgroundColor: '#E2E8F0', marginRight: 10, marginBottom: 10 },
	filterChipActive: { backgroundColor: '#1B3459' },
	filterChipText: { color: '#334155', fontWeight: '600' },
	filterChipTextActive: { color: '#FFFFFF' },
	resultText: { marginBottom: 10, color: '#334155', fontWeight: '700', fontSize: 14 },
	list: { paddingBottom: 140 },
});