import { StyleSheet, Text, View } from 'react-native';

export function WordBookScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>단어장</Text>
      <Text style={styles.hint}>저장된 단어 목록, 상태 변경, 직접 등록을 이 화면에서 처리합니다.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 20, fontWeight: '600' },
  hint: { color: '#666' },
});
