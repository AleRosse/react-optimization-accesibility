import * as React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import * as service from '../services/rickAndMortyService';

function DummyComponent() {
  const [data, setData] = React.useState<any>(null);
  React.useEffect(() => {
    service.fetchCharacters('Rick').then(setData);
  }, []);
  if (!data) return <div role="status">Loading...</div>;
  return <div role="contentinfo">{data.results[0].name}</div>;
}

describe('DummyComponent + service integration', () => {
  it('renders data from service', async () => {
    jest.spyOn(service, 'fetchCharacters').mockResolvedValue({ results: [{ id: 1, name: 'Morty' }] });
    render(<DummyComponent />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole('contentinfo')).toHaveTextContent('Morty'));
  });
});
