import { View, Text, StyleSheet } from "react-native";
import { Tire } from "../models/Tire";

export default function TireCard({ tire }: { tire: Tire }) {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{tire.marque}</Text>
            <View style={styles.row}>
                <Text style={styles.label}>Dimensions</Text>
                <Text style={styles.value}>{tire.largeur}/{tire.hauteur} R{tire.diametre}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Saison</Text>
                <Text style={styles.value}>{tire.saison}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Prix</Text>
                <Text style={styles.value}>{tire.prix} €</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Stock</Text>
                <Text style={styles.value}>{tire.stock} pcs</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        marginBottom: 14,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
        elevation: 4,
    },
    title: {
        fontSize: 20,
        fontWeight: '800',
        marginBottom: 10,
        color: '#0F172A',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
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