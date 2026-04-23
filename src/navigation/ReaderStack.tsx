import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { BookListScreen } from '../screens/BookListScreen';
import { ReaderScreen } from '../screens/ReaderScreen';

export type ReaderStackParamList = {
  BookList: undefined;
  Reader: { bookId: number };
};

const Stack = createNativeStackNavigator<ReaderStackParamList>();

export function ReaderStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="BookList" component={BookListScreen} options={{ title: '책 목록' }} />
      <Stack.Screen name="Reader" component={ReaderScreen} options={{ title: '' }} />
    </Stack.Navigator>
  );
}
