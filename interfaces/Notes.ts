export interface Note {
  id: string;
  characterId: string;
  title: string;
  text: string;
  rating: number;
  userEmail: string; // asociamos nota a usuario
}

export interface NotesState {
  notes: Note[];
}
