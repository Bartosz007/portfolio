import { useState } from 'react';
import type { FormEvent } from 'react';
import { Flower2, LockKeyhole } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { login } from '../../admin/api';
import { adminClasses } from './adminClasses';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      navigate('/admin');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Nie udało się zalogować.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-20">
      <div className="w-full max-w-md rounded-3xl border-2 border-primary/15 bg-white p-8 shadow-xl md:p-10">
        <Link to="/" className="mb-10 flex items-center gap-2 text-primary">
          <Flower2 className="h-8 w-8" />
          <span className="text-xl">Portfolio</span>
        </Link>

        <div className="mb-5 w-fit rounded-2xl bg-secondary/60 p-3">
          <LockKeyhole className="h-7 w-7 text-primary" />
        </div>

        <h1 className="mb-2 text-4xl text-foreground">Panel administracyjny</h1>
        <p className="mb-8 text-body-text">Zaloguj się, aby zarządzać treścią portfolio.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block text-sm text-foreground">
            E-mail
            <input
              required
              type="email"
              value={email}
              onChange={event => setEmail(event.target.value)}
              className={adminClasses.input}
              placeholder="admin@portfolio.local"
            />
          </label>

          <label className="block text-sm text-foreground">
            Hasło
            <input
              required
              minLength={8}
              type="password"
              value={password}
              onChange={event => setPassword(event.target.value)}
              className={adminClasses.input}
              placeholder="••••••••"
            />
          </label>

          {error && <p className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

          <button disabled={isLoading} className={`${adminClasses.button} w-full`}>
            {isLoading ? 'Logowanie…' : 'Zaloguj się'}
          </button>
        </form>
      </div>
    </main>
  );
};

export default Login;
