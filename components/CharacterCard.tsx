import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

interface CharacterCardProps {
  character: any;
  onPress: () => void;
}

export default function CharacterCard({
  character,
  onPress,
}: CharacterCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image
        source={{
          uri: `https://cdn.thesimpsonsapi.com/200${character.portrait_path}`,
        }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.name}>{character.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 200,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    padding: 10,
  },
});
