import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import { COLORS } from './src/constants/colors';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: COLORS.white },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        {/* Additional screens can be added here */}
        {/* <Stack.Screen name="ProductDetail" component={ProductDetailScreen} /> */}
        {/* <Stack.Screen name="Tailors" component={TailorsScreen} /> */}
        {/* <Stack.Screen name="Search" component={SearchScreen} /> */}
        {/* <Stack.Screen name="SpecialEvent" component={SpecialEventScreen} /> */}
        {/* <Stack.Screen name="TailorInfo" component={TailorInfoScreen} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
