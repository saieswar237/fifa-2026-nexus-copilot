import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Dashboard from '../app/page';

test('renders Dashboard component', () => {
  render(<Dashboard />);
  const heading = screen.getByText(/FIFA 2026 Nexus Copilot/i);
  expect(heading).toBeDefined();
});
