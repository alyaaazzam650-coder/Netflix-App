import React from 'react';
import { WishlistProvider } from '../../src/features/Context/wishlistContext';
import AppNavigator from '../../src/features/navigation/appNavigator';

export default function App() {
  return (
    <WishlistProvider>
      <AppNavigator />
    </WishlistProvider>
  );
}