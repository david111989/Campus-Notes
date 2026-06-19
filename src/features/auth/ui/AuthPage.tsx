import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";

interface AuthPageProps {
  error: string;
  mode: "login" | "signup";
  onSignIn: (email: string, password: string) => Promise<boolean>;
  onSignUp: (email: string, password: string, displayName: string) => Promise<boolean>;
}

export function AuthPage({ error, mode, onSignIn, onSignUp }: AuthPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const isSignup = mode === "signup";

  const submit = async (event: FormEvent) => {
    event.preventDefault();

    if (isSignup) {
      await onSignUp(email, password, displayName);
    } else {
      await onSignIn(email, password);
    }

    setPassword("");
  };

  return (
    <main className="auth-main">
      <section className="auth-hero">
        <Link className="auth-brand" to="/">
          Campus Notes
        </Link>
        <div>
          <span>Medium-style writing</span>
          <h1>{isSignup ? "Создайте профиль автора" : "Войдите в редакцию"}</h1>
          <p>
            {isSignup
              ? "После регистрации можно настроить имя, аватар, личные темы и публиковать материалы от своего профиля."
              : "Войдите, чтобы публиковать статьи, отмечать лучшие материалы и управлять своей лентой."}
          </p>
        </div>
      </section>

      <form className="auth-card" onSubmit={submit}>
        <span>{isSignup ? "Регистрация" : "Вход"}</span>
        {isSignup && (
          <label>
            Имя автора
            <input
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
              placeholder="Например: Иван"
            />
          </label>
        )}
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="student@example.com"
          />
        </label>
        <label>
          Пароль
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Минимум 6 символов"
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button>{isSignup ? "Создать аккаунт" : "Войти"}</button>
        <p className="auth-switch">
          {isSignup ? "Уже есть аккаунт?" : "Нет аккаунта?"}{" "}
          <Link to={isSignup ? "/login" : "/signup"}>{isSignup ? "Sign in" : "Sign up"}</Link>
        </p>
      </form>
    </main>
  );
}
