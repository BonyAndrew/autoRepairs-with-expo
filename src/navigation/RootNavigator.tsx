import { NavigationContainer }
from "@react-navigation/native";

import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import MainTabNavigator
from "./MainTabNavigator";

export default function RootNavigator(){

    return(

        <NavigationContainer>
            <SafeAreaView style={styles.container} edges={["top"]}>
                <MainTabNavigator/>
            </SafeAreaView>
        </NavigationContainer>

    );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
