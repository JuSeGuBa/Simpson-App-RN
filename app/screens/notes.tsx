import { Note } from "@/interfaces/Notes";
import { addNote, deleteNote, updateNote } from "@/store/slices/notesSlice";
import { RootState } from "@/store/store";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function NotesScreen() {
  const dispatch = useDispatch();
  const currentUser = useSelector((state: RootState) => state.user.currentUser);

  const allNotes = useSelector((state: RootState) => state.note.notes);
  const userNotes = allNotes.filter((n) => n.userEmail === currentUser?.email);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = () => {
    if (!title || !content || !rating) {
      Alert.alert("Error", "Todos los campos son obligatorios");
      return;
    }

    const note: Note = {
      id: editingId ?? "",
      userEmail: currentUser!.email,
      characterId: "",
      title,
      content,
      rating: parseInt(rating),
    };

    if (editingId) {
      dispatch(updateNote(note));
    } else {
      dispatch(addNote(note));
    }

    setTitle("");
    setContent("");
    setRating("");
    setEditingId(null);
  };

  const handleEdit = (note: Note) => {
    setTitle(note.title);
    setContent(note.content);
    setRating(note.rating.toString());
    setEditingId(note.id);
  };

  const handleDelete = (id: string) => {
    Alert.alert("Eliminar nota", "¿Estás seguro?", [
      { text: "Cancelar" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => dispatch(deleteNote(id)),
      },
    ]);
  };

  const renderItem = ({ item }: { item: Note }) => (
    <View style={styles.noteCard}>
      <Text style={styles.noteTitle}>
        {item.title} ({item.rating}/5)
      </Text>
      <Text style={styles.noteContent}>{item.content}</Text>
      <View style={styles.actions}>
        <TouchableOpacity
          onPress={() => handleEdit(item)}
          style={styles.editButton}
        >
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleDelete(item.id)}
          style={styles.deleteButton}
        >
          <Text style={styles.buttonText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notas de {currentUser?.name}</Text>

      {/* Formulario */}
      <TextInput
        placeholder="Título"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        placeholder="Contenido"
        style={styles.input}
        value={content}
        onChangeText={setContent}
      />
      <TextInput
        placeholder="Rating (1-5)"
        style={styles.input}
        value={rating}
        onChangeText={setRating}
        keyboardType="numeric"
      />
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.buttonText}>
          {editingId ? "Actualizar" : "Guardar"}
        </Text>
      </TouchableOpacity>

      {/* Listado de notas */}
      <FlatList
        data={userNotes}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffeb3b",
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#000",
    textAlign: "center",
  },
  input: {
    backgroundColor: "#f44336",
    color: "#fff",
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 10,
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: "#1976d2",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  noteCard: {
    backgroundColor: "#fff59d",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#d32f2f",
  },
  noteContent: {
    fontSize: 16,
    marginBottom: 10,
    color: "#000",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  editButton: {
    backgroundColor: "#1976d2",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginRight: 10,
  },
  deleteButton: {
    backgroundColor: "#f44336",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
});
