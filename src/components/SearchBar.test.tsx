import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from './SearchBar';
import '../i18n';

describe('SearchBar', () => {
  it('calls onSearch with the input value', () => {
    const onSearch = jest.fn();
    render(<SearchBar onSearch={onSearch} placeholder="Buscar..." />);
    const input = screen.getByPlaceholderText('Buscar...');
    fireEvent.change(input, { target: { value: 'Morty' } });
    fireEvent.submit(input);
    expect(onSearch).toHaveBeenCalledWith('Morty');
  });

  it('clears the input when clear button is clicked', () => {
    const onSearch = jest.fn();
    render(<SearchBar onSearch={onSearch} placeholder="Buscar..." />);
    const input = screen.getByPlaceholderText('Buscar...');
    fireEvent.change(input, { target: { value: 'Rick' } });
    const clearBtn = screen.getByText('✕');
    fireEvent.click(clearBtn);
    expect(input).toHaveValue('');
  });
});
