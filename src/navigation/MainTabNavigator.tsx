import { createNativeStackNavigator }
    from "@react-navigation/native-stack";

import { useState, useRef } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    TouchableWithoutFeedback,
} from "react-native";

import { useAuth } from "../context/AuthContext";
import HomeScreen
    from "../screens/Home/HomeScreen";

import CarsScreen
    from "../screens/Cars/CarsScreen";

import TiresScreen
    from "../screens/Tires/TiresScreen";

import QuoteScreen
    from "../screens/Quotes/QuoteScreen";

import RepairsScreen
    from "../screens/Repairs/RepairsScreen";

import ProfileScreen
    from "../screens/Profile/ProfileScreen";

import LoginScreen
    from "../screens/Auth/LoginScreen";

import RegisterScreen
    from "../screens/Auth/RegisterScreen";

import { MainStackParamList }
    from "../types/navigation";

import ProductNavigator
from "./ProductNavigator";

const Stack =
    createNativeStackNavigator<MainStackParamList>();

function MenuOverlay({
    visible,
    onClose,
    navigation,
}: {
    visible: boolean;
    onClose: () => void;
    navigation: any;
}) {
    const { user, signOut } = useAuth();

    if (!visible || !navigation) {
        return null;
    }

    const menuItems = [
        { label: "Accueil", route: "Home" },
        { label: "Voitures", route: "Cars" },
        { label: "Pneus", route: "Tires" },
        { label: "Devis", route: "Quotes" },
        { label: "Produits", route: "Products" },
        { label: "Réparations", route: "Repairs" },
        ...(user ? [{ label: "Profil", route: "Profile" }] : []),
        ...(user ? [{ label: "Se déconnecter", route: "Logout" }] : []),
    ];

    const handlePress = (route: string) => {
        onClose();
        if (route === "Logout") {
            signOut();
            navigation.navigate("Home");
            return;
        }
        navigation.navigate(route as keyof MainStackParamList);
    };

    return (
        <TouchableWithoutFeedback onPress={onClose}>
            <View style={styles.overlay}>
                <View style={styles.menuBox}>
                    <Text style={styles.menuTitle}>Menu</Text>
                    <ScrollView>
                        {menuItems.map((item) => (
                            <TouchableOpacity
                                key={item.label}
                                style={styles.menuItem}
                                onPress={() => handlePress(item.route)}
                            >
                                <Text style={styles.menuItemText}>{item.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            </View>
        </TouchableWithoutFeedback>
    );
}

export default function MainTabNavigator() {
    const { user } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const navigationRef = useRef<any>(null);

    return (
        <View style={styles.wrapper}>
            <Stack.Navigator
                initialRouteName="Home"
                screenOptions={({ navigation }) => {
                    navigationRef.current = navigation;
                    return {
                        headerRight: () => (
                            <View style={styles.headerRightRow}>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate(user ? 'Profile' : 'Login')}
                                    style={styles.headerIconButton}
                                >
                                    <Text style={styles.headerIconText}>👤</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => setMenuOpen((value) => !value)}
                                    style={[styles.headerIconButton, styles.menuButton]}
                                >
                                    <Text style={styles.headerIconText}>⋯</Text>
                                </TouchableOpacity>
                            </View>
                        ),
                        headerRightContainerStyle: {
                            paddingRight: 12,
                        },
                        headerTitle: '',
                        headerTitleAlign: 'center',
                        headerBackTitleVisible: false,
                        headerBackTitle: '',
                        headerShadowVisible: false,
                    };
                }}
            >
                <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                    options={{ title: 'Accueil' }}
                />
                <Stack.Screen
                    name="Cars"
                    component={CarsScreen}
                    options={{ title: 'Voitures' }}
                />
                <Stack.Screen
                    name="Tires"
                    component={TiresScreen}
                    options={{ title: 'Pneus' }}
                />
                <Stack.Screen
                    name="Quotes"
                    component={QuoteScreen}
                    options={{ title: 'Devis' }}
                />
                <Stack.Screen
                    name="Products"
                    component={ProductNavigator}
                    options={{ title: 'Produits' }}
                />
                <Stack.Screen
                    name="Repairs"
                    component={RepairsScreen}
                    options={{ title: 'Réparations' }}
                />
                <Stack.Screen
                    name="Profile"
                    component={ProfileScreen}
                    options={{ title: 'Profil' }}
                />
                <Stack.Screen
                    name="Login"
                    component={LoginScreen}
                    options={{ title: 'Connexion', headerRight: () => null }}
                />
                <Stack.Screen
                    name="Register"
                    component={RegisterScreen}
                    options={{ title: 'Inscription', headerRight: () => null }}
                />
            </Stack.Navigator>
            <MenuOverlay
                visible={menuOpen}
                onClose={() => setMenuOpen(false)}
                navigation={navigationRef.current}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        position: 'relative',
    },
    headerIconButton: {
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 122, 255, 0.12)',
        borderRadius: 12,
    },
    headerIconText: {
        color: '#1B3B72',
        fontSize: 20,
        fontWeight: '700',
    },
    headerRightRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuButton: {
        marginLeft: 10,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'flex-start',
        alignItems: 'flex-end',
        paddingTop: 80,
        paddingRight: 12,
        zIndex: 999,
    },
    menuBox: {
        width: 220,
        backgroundColor: '#fff',
        borderRadius: 14,
        paddingVertical: 10,
        paddingHorizontal: 12,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 10,
    },
    menuTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 12,
    },
    menuItem: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    menuItemText: {
        fontSize: 16,
    },
});