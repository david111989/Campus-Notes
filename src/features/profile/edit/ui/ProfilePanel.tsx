import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Profile, UserSession } from "../../../../entities/profile/model/types";

interface ProfilePanelProps {
  authError: string;
  profile?: Profile | null;
  session?: UserSession | null;
  onSignOut: () => void;
  onUpdateProfile: (profile: Pick<Profile, "displayName" | "avatarUrl" | "favoriteTopics">) => Promise<void>;
}

export function ProfilePanel({ authError, profile, session, onSignOut, onUpdateProfile }: ProfilePanelProps) {
  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [favoriteTopics, setFavoriteTopics] = useState("");

  useEffect(() => {
    if (!profile) return;
    setDisplayName(profile.displayName);
    setAvatarUrl(profile.avatarUrl);
    setFavoriteTopics(profile.favoriteTopics.join(", "));
  }, [profile]);

  const submitProfile = async (event: FormEvent) => {
    event.preventDefault();
    await onUpdateProfile({
      displayName,
      avatarUrl,
      favoriteTopics: favoriteTopics
        .split(",")
        .map((topic) => topic.trim())
        .filter(Boolean),
    });
  };

  if (!session) {
    return (
      <section className="profile-page-card">
        <span>Профиль</span>
        <h1>Войдите в аккаунт</h1>
        <p>После входа здесь появятся имя автора, аватар и личные темы.</p>
        <div className="profile-links">
          <Link className="profile-link primary" to="/login">
            Войти
          </Link>
          <Link className="profile-link" to="/signup">
            Sign up
          </Link>
        </div>
      </section>
    );
  }

  if (!profile) {
    return (
      <section className="profile-page-card">
        <span>Профиль</span>
        <h1>Профиль пока недоступен</h1>
        <p>{authError || "Не удалось загрузить данные профиля."}</p>
        <Link className="profile-link primary" to="/">
          Вернуться в ленту
        </Link>
      </section>
    );
  }

  return (
    <section className="profile-page-card">
      <div className="profile-head">
        <div className="profile-avatar">
          {profile.avatarUrl ? <img alt="" src={profile.avatarUrl} /> : profile.displayName.slice(0, 1).toUpperCase()}
        </div>
        <div>
          <span>Профиль</span>
          <h1>{profile.displayName || profile.email}</h1>
          <small>{profile.email}</small>
        </div>
      </div>

      <form className="auth-form" onSubmit={submitProfile}>
        <label>
          Имя автора
          <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} />
        </label>
        <label>
          Ссылка на аватар
          <input value={avatarUrl} onChange={(event) => setAvatarUrl(event.target.value)} placeholder="https://..." />
        </label>
        <label>
          Разделы в ленте
          <input
            value={favoriteTopics}
            onChange={(event) => setFavoriteTopics(event.target.value)}
            placeholder="колледж, разработка, практика"
          />
        </label>
        {authError && <p className="form-error">{authError}</p>}
        <button>Сохранить профиль</button>
      </form>

      <div className="profile-actions">
        <Link className="profile-link" to="/">
          В ленту
        </Link>
        <button className="text-button" type="button" onClick={onSignOut}>
          Выйти
        </button>
      </div>
    </section>
  );
}
