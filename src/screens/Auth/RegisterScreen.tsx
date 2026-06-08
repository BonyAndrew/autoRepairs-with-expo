import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";

import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useAuth } from "../../context/AuthContext";
import { register } from "../../services/auth.service";
import type { MainStackParamList } from "../../types/navigation";
import Card from "../../components/Card";
import Input from "../../components/Input";

type RegisterScreenNavigationProp = NativeStackNavigationProp<
    MainStackParamList,
    "Register"
>;

export default function RegisterScreen() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { signIn } = useAuth();
    const navigation = useNavigation<RegisterScreenNavigationProp>();

    async function handleRegister() {
        const user = await register(email, password, firstName, lastName);
        signIn(user);
        navigation.replace("Home");
    }

    return (
        <View style={styles.screen}>
            <Card style={styles.card}>
                <Text style={styles.title}>Inscription</Text>
                <Text style={styles.subtitle}>Créez votre compte BonyAuto.</Text>

                <Input
                    placeholder="Prénom"
                    value={firstName}
                    onChangeText={setFirstName}
                />

                <Input
                    placeholder="Nom"
                    value={lastName}
                    onChangeText={setLastName}
                />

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

                <TouchableOpacity style={styles.primaryButton} onPress={handleRegister}>
                    <Text style={styles.primaryButtonText}>Créer le compte</Text>
                </TouchableOpacity>

                <View style={styles.footerRow}>
                    <Text style={styles.footerText}>Déjà un compte ?</Text>
                    <TouchableOpacity onPress={() => navigation.replace("Login")}>
                        <Text style={styles.linkText}> Connexion</Text>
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