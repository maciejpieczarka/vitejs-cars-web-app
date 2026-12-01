import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import AuthCard from '../components/AuthCard';
import AuthInput from '../components/AuthInput';
import AuthSubmitButton from '../components/AuthSubmitButton';
import { useAuthStore } from '../store/useAuthStore';
import { login } from '../services/authService';

const LoginPage = () => {
  const navigate = useNavigate();

  const setUser = useAuthStore(state => state.setUser);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleEmailChange(e: ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
  }
  function handlePasswordChange(event: ChangeEvent<HTMLInputElement>) {
    setPassword(event.target.value);
  }
  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setError(null);
      const user = await login({
        email,
        password
      });
      setUser(user);
      navigate('/cars');
    } catch (caughtError) {
      if (caughtError instanceof Error) {
        setError(caughtError.message);
      } else {
        setError('Nie udało się zalogować');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      badge="Konto"
      title="Logowanie"
      headingId="login-heading"
      subtitle="Zaloguj się, aby zarządzać swoją kolekcją pojazdów."
      error={error}
      footer={
        <>
          <p>
            <Link
              to="/forgot-password"
              className="inline-block font-semibold text-slate-800 hover:text-slate-950 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900 transition-colors py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 rounded"
            >
              Nie pamiętasz hasła?
            </Link>
          </p>
          <p>
            Nie masz konta?{' '}
            <Link
              to="/register"
              className="font-semibold text-emerald-700 hover:text-emerald-800 underline decoration-emerald-400/60 underline-offset-4 hover:decoration-emerald-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 rounded"
            >
              Zarejestruj się
            </Link>
          </p>
        </>
      }
    >
      <form
        className="space-y-5"
        onSubmit={handleSubmit}
        aria-labelledby="login-heading"
      >
        <AuthInput
          id="login-email"
          name="email"
          label="E-mail"
          type="email"
          value={email}
          onChange={handleEmailChange}
          autoComplete="username"
          placeholder="twoj@email.com"
          hint="Format: nazwa@domena.pl"
          validationMessage="Podaj poprawny adres e-mail w formacie nazwa@domena.pl."
          enterKeyHint="next"
          spellCheck={false}
          required
        />

        <AuthInput
          id="login-password"
          name="password"
          label="Hasło"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          autoComplete="current-password"
          placeholder="Wpisz hasło"
          validationMessage="Wpisz swoje hasło."
          enterKeyHint="done"
          required
        />

        <div className="pt-1">
          <AuthSubmitButton
            isSubmitting={isSubmitting}
            label="Zaloguj się"
            loadingLabel="Logowanie..."
          />
        </div>
      </form>
    </AuthCard>
  );
};

export default LoginPage;
