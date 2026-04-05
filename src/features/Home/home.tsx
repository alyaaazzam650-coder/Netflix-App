import { DrawerNavigationProp } from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useMemo, useState } from "react";
// import { createDrawerNavigator } from '@react-navigation/drawer';

import {
    FlatList,
    ListRenderItemInfo,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import FilmCard from "../Home/components/filmCard";
import FilterBar from "../Home/components/filter";
import Sidebar from "../Home/components/sideBar";
// import { MOVIES } from "../data/movie";
import { Genre, Movie, MOVIES } from "../Home/data/movie";

type DrawerParamList = {
  Home: undefined;
  Wishlist: undefined;
};

type NavProp = DrawerNavigationProp<DrawerParamList, "Home">;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const [search, setSearch] = useState<string>("");
  const [selectedGenre, setSelectedGenre] = useState<Genre>("All");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  const filtered = useMemo<Movie[]>(() => {
    return MOVIES.filter((m) => {
      const matchesSearch = m.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesGenre = selectedGenre === "All" || m.genre === selectedGenre;
      return matchesSearch && matchesGenre;
    });
  }, [search, selectedGenre]);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Movie>) => (
      <FilmCard movie={item} mode="home" />
    ),
    [],
  );

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" backgroundColor="#0a0a0f" />

        {/* Topbar */}
        <View style={styles.topbar}>
          <TouchableOpacity
            style={styles.hamburger}
            onPress={() => setSidebarOpen(true)}
          >
            <View style={styles.line} />
            <View style={styles.line} />
            <View style={styles.line} />
          </TouchableOpacity>
          <Text style={styles.pageTitle}>HOME</Text>
        </View>

        {/* Search */}
        <View style={styles.searchWrap}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search movies, series..."
            placeholderTextColor="#666680"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Filters */}
        <FilterBar selected={selectedGenre} onSelect={setSelectedGenre} />

        {/* Label */}
        <Text style={styles.sectionLabel}>
          {selectedGenre === "All" ? "All Titles" : selectedGenre}
        </Text>

        {/* Grid */}
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyText}>No movies found.</Text>
            </View>
          }
        />
      </SafeAreaView>

      {/* Sidebar OUTSIDE SafeAreaView */}
      <Sidebar
        isOpen={sidebarOpen}
        activePage="Home"
        onNavigate={(page) => {
          setSidebarOpen(false);
          if (page === "Wishlist") navigation.navigate("Wishlist");
        }}
        onClose={() => setSidebarOpen(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0f" },
  safe: { flex: 1 },
  topbar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
    gap: 14,
  },
  hamburger: { padding: 4, gap: 5 },
  line: {
    width: 22,
    height: 2,
    backgroundColor: "#f0f0f5",
    borderRadius: 2,
    marginVertical: 2.5,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#f0f0f5",
    letterSpacing: 2,
  },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#16162a",
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  searchIcon: { fontSize: 16, color: "#666680", marginRight: 8 },
  searchInput: { flex: 1, color: "#f0f0f5", fontSize: 14, paddingVertical: 11 },
  clearIcon: { color: "#666680", fontSize: 13, padding: 4 },
  sectionLabel: {
    fontSize: 10,
    letterSpacing: 2,
    color: "#666680",
    fontWeight: "600",
    marginHorizontal: 16,
    marginBottom: 12,
    textTransform: "uppercase",
  },
  row: { justifyContent: "space-between", paddingHorizontal: 16 },
  list: { paddingBottom: 24 },
  emptyContainer: { alignItems: "center", paddingTop: 60 },
  emptyIcon: { fontSize: 40, marginBottom: 12 },
  emptyText: { color: "#666680", fontSize: 15 },
});

export default HomeScreen;
