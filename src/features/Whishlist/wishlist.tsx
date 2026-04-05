import React, { useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  SafeAreaView, StatusBar, TouchableOpacity, ListRenderItemInfo,
} from 'react-native';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import FilmCard from '../Home/components/filmCard';
import { useWishlist } from '../Context/wishlistContext';
import { Movie } from '../Home/data/movie';

const WishlistScreen: React.FC = () => {
  const navigation = useNavigation();
  const { wishlist } = useWishlist();

  const renderItem = useCallback(({ item }: ListRenderItemInfo<Movie>) => (
    <FilmCard movie={item} mode="wishlist" />
  ), []);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0f" />

      {/* Topbar */}
      <View style={styles.topbar}>
        <TouchableOpacity style={styles.hamburger} onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <View style={styles.line} />
          <View style={styles.line} />
          <View style={styles.line} />
        </TouchableOpacity>
        <Text style={styles.pageTitle}>WISHLIST</Text>
        {wishlist.length > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{wishlist.length}</Text>
          </View>
        )}
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Collection</Text>
        <Text style={styles.headerCount}>
          {wishlist.length} {wishlist.length === 1 ? 'title' : 'titles'} saved
        </Text>
      </View>

      {/* Grid */}
      <FlatList
        data={wishlist}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🎬</Text>
            <Text style={styles.emptyTitle}>Nothing saved yet</Text>
            <Text style={styles.emptySubtitle}>
              Browse the home screen and tap{'\n'}+ Wishlist to save movies here.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0a0f' },
  topbar: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)', gap: 14,
  },
  hamburger: { padding: 4 },
  line: { width: 22, height: 2, backgroundColor: '#f0f0f5', borderRadius: 2, marginVertical: 2.5 },
  pageTitle: { fontSize: 22, fontWeight: '900', color: '#f0f0f5', letterSpacing: 2, flex: 1 },
  badge: {
    backgroundColor: '#e50914', borderRadius: 12,
    paddingHorizontal: 8, paddingVertical: 3, minWidth: 24, alignItems: 'center',
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  header: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 4 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#f0f0f5', marginBottom: 2 },
  headerCount: { fontSize: 13, color: '#e50914', fontWeight: '500' },
  row: { justifyContent: 'space-between', paddingHorizontal: 16 },
  list: { paddingTop: 8, paddingBottom: 24 },
  emptyContainer: { alignItems: 'center', paddingTop: 80, paddingHorizontal: 32 },
  emptyIcon: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { color: '#f0f0f5', fontSize: 18, fontWeight: '600', marginBottom: 8 },
  emptySubtitle: { color: '#666680', fontSize: 14, textAlign: 'center', lineHeight: 22 },
});

export default WishlistScreen;