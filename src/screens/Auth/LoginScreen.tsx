import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";

import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { login } from "../../services/auth.service";
import { useAuth } from "../../context/AuthContext";
import type { MainStackParamList } from "../../types/navigation";
import Card from "../../components/Card";
import Input from "../../components/Input";

type LoginScreenNavigationProp = NativeStackNavigationProp<
    MainStackParamList,
    "Login"
>;

export default function LoginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { signIn } = useAuth();
    const navigation = useNavigation<LoginScreenNavigationProp>();

    async function handleLogin() {
        const user = await login(email, password);
        signIn(user);
        navigation.replace("Home");
    }

    return (
        <View style={styles.screen}>
            <Card style={styles.card}>
                <Text style={styles.title}>Connexion</Text>
                <Text style={styles.subtitle}>Accédez à votre espace BonyAuto.</Text>

                <Input
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Input
                    placeholder="Mot de passe"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
                    <Text style={styles.primaryButtonText}>Se connecter</Text>
                </TouchableOpacity>

                <View style={styles.footerRow}>
                    <Text style={styles.footerText}>Pas encore de compte ?</Text>
                    <TouchableOpacity onPress={() => navigation.replace("Register")}>
                        <Text style={styles.linkText}> Inscription</Text>
                    </TouchableOpacity>
                </View>
            </Card>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 40,
        backgroundColor: '#F4F7FF',
    },
    card: {
        padding: 24,
        borderRadius: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 8,
        color: '#0F172A',
    },
    subtitle: {
        fontSize: 15,
        color: '#64748B',
        marginBottom: 24,
        lineHeight: 22,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 15,
        borderRadius: 8,
    },
    link: {
        marginTop: 16,
        alignItems: 'center',
    },
    linkText: {
        color: '#1B3459',
        fontWeight: '700',
    },
    primaryButton: {
        backgroundColor: '#1B3459',
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 16,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 16,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 18,
    },
    footerText: {
        color: '#475569',
    },
});