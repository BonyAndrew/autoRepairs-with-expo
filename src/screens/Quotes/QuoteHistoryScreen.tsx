import { View, Text, StyleSheet } from 'react-native';

export default function QuoteHistoryScreen() {
  return (
    <View style={styles.container}>
      <Text>Quote History Screen</Text>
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
