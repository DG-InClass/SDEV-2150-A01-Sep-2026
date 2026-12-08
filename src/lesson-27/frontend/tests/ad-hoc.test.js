// tests/ad-hoc.test.js
import { test, expect } from 'vitest';

test.skip('computers can do math', () => {
    expect(5 + 7).toBe(12);
});

test.skip('computers cannot do some decimal math', () => {
    // Arrange - setup for the test
    const first = 0.1, second = 0.2;
    const expected = 0.3;
    // Act - invoke/run the thing you are testing
    const actual = first + second;
    // Assert - check to see if you get the expected output
    expect(actual).not.toBe(expected);
});
