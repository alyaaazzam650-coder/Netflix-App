import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Genre , GENRES } from '../data/movie';


interface FilterBarProps {
  selected: Genre;
  onSelect: (genre: Genre) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ selected, onSelect }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
    {GENRES.map((genre) => (
      <TouchableOpacity
        key={genre}
        style={[styles.chip, selected === genre && styles.chipActive]}
        onPress={() => onSelect(genre)}
        activeOpacity={0.7}
      >
        <Text style={[styles.chipText, selected === genre && styles.chipTextActive]}>
          {genre}
        </Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  chip: {
    paddingHorizontal: 16, paddingVertical:20, borderRadius: 20,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', backgroundColor: '#16162a',
  },
  chipActive: { backgroundColor: '#e50914', borderColor: '#e50914' },
  chipText: { color: '#666680', fontSize: 12, fontWeight: '500' },
  chipTextActive: { color: '#fff' },
});

export default FilterBar;