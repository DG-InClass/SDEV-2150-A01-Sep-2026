// tests/Header.test.jsx
import { test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Header from '../src/components/Header';

test('renders the application title', () => {
    render(<Header />);
    const actual = screen.getByText(/NAIT Resource Director/i);
    expect(actual).toBeDefined();
});
