import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './screens/HomeScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './navigation/type';
import { NavigationContainer } from '@react-navigation/native';
import DetailScreen from './screens/DetailScreen';
import { Provider } from 'react-redux';
import { store } from './store';
import CartScreen from './screens/CartScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName='Home'>
            <Stack.Screen name='Home' component={HomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name='Detail' component={DetailScreen} options={{ title: "Chi tiết sản phẩm" }} />
            <Stack.Screen name='Cart' component={CartScreen} options={{ title: "Giỏ hàng" }} />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </SafeAreaProvider>
  );
}

