import axios from 'axios';

export async function fetchCharacters(query: string) {
  const response = await axios.get('https://rickandmortyapi.com/api/character', {
    params: query ? { name: query } : {},
  });
  return response.data;
}
