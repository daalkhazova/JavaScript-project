import React, { useState, useEffect } from 'react';
import { Input } from '../Input/Input';
import { Button } from '../Button/Button';
import type { StatusMessage, UserCredentials } from '../../types';
import { validateLogin, validatePassword } from '../../utils/validation';
import styles from './LoginForm.module.css';

const CORRECT_LOGIN = 'student@example.com';
const CORRECT_PASSWORD = 'JavaScript8';

export const LoginForm: React.FC = () => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState<StatusMessage | null>(null);
  const [savedUser, setSavedUser] = useState<UserCredentials | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('userData');
    if (raw) {
      setSavedUser(JSON.parse(raw) as UserCredentials);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedLogin = login.trim();

    if (!validateLogin(trimmedLogin)) {
      setMessage({ text: 'Введите корректный email или номер телефона.', color: 'gold' });
      return;
    }

    if (!validatePassword(password)) {
      setMessage({
        text: 'Пароль должен содержать минимум 8 символов, буквы и цифры.',
        color: 'gold',
      });
      return;
    }

    if (trimmedLogin === CORRECT_LOGIN && password === CORRECT_PASSWORD) {
      setMessage({ text: 'Вход выполнен успешно! Ура ура', color: 'green' });

      if (rememberMe) {
        const userData: UserCredentials = { login: trimmedLogin, password };
        sessionStorage.setItem('userData', JSON.stringify(userData));
        setSavedUser(userData);
      } else {
        sessionStorage.removeItem('userData');
        setSavedUser(null);
      }
    } else {
      setMessage({ text: 'Неверный логин или пароль. Попробуйте ещё раз.', color: 'gold' });
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h1 className={styles.title}>Sign in</h1>

      <Input
        id="login"
        type="text"
        placeholder="Email or phone"
        value={login}
        onChange={(e) => setLogin(e.target.value)}
      />

      <Input
        id="password"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <div className={styles.options}>
        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          Remember me
        </label>
        <a href="#forgot" className={styles.link}>
          Forgot password?
        </a>
      </div>

      <Button type="submit" variant="primary">
        Sign in
      </Button>

      {message && (
        <p className={styles.message} style={{ color: message.color }}>
          {message.text}
        </p>
      )}

      {savedUser && (
        <p className={styles.savedData}>
          Сохраненный логин: {savedUser.login}. Пароль: {'*'.repeat(savedUser.password.length)}
        </p>
      )}

      <p className={styles.register}>
        Don&apos;t have an account? <a href="#register">Register</a>
      </p>
    </form>
  );
};
