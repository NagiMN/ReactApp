import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the agency landing page', () => {
  render(<App />);
  expect(screen.getByText(/welcome to our studio/i)).toBeInTheDocument();
});
