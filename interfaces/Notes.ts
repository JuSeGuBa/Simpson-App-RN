export interface Note {
  id: string;
  characterId: string;
  title: string;
  rating: number;
  userEmail: string; // asociamos nota a usuario
  content: string;
}

export interface NotesState {
  notes: Note[];
}
