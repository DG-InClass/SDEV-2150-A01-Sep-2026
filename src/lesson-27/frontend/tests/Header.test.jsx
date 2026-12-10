// tests/Header.test.jsx
import { MemoryRouter } from 'react-router';
import { test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { renderWithProviders } from './vitest-helpers';
import Header from '../src/components/Header';

test('renders the application title', () => {
    renderWithProviders(
        <MemoryRouter>
            <Header />
        </MemoryRouter>
    );
    const actual = screen.getByText(/NAIT Resource Directory/i);
    //                              "NAIT Resource Directory"
    //                              "nait Resource direcTORy"
    expect(actual).toBeDefined();
});
