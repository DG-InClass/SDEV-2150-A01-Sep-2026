// tests/Banner.spec.jsx
import { test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Banner from '../src/components/Banner';

test('Banner displays the message', () => {
    // Arrange
    render(<Banner message="Dec 24 to Jan 3 | Winter Break - NAIT Closed" />);
    // Act
    const message = screen.getByText("Dec 24 to Jan 3 | Winter Break - NAIT Closed");
    // Assert
    expect(message).toBeDefined();
});
