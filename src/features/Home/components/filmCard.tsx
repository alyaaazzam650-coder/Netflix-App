import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Image } from 'react-native';
import { Movie } from '../data/movie';
import { useWishlist } from '../../Context/wishlistContext';

interface FilmCardProps {
  movie: Movie;
  mode?: 'home' | 'wishlist';
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

const FilmCard: React.FC<FilmCardProps> = ({ movie, mode = 'home' }) => {
  const { toggleWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const wishlisted = isInWishlist(movie.id);

  const handleAction = (): void => {
    mode === 'wishlist' ? removeFromWishlist(movie.id) : toggleWishlist(movie);
  };

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: movie.image }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{movie.title}</Text>
        <Text style={styles.meta}>{movie.genre} · {movie.year}</Text>
        <View style={styles.ratingRow}>
          <Text style={styles.star}>★</Text>
          <Text style={styles.ratingVal}>{movie.rating}</Text>
        </View>
        {mode === 'wishlist' ? (
          <TouchableOpacity style={styles.removeBtn} onPress={handleAction}>
            <Text style={styles.removeBtnText}>✕  Remove</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.wishBtn, wishlisted && styles.wishBtnActive]}
            onPress={handleAction}
          >
            <Text style={[styles.wishBtnText, wishlisted && styles.wishBtnTextActive]}>
              {wishlisted ? 'Wishlisted' : '+  Wishlist'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#111120',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.04)',
    marginBottom: 14,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#1a1a2e',
  },
  info: { padding: 11 },
  title: { color: '#f0f0f5', fontSize: 13, fontWeight: '600', marginBottom: 3 },
  meta: { color: '#666680', fontSize: 11, marginBottom: 5 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginBottom: 9 },
  star: { color: '#f5c518', fontSize: 11 },
  ratingVal: { color: '#f5c518', fontSize: 11, fontWeight: '600' },
  wishBtn: {
    paddingVertical: 7, borderRadius: 7,
    borderWidth: 1, borderColor: '#e50914', alignItems: 'center',
  },
  wishBtnActive: { backgroundColor: '#e50914' },
  wishBtnText: { color: '#e50914', fontSize: 11, fontWeight: '600' },
  wishBtnTextActive: { color: '#fff' },
  removeBtn: {
    paddingVertical: 7, borderRadius: 7,
    borderWidth: 1, borderColor: '#ff4444', alignItems: 'center',
  },
  removeBtnText: { color: '#ff4444', fontSize: 11, fontWeight: '600' },
});

export default FilmCard;