import { useState } from "react";

const PAGE_SIZE = 20;

const useFetchCharacters = () => {
  const [characters, setCharacters] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [character, setCharacter] = useState<any>(null);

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

  const fetchCharacterById = async (id: string) => {
    try {
      const url = `https://thesimpsonsapi.com/api/characters/${id}`;
      const res = await fetch(url);
      const data = await res.json();
      setCharacter(data);
    } catch (err) {
      console.error(err);
    }
  };

  return {
    character,
    characters,
    loading,
    fetchCharacters,
    fetchCharacterById,
  };
};

export default useFetchCharacters;
