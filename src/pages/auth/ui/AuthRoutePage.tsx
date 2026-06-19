import { Navigate } from "react-router-dom";
import { AuthPage } from "../../../features/auth/ui/AuthPage";
import { useCampusNotes } from "../../feed/model/useCampusNotes";

interface AuthRoutePageProps {
  mode: "login" | "signup";
  model: ReturnType<typeof useCampusNotes>;
}

export function AuthRoutePage({ mode, model }: AuthRoutePageProps) {
  if (model.session) return <Navigate to="/" replace />;

  return (
    <AuthPage
      error={model.authError}
      mode={mode}
      onSignIn={model.signIn}
      onSignUp={model.signUp}
    />
  );
}
