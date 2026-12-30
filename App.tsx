import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DetailScreen from './screens/DetailScreen';
import HomeScreen from './screens/HomeScreen';
import type { RootStackParamList } from './types';
import BookingScreen from './screens/BookingScreen';


import { FavoritesProvider } from './context/FavoritesContext';
import FavoritesScreen from './screens/FavoritesScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    
    <FavoritesProvider>
      <NavigationContainer>
        <Stack.Navigator>
          {/* TODO 1: replace MSSV with your student id */}
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Homestay - 0024419331' }} />
           {/* TODO 5: register the Detail screen */}
          <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết' }} />
          {/* TODO 6: register the Booking screen */}
          <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Đặt phòng' }} />

          <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Yêu thích' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}