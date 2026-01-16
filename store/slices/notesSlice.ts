import { Note, NotesState } from "@/interfaces/Notes";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: NotesState = { notes: [] };

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNote: (state, action: PayloadAction<Omit<Note, "id">>) => {
      state.notes.push({ ...action.payload, id: Date.now().toString() });
    },
    updateNote: (state, action: PayloadAction<Note>) => {
      const idx = state.notes.findIndex((n) => n.id === action.payload.id);
      if (idx !== -1) state.notes[idx] = action.payload;
    },
    deleteNote: (state, action: PayloadAction<string>) => {
      state.notes = state.notes.filter((n) => n.id !== action.payload);
    },
  },
});

export const { addNote, updateNote, deleteNote } = notesSlice.actions;
export default notesSlice.reducer;
