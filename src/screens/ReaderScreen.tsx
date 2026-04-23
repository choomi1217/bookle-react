import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import type { ReaderStackParamList } from '../navigation/ReaderStack';

type Props = NativeStackScreenProps<ReaderStackParamList, 'Reader'>;

export function ReaderScreen({ route }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reader</Text>
      <Text style={styles.hint}>bookId: {route.params?.bookId ?? '(none)'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 20, fontWeight: '600' },
  hint: { color: '#666' },
});
