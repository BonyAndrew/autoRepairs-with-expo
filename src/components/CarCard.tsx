import { View, Text, StyleSheet } from "react-native";
import { Car } from "../models/Car";

export default function CarCard({ car }: { car: Car }) {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{car.marque} {car.modele}</Text>
            <View style={styles.row}>
                <Text style={styles.label}>Année :</Text>
                <Text style={styles.value}>{car.annee}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Carburant :</Text>
                <Text style={styles.value}>{car.carburant}</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Prix :</Text>
                <Text style={styles.value}>{car.prix} €</Text>
            </View>
            <View style={styles.row}>
                <Text style={styles.label}>Km :</Text>
                <Text style={styles.value}>{car.kilometrage.toLocaleString()}</Text>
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