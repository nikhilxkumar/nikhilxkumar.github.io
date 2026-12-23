import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio home page', () => {
  render(<App />);
  expect(screen.getByText(/Hi There!/i)).toBeInTheDocument();
});

test('loads nested routes from the URL fragment', () => {
  window.location.hash = '#/about';
  render(<App />);
  expect(screen.getByText(/Know Who/i)).toBeInTheDocument();
  window.location.hash = '';
});
