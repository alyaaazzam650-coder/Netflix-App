import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

import SplashScreen from '../Splash/splash';
import HomeScreen from '../Home/home';
import WishlistScreen from '../Whishlist/wishlist';

export type RootStackParamList = {
  Splash: undefined;
  MainDrawer: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator();

function MainDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#121212' },
        headerTintColor: '#fff',
        drawerStyle: { backgroundColor: '#1e1e1e' },
        drawerActiveTintColor: '#fff',
      }}
    >
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Wishlist" component={WishlistScreen} />
    </Drawer.Navigator>
  );
}

export default function AppNavigator() {
  return (
    // <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
 
        <Stack.Screen name="Splash" component={SplashScreen} />

      
        <Stack.Screen name="MainDrawer" component={MainDrawer} />
      </Stack.Navigator>
    // </NavigationContainer>
  );
}