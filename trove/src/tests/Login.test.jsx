import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import Login from '../pages/Login/Login.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';
import { store } from '../redux/store.js';

function renderLogin() {
  return render(
    <Provider store={store}>
      <AuthProvider>
        <BrowserRouter>
          <Login />
        </BrowserRouter>
      </AuthProvider>
    </Provider>,
  );
}

describe('Login validation', () => {
  it('shows required-field errors when submitted empty', async () => {
    renderLogin();
    fireEvent.click(screen.getByRole('button', { name: /log in/i }));

    await waitFor(() => {
      expect(screen.getByText('Username or email is required')).toBeInTheDocument();
      expect(screen.getByText('Password is required')).toBeInTheDocument();
    });
  });

  it('shows a minLength error for a too-short username', async () => {
    renderLogin();
    fireEvent.input(screen.getByLabelText(/username/i), { target: { value: 'ab' } });
    fireEvent.click(screen.getByRole('button', { name: /log in/i }));

    await waitFor(() => {
      expect(screen.getByText('Must be at least 3 characters')).toBeInTheDocument();
    });
  });
});
