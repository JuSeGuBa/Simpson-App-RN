import CharacterCard from "@/components/CharacterCard";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const PAGE_SIZE = 20;

export default function HomeScreen() {
  const router = useRouter();
  const [characters, setCharacters] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    fetchCharacters(page);
  }, [page]);

  const fetchCharacters = async (pageNumber: number) => {
    setLoading(true);
    try {
      const url = `https://thesimpsonsapi.com/api/characters?limit=${PAGE_SIZE}&page=${pageNumber}`;
      const res = await fetch(url);
      const data = await res.json();

      setCharacters(
        pageNumber === 1 ? data.results : [...characters, ...data.results]
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = () => setPage((prev) => prev + 1);

  const handleSearch = (text: string) => {
    setPage(1);
    setSearch(text);
  };

  const renderItem = ({ item }: { item: any }) => (
    <CharacterCard
      character={item}
      onPress={() => {
        router.push({
          pathname: "/screens/character/[id]",
          params: { id: item.id.toString() },
        });
      }}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Los Simpsons</Text>

      {/* Barra de búsqueda con botón de notas */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Buscar por nombre"
          placeholderTextColor="#fff"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
        <TouchableOpacity
          style={styles.notesButton}
          onPress={() => router.push("/screens/notes")} // navega a NotesScreen
        >
          <Ionicons name="document-text-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredCharacters}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? <ActivityIndicator size="large" color="#f44336" /> : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffeb3b", // amarillo Simpsons
    padding: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#000",
  },
  searchInput: {
    backgroundColor: "#f44336", // rojo Homero
    color: "#fff",
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 15,
    fontSize: 16,
  },
  searchContainer: {
    flexDirection: "row",
    marginBottom: 15,
  },
  notesButton: {
    width: 50,
    height: 50,
    backgroundColor: "#1976d2", // azul Bart
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
});
