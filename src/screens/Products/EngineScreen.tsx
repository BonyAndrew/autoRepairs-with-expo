import { View, Text, StyleSheet } from 'react-native';

export default function EngineScreen() {
  return (
    <View style={styles.container}>
      <Text>Engine Screen</Text>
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
