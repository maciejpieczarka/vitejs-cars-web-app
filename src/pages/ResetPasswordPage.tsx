import React, { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { Link, useSearchParams } from 'react-router';
import { resetPassword } from '../services/authService';

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();

  const email = searchParams.get('email');
  const token = searchParams.get('token');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handlePasswordChange(e: ChangeEvent<HTMLInputElement>) {
    setNewPassword(e.target.value);
  }

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || !token) {
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      const result = await resetPassword(email, token, newPassword);
      setMessage(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Nie udalo sie zmienic hasla');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!email || !token) {
    return (
      <section>
        <h1>Nieprawidłowy link</h1>
        <Link to="/login">Wróć do logowania</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Ustaw nowe hasło</h1>
      {message && <p>{message}</p>}
      {error && <p className="error-message">{error}</p>}
      <form className="car-form" onSubmit={handleSubmit}>
        <label>
          Nowe hasło
          <input
            type="password"
            value={newPassword}
            onChange={handlePasswordChange}
            required
          />
        </label>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Zapisywanie...' : 'Zmień hasło'}
        </button>
      </form>
    </section>
  );
};

export default ResetPasswordPage;
