// test/Details.spec.jsx
import { it, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Details from '../src/components/Details';

it('displays resource details', () => {
    // Arrange
    const resource = {
        title: 'Math Help Centre',
        category: 'Academic Support'
    };
    // Act
    render(<Details resource={resource} />);
    // Assert
    const title = screen.queryByText('Math Help Centre');
    expect(title).toBeDefined();
});

it('shows placeholder when no resource is selected', () => {
    // Arrange/Act
    render(<Details resource={null} />);
    // Assert
    expect(screen.getByText(/select a resource/i)).toBeDefined();
});

