import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach } from 'vitest';
import { LoginForm } from './LoginForm';

describe('LoginForm component', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it('shows error message when login is invalid', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByPlaceholderText(/email or phone/i), 'wrong-login');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(
      screen.getByText(/введите корректный email или номер телефона/i)
    ).toBeInTheDocument();
  });

  it('shows error message when password is weak', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByPlaceholderText(/email or phone/i), 'student@example.com');
    await user.type(screen.getByPlaceholderText(/password/i), '123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(
      screen.getByText(/пароль должен содержать минимум 8 символов, буквы и цифры/i)
    ).toBeInTheDocument();
  });

  it('logs in successfully and saves data when Remember me is checked', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByPlaceholderText(/email or phone/i), 'student@example.com');
    await user.type(screen.getByPlaceholderText(/password/i), 'JavaScript8');
    await user.click(screen.getByLabelText(/remember me/i));
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByText(/вход выполнен успешно! ура ура/i)).toBeInTheDocument();
    expect(
      screen.getByText('Сохраненный логин: student@example.com. Пароль: ***********')
    ).toBeInTheDocument();

  });
});
