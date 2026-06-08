import { View, Text, StyleSheet } from "react-native";
import { Product } from "../models/Product";

export default function ProductCard({ product }: { product: Product }) {
	return (
		<View style={styles.card}>
			<Text style={styles.title}>{product.nom}</Text>
			<View style={styles.row}>
				<Text style={styles.label}>Marque</Text>
				<Text style={styles.value}>{product.marque}</Text>
			</View>
			<View style={styles.row}>
				<Text style={styles.label}>Catégorie</Text>
				<Text style={styles.value}>{product.categorie}</Text>
			</View>
			<View style={styles.row}>
				<Text style={styles.label}>Prix</Text>
				<Text style={styles.value}>{product.prix} €</Text>
			</View>
			<View style={styles.row}>
				<Text style={styles.label}>Stock</Text>
				<Text style={styles.value}>{product.stock}</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: '#FFFFFF',
		borderRadius: 20,
		padding: 16,
		marginBottom: 14,
		shadowColor: '#000',
		shadowOpacity: 0.05,
		shadowRadius: 14,
		shadowOffset: { width: 0, height: 6 },
		elevation: 4,
	},
	title: {
		fontSize: 18,
		fontWeight: '800',
		marginBottom: 8,
		color: '#0F172A',
	},
	row: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		marginBottom: 6,
	},
	label: {
		color: '#64748B',
		fontWeight: '600',
	},
	value: {
		color: '#334155',
		fontWeight: '700',
	},
});