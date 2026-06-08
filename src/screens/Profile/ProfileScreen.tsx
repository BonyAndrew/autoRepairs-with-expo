import {
    View,
    Text,
    StyleSheet,
    Button,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useAuth } from "../../context/AuthContext";
import type { MainStackParamList } from "../../types/navigation";

type ProfileScreenNavigationProp = NativeStackNavigationProp<
    MainStackParamList,
    "Profile"
>;

export default function ProfileScreen() {
    const navigation = useNavigation<ProfileScreenNavigationProp>();
    const { user, signOut } = useAuth();

    if (!user) {
        return (
            <View style={styles.container}>
                <Button title="Se connecter" onPress={() => navigation.replace("Login")} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.infoBox}>
                <Text style={styles.label}>Prénom :</Text>
                <Text style={styles.value}>{user.firstName}</Text>
            </View>
            <View style={styles.infoBox}>
                <Text style={styles.label}>Nom :</Text>
                <Text style={styles.value}>{user.lastName}</Text>
            </View>
            <View style={styles.infoBox}>
                <Text style={styles.label}>Email :</Text>
                <Text style={styles.value}>{user.email}</Text>
            </View>
            <View style={styles.infoBox}>
                <Text style={styles.label}>ID :</Text>
                <Text style={styles.value}>{user.id}</Text>
            </View>
            <View style={styles.infoBox}>
                <Text style={styles.label}>Token :</Text>
                <Text style={styles.value}>{user.token}</Text>
            </View>
            <Button
                title="Se déconnecter"
                onPress={() => {
                    signOut();
                    navigation.replace("Home");
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        paddingTop: 24,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
    },
    title: {
        display: 'none',
    },
    infoBox: {
        marginBottom: 16,
    },
    label: {
        color: '#555',
        marginBottom: 4,
    },
    value: {
        fontSize: 16,
        fontWeight: '500',
    },
});