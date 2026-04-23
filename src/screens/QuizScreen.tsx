import { StyleSheet, Text, View } from 'react-native';

export function QuizScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>퀴즈</Text>
      <Text style={styles.hint}>플래시카드 / 4지선다 모드를 이 화면에서 전환합니다.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 20, fontWeight: '600' },
  hint: { color: '#666' },
});
