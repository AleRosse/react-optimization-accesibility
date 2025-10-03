
import { fetchCharacters } from '../services/rickAndMortyService';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('fetchCharacters', () => {
  it('calls correct URL and returns data', async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: { results: [{ id: 1, name: 'Rick' }] } });
    const data = await fetchCharacters('Rick');
    expect(data).toEqual({ results: [{ id: 1, name: 'Rick' }] });
    expect(mockedAxios.get).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character',
      { params: { name: 'Rick' } }
    );
  });
});
