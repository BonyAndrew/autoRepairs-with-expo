import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    LayoutAnimation,
    Platform,
    UIManager,
    TextInput,
    KeyboardAvoidingView,
    Platform as RNPlatform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { login, register } from "../../services/auth.service";

const services = [
    {
        title: "Entretien",
        subtitle: "Révisions, vidanges et diagnostics.",
    },
    {
        title: "Pneumatiques",
        subtitle: "Montage, équilibrage et remplacement.",
    },
    {
        title: "Batteries",
        subtitle: "Tests et remplacement rapides.",
    },
    {
        title: "Réparations",
        subtitle: "Freins, moteur et contrôle général.",
    },
];

const highlights = [
    {
        title: "Devis en 24h",
        description: "Recevez une estimation rapide et transparente.",
    },
    {
        title: "Suivi personnalisé",
        description: "Notre équipe vous accompagne tout au long de l’intervention.",
    },
];

export default function HomeScreen() {
    const [showAllServices, setShowAllServices] = useState(false);
    const [showAuth, setShowAuth] = useState(false);
    const [authMode, setAuthMode] = useState<'login'|'register'>('login');

    const { signIn } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    useEffect(() => {
        if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
            UIManager.setLayoutAnimationEnabledExperimental(true);
        }
    }, []);

    const toggleServices = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setShowAllServices((value) => !value);
    };

    return (
        <SafeAreaView style={styles.safe} edges={["left", "right", "bottom"]}>
            <ScrollView
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.hero}>
                    <Text style={styles.title}>BonyAutoRepairs</Text>
                    <Text style={styles.subtitle}>
                        Entretien auto moderne, service rapide et conseils pro.
                    </Text>
                    <View style={styles.badges}>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Rapide</Text>
                        </View>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Fiable</Text>
                        </View>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Local</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.promoCard}>
                    <Text style={styles.promoTitle}>Contrôle gratuit</Text>
                    <Text style={styles.promoText}>
                        Profitez d’un premier diagnostic offert pour votre véhicule.
                    </Text>
                    <TouchableOpacity style={styles.promoButton} onPress={() => setShowAuth(true)}>
                        <Text style={styles.promoButtonText}>Réserver maintenant</Text>
                    </TouchableOpacity>

                    {showAuth && (
                        <KeyboardAvoidingView behavior={RNPlatform.OS === 'ios' ? 'padding' : 'height'}>
                            <View style={styles.authCard}>
                                <View style={styles.authHeader}>
                                    <TouchableOpacity onPress={() => setAuthMode('login')} style={[styles.authTab, authMode === 'login' && styles.authTabActive]}>
                                        <Text style={[styles.authTabText, authMode === 'login' && styles.authTabTextActive]}>Connexion</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => setAuthMode('register')} style={[styles.authTab, authMode === 'register' && styles.authTabActive]}>
                                        <Text style={[styles.authTabText, authMode === 'register' && styles.authTabTextActive]}>Inscription</Text>
                                    </TouchableOpacity>
                                </View>

                                {authMode === 'login' ? (
                                    <View>
                                        <Text style={styles.welcome}>Bienvenue — Connectez-vous pour réserver</Text>
                                        <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
                                        <TextInput placeholder="Mot de passe" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
                                        <TouchableOpacity style={styles.authButton} onPress={async () => {
                                            const user = await login(email, password);
                                            signIn(user);
                                            setShowAuth(false);
                                        }}>
                                            <Text style={styles.authButtonText}>Se connecter</Text>
                                        </TouchableOpacity>
                                    </View>
                                ) : (
                                    <View>
                                        <Text style={styles.welcome}>Rejoignez-nous — créez un compte pour réserver</Text>
                                        <TextInput placeholder="Prénom" value={firstName} onChangeText={setFirstName} style={styles.input} />
                                        <TextInput placeholder="Nom" value={lastName} onChangeText={setLastName} style={styles.input} />
                                        <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
                                        <TextInput placeholder="Mot de passe" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
                                        <TouchableOpacity style={styles.authButton} onPress={async () => {
                                            const user = await register(email, password, firstName, lastName);
                                            signIn(user);
                                            setShowAuth(false);
                                        }}>
                                            <Text style={styles.authButtonText}>S'inscrire</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}

                                <TouchableOpacity onPress={() => setShowAuth(false)} style={styles.authClose}>
                                    <Text style={styles.authCloseText}>Fermer</Text>
                                </TouchableOpacity>
                            </View>
                        </KeyboardAvoidingView>
                    )}
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Nos services</Text>
                    <TouchableOpacity onPress={toggleServices}>
                        <Text style={styles.sectionLink}>
                            {showAllServices ? 'Voir moins' : 'Voir tout'}
                        </Text>
                    </TouchableOpacity>
                </View>

                {showAllServices ? (
                    <View style={styles.servicesList}>
                        {services.map((service) => (
                            <View key={service.title} style={styles.cardFull}>
                                <Text style={styles.cardTitle}>{service.title}</Text>
                                <Text style={styles.cardText}>{service.subtitle}</Text>
                            </View>
                        ))}
                    </View>
                ) : (
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.horizontalList}
                    >
                        {services.map((service) => (
                            <View key={service.title} style={styles.card}>
                                <Text style={styles.cardTitle}>{service.title}</Text>
                                <Text style={styles.cardText}>{service.subtitle}</Text>
                            </View>
                        ))}
                    </ScrollView>
                )}

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Pourquoi choisir BonyAutoRepairs ?</Text>
                    {highlights.map((item) => (
                        <View key={item.title} style={styles.highlightCard}>
                            <Text style={styles.highlightTitle}>{item.title}</Text>
                            <Text style={styles.highlightText}>{item.description}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#F6F8FF',
    },
    container: {
        paddingTop: 0,
        paddingHorizontal: 14,
        paddingBottom: 20,
    },
    hero: {
        backgroundColor: '#1B3459',
        borderRadius: 24,
        padding: 16,
        marginBottom: 10,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#D8E2FF',
        lineHeight: 24,
        marginBottom: 18,
    },
    badges: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    badge: {
        backgroundColor: 'rgba(255,255,255,0.12)',
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 999,
        marginRight: 8,
        marginBottom: 8,
    },
    badgeText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    promoCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        padding: 22,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 8 },
        elevation: 5,
    },
    promoTitle: {
        fontSize: 20,
        fontWeight: '800',
        marginBottom: 10,
    },
    promoText: {
        fontSize: 15,
        color: '#5D6B87',
        lineHeight: 22,
        marginBottom: 18,
    },
    promoButton: {
        backgroundColor: '#1B3459',
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
    },
    promoButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
    },
    sectionLink: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1B3459',
    },
    horizontalList: {
        paddingHorizontal: 2,
        marginBottom: 24,
    },
    servicesList: {
        marginBottom: 20,
    },
    card: {
        width: 220,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        marginRight: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 4,
    },
    cardFull: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 4,
    },
    cardTitle: {
        fontSize: 17,
        fontWeight: '800',
        marginBottom: 8,
    },
    cardText: {
        fontSize: 14,
        color: '#5D6B87',
        lineHeight: 20,
    },
    section: {
        marginBottom: 8,
    },
    highlightCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        marginBottom: 14,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
        elevation: 3,
    },
    highlightTitle: {
        fontSize: 16,
        fontWeight: '800',
        marginBottom: 8,
    },
    highlightText: {
        fontSize: 14,
        color: '#5D6B87',
        lineHeight: 21,
    },
    /* Auth card styles */
    authCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginTop: 14,
        shadowColor: '#000',
        shadowOpacity: 0.04,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 4,
    },
    authHeader: {
        flexDirection: 'row',
        marginBottom: 12,
        backgroundColor: '#F1F5F9',
        borderRadius: 12,
        padding: 4,
    },
    authTab: {
        flex: 1,
        paddingVertical: 8,
        alignItems: 'center',
        borderRadius: 10,
    },
    authTabActive: {
        backgroundColor: '#1B3459',
    },
    authTabText: {
        color: '#334155',
        fontWeight: '700',
    },
    authTabTextActive: {
        color: '#FFFFFF',
    },
    welcome: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: 10,
    },
    input: {
        backgroundColor: '#F8FAFC',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 10,
        marginBottom: 10,
    },
    authButton: {
        backgroundColor: '#1B3459',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 6,
    },
    authButtonText: {
        color: '#FFFFFF',
        fontWeight: '800',
    },
    authClose: {
        marginTop: 10,
        alignItems: 'center',
    },
    authCloseText: {
        color: '#64748B',
    },
});