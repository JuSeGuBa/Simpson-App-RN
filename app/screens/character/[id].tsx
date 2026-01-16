import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function CharacterDetailScreen() {
  const { id } = useLocalSearchParams();

  const [character, setCharacter] = React.useState<any>(null);

  React.useEffect(() => {
    fetch(`https://thesimpsonsapi.com/api/characters/${id}`)
      .then((res) => res.json())
      .then((data) => setCharacter(data))
      .catch(console.error);
  }, [id]);

  if (!character) return <Text style={styles.loading}>Cargando...</Text>;

  return (
    <ScrollView style={styles.container}>
      {/* Imagen superior */}
      <Image
        source={{
          uri: `https://cdn.thesimpsonsapi.com/200${character.portrait_path}`,
        }}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Información principal */}
      <Text style={styles.name}>{character.name}</Text>
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Edad:</Text>
        <Text style={styles.infoValue}>{character.age}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Fecha de nacimiento:</Text>
        <Text style={styles.infoValue}>{character.birthdate}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Género:</Text>
        <Text style={styles.infoValue}>{character.gender}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Ocupación:</Text>
        <Text style={styles.infoValue}>{character.occupation}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>Estado:</Text>
        <Text style={styles.infoValue}>{character.status}</Text>
      </View>

      {/* Frases */}
      <Text style={styles.phrasesTitle}>Frases famosas:</Text>
      {character.phrases?.map((p: string, idx: number) => (
        <Text key={idx} style={styles.phrase}>
          • {p}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffeb3b", // amarillo Simpsons
    padding: 15,
    paddingTop: 40,
  },
  loading: {
    color: "#f44336",
    textAlign: "center",
    marginTop: 50,
    fontSize: 18,
  },
  image: {
    width: "100%",
    height: 350,
    borderRadius: 15,
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 15,
    textAlign: "center",
  },
  infoRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  infoLabel: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#d32f2f", // rojo para etiquetas
    width: 160,
  },
  infoValue: {
    fontSize: 18,
    color: "#000",
    flexShrink: 1,
  },
  phrasesTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    color: "#1976d2", // azul Bart
  },
  phrase: {
    fontSize: 16,
    marginBottom: 4,
    color: "#000",
  },
});
