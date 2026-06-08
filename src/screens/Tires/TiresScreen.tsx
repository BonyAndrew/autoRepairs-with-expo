import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";

import { getTires } from "../../services/tire.service";
import { Tire } from "../../models/Tire";
import TireCard from "../../components/TireCard";

const seasons = ["Été", "Hiver", "4 saisons"];

export default function TiresScreen() {
    const [tires, setTires] = useState<Tire[]>([]);
    const [filteredTires, setFilteredTires] = useState<Tire[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [showSearch, setShowSearch] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [selectedSeason, setSelectedSeason] = useState<string | null>(null);

    useEffect(() => {
        load();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [tires, searchQuery, selectedSeason]);

    async function load() {
        const data = await getTires();
        setTires(data);
        setFilteredTires(data);
    }

    function applyFilters() {
        let result = tires;

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter((tire) =>
                `${tire.marque} ${tire.largeur}/${tire.hauteur} R${tire.diametre}`.toLowerCase().includes(query)
            );
        }

        if (selectedSeason) {
            result = result.filter((tire) => tire.saison === selectedSeason);
        }

        setFilteredTires(result);
    }

    function toggleSeason(season: string) {
        setSelectedSeason((current) => (current === season ? null : season));
    }

    return (
        <SafeAreaView style={styles.safe} edges={["left", "right", "bottom"]}>
            <View style={styles.container}>
                <View style={styles.hero}>
                    <Text style={styles.title}>Pneumatiques</Text>
                    <Text style={styles.subtitle}>Trouvez le pneu idéal et filtrez par saison rapidement.</Text>

                    <View style={styles.actionRow}>
                        <TouchableOpacity style={styles.actionButton} onPress={() => setShowSearch((value) => !value)}>
                            <Text style={styles.actionButtonText}>Recherche</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton} onPress={() => setShowFilters((value) => !value)}>
                            <Text style={styles.actionButtonText}>Filtres</Text>
                        </TouchableOpacity>
                    </View>

                    {showSearch && (
                        <View style={styles.searchBox}>
                            <TextInput
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                placeholder="Marque, dimensions ou saison"
                                placeholderTextColor="#94A3B8"
                                style={styles.searchInput}
                            />
                        </View>
                    )}

                    {showFilters && (
                        <View style={styles.filterBox}>
                            <Text style={styles.filterLabel}>Saison</Text>
                            <View style={styles.filterRow}>
                                {seasons.map((season) => (
                                    <TouchableOpacity
                                        key={season}
                                        style={[styles.filterChip, selectedSeason === season && styles.filterChipActive]}
                                        onPress={() => toggleSeason(season)}
                                    >
                                        <Text style={[styles.filterChipText, selectedSeason === season && styles.filterChipTextActive]}>
                                            {season}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    )}
                </View>

                <Text style={styles.resultText}>{filteredTires.length} résultats</Text>

                <FlatList
                    data={filteredTires}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => <TireCard tire={item} />}
                    contentContainerStyle={styles.list}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#F6F8FF',
    },
    container: {
        flex: 1,
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    hero: {
        backgroundColor: '#1B3459',
        borderRadius: 24,
        padding: 18,
        marginTop: 10,
        marginBottom: 12,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        color: '#D8E2FF',
        lineHeight: 22,
        marginBottom: 16,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    actionButton: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingVertical: 12,
        borderRadius: 16,
        alignItems: 'center',
        marginRight: 8,
    },
    actionButtonText: {
        color: '#1B3459',
        fontWeight: '700',
    },
    searchBox: {
        marginTop: 14,
    },
    searchInput: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 15,
        color: '#0F172A',
    },
    filterBox: {
        marginTop: 14,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 14,
    },
    filterLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: '#334155',
        marginBottom: 10,
    },
    filterRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    filterChip: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 999,
        backgroundColor: '#E2E8F0',
        marginRight: 10,
        marginBottom: 10,
    },
    filterChipActive: {
        backgroundColor: '#1B3459',
    },
    filterChipText: {
        color: '#334155',
        fontWeight: '600',
    },
    filterChipTextActive: {
        color: '#FFFFFF',
    },
    resultText: {
        marginBottom: 10,
        color: '#334155',
        fontWeight: '700',
        fontSize: 14,
    },
    list: {
        paddingBottom: 140,
    },
});