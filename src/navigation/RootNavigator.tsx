import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { QuizScreen } from '../screens/QuizScreen';
import { ReaderStack } from './ReaderStack';
import { WordBookScreen } from '../screens/WordBookScreen';

export type RootTabParamList = {
  Reader: undefined;
  WordBook: undefined;
  Quiz: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export function RootNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Reader" component={ReaderStack} options={{ title: '읽기' }} />
      <Tab.Screen name="WordBook" component={WordBookScreen} options={{ title: '단어장' }} />
      <Tab.Screen name="Quiz" component={QuizScreen} options={{ title: '퀴즈' }} />
    </Tab.Navigator>
  );
}
