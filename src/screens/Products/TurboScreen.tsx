import { View, Text, StyleSheet } from 'react-native';

export default function TurboScreen() {
  return (
    <View style={styles.container}>
      <Text>Turbo Screen</Text>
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
