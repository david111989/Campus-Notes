import { Link } from "react-router-dom";

interface BlogHeaderProps {
  isSignedIn: boolean;
}

export function BlogHeader({ isSignedIn }: BlogHeaderProps) {
  return (
    <header className="blog-header">
      <Link className="brand" to="/">
        Campus Notes
      </Link>
      <nav>
        <a href="#feed">Лента</a>
        <a href="#topics">Темы</a>
        <a href="#reader">Читать</a>
        <a href="#editor">Написать</a>
        <Link className="start-link" to={isSignedIn ? "/profile" : "/login"}>
          {isSignedIn ? "Профиль" : "Sign in"}
        </Link>
      </nav>
    </header>
  );
}
