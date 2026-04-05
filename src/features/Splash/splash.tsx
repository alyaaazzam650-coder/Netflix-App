import React, { useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/appNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Splash'>;

export default function SplashScreen() {
  const navigation = useNavigation<NavProp>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('MainDrawer');
    }, 2500);
    return () => clearTimeout(timer);
  },[]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0f" />
      <Text style={styles.emoji}>🎬</Text>
      <Text style={styles.logo}>  NETFLIX</Text>
      <Text style={styles.tagline}>YOUR WORLD · YOUR STORIES</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 64, marginBottom: 16 },
  logo: { fontSize: 44, fontWeight: '900', color: '#e50914', letterSpacing: 8 },
  tagline: { fontSize: 12, color: '#666680', letterSpacing: 3, marginTop: 8, fontWeight: '300' },
});