import { View, Text, StyleSheet } from "react-native";
import { Quote } from "../models/Quote";

export default function QuoteCard({ quote }: { quote: Quote }) {
    return (
        <View style={styles.card}>
            <View style={styles.row}>
                <Text style={styles.id}>{quote.id}</Text>
                <Text style={styles.amount}>{quote.amount.toFixed(2)} €</Text>
            </View>
            <Text style={styles.date}>{quote.date}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 14,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.04,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 3,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    id: { fontWeight: '800', color: '#0F172A' },
    amount: { fontWeight: '800', color: '#1B3459' },
    date: { color: '#64748B' },
});
