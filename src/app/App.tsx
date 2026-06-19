import { Navigate, Route, Routes } from "react-router-dom";
import { AuthRoutePage } from "../pages/auth/ui/AuthRoutePage";
import { FeedPage } from "../pages/feed/ui/FeedPage";
import { useCampusNotes } from "../pages/feed/model/useCampusNotes";
import { ProfilePage } from "../pages/profile/ui/ProfilePage";

export default function App() {
  const model = useCampusNotes();

  return (
    <Routes>
      <Route path="/" element={<FeedPage model={model} />} />
      <Route path="/profile" element={model.session ? <ProfilePage model={model} /> : <Navigate to="/login" replace />} />
      <Route path="/login" element={<AuthRoutePage mode="login" model={model} />} />
      <Route path="/signup" element={<AuthRoutePage mode="signup" model={model} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
