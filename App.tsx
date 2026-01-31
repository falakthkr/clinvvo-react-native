import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './app/store';
import ListScreen from './screens/ListScreen';
import TodoScreen from './screens/TodoScreen';
import ProgressScreen from './screens/ProgressScreen';
import TaskDetailScreen from './screens/TaskDetailScreen';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="List"
            screenOptions={{
              headerStyle: {
                backgroundColor: '#FFF',
              },
              headerShadowVisible: false,
              headerTitleStyle: {
                fontWeight: '800',
                color: '#111827',
              },
              headerTintColor: '#3B82F6',
            }}
          >
            <Stack.Screen
              name="List"
              component={ListScreen}
              options={{ title: 'All Tasks' }}
            />
            <Stack.Screen
              name="Todo"
              component={TodoScreen}
              options={{ title: 'Pending' }}
            />
            <Stack.Screen
              name="Progress"
              component={ProgressScreen}
              options={{ title: 'In Progress' }}
            />
            <Stack.Screen
              name="TaskDetail"
              component={TaskDetailScreen}
              options={{ title: 'Task Details' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;


