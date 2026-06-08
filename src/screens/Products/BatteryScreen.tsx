import { View, Text, StyleSheet } from 'react-native';

export default function BatteryScreen() {
  return (
    <View style={styles.container}>
      <Text>Battery Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
