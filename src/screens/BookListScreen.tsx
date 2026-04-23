import { StyleSheet, Text, View } from 'react-native';

export function BookListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>책 목록</Text>
      <Text style={styles.hint}>v1 에서는 Animal Farm 등 5권의 고정 목록을 노출합니다.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 20, fontWeight: '600' },
  hint: { color: '#666' },
});
