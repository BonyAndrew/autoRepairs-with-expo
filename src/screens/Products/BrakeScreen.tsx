import { View, Text, StyleSheet } from 'react-native';

export default function BrakeScreen() {
  return (
    <View style={styles.container}>
      <Text>Brake Screen</Text>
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
