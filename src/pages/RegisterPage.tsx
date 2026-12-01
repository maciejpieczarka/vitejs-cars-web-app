import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import AuthCard from '../components/AuthCard';
import AuthInput from '../components/AuthInput';
import AuthSubmitButton from '../components/AuthSubmitButton';
import { register } from '../services/authService';

const RegisterPage = () => {
  const navigate = useNavigate();

  const [userName, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleUsernameChange(e: ChangeEvent<HTMLInputElement>) {
    setUsername(e.target.value);
  }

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
      await register({
        userName,
        email,
        password
      });
      navigate('/login');
    } catch (caughtError) {
      if (caughtError instanceof Error) {
        setError(caughtError.message);
      } else {
        setError('Nie udało się zarejestrować');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      badge="Nowe konto"
      title="Rejestracja"
      headingId="register-heading"
      subtitle="Utwórz konto, aby dodawać i zapisywać ulubione pojazdy."
      error={error}
      footer={
        <p>
          Masz już konto?{' '}
          <Link
            to="/login"
            className="font-semibold text-emerald-700 hover:text-emerald-800 underline decoration-emerald-400/60 underline-offset-4 hover:decoration-emerald-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 rounded"
          >
            Zaloguj się
          </Link>
        </p>
      }
    >
      <form
        className="space-y-5"
        onSubmit={handleSubmit}
        aria-labelledby="register-heading"
      >
        <AuthInput
          id="register-username"
          name="userName"
          label="Nazwa użytkownika"
          type="text"
          value={userName}
          onChange={handleUsernameChange}
          autoComplete="username"
          placeholder="np. jan_kowalski"
          validationMessage="Podaj nazwę użytkownika."
          enterKeyHint="next"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          required
        />

        <AuthInput
          id="register-email"
          name="email"
          label="E-mail"
          type="email"
          value={email}
          onChange={handleEmailChange}
          autoComplete="email"
          placeholder="twoj@email.com"
          hint="Format: nazwa@domena.pl"
          validationMessage="Podaj poprawny adres e-mail w formacie nazwa@domena.pl."
          enterKeyHint="next"
          spellCheck={false}
          required
        />

        <AuthInput
          id="register-password"
          name="password"
          label="Hasło"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          autoComplete="new-password"
          placeholder="Utwórz hasło"
          validationMessage="Wpisz hasło."
          enterKeyHint="done"
          required
        />

        <div className="pt-1">
          <AuthSubmitButton
            isSubmitting={isSubmitting}
            label="Zarejestruj się"
            loadingLabel="Rejestrowanie..."
          />
        </div>
      </form>
    </AuthCard>
  );
};

export default RegisterPage;
