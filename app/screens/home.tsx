import CharacterCard from "@/components/CharacterCard";
import useFetchCharacters from "@/hooks/use-fetch-characters";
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
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { characters, loading, fetchCharacters } = useFetchCharacters();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    fetchCharacters(page);
  }, [page]);

  const handleLoadMore = () => setPage((prev) => prev + 1);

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
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>The Simpsons</Text>

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search by name"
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
    </SafeAreaView>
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
