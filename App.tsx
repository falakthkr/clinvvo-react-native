import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './app/store';
import ListScreen from './screens/ListScreen';
import TodoScreen from './screens/TodoScreen';
import ProgressScreen from './screens/ProgressScreen';
import { List, CheckSquare, Activity } from 'lucide-react-native';

const Tab = createBottomTabNavigator();

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              tabBarIcon: ({ focused, color, size }) => {
                if (route.name === 'List') return <List size={size} color={color} />;
                if (route.name === 'Todo') return <CheckSquare size={size} color={color} />;
                if (route.name === 'Progress') return <Activity size={size} color={color} />;
              },
              tabBarActiveTintColor: '#3B82F6',
              tabBarInactiveTintColor: '#9CA3AF',
              headerShown: false,
              tabBarStyle: {
                height: 70,
                backgroundColor: '#FFF',
                borderTopWidth: 1,
                borderTopColor: '#F3F4F6',
                paddingBottom: 20,
              }

            })}
          >
            <Tab.Screen name="List" component={ListScreen} />
            <Tab.Screen name="Todo" component={TodoScreen} />
            <Tab.Screen name="Progress" component={ProgressScreen} />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;

