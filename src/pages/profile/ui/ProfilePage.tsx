import { ProfilePanel } from "../../../features/profile/edit/ui/ProfilePanel";
import { BlogHeader } from "../../../widgets/header/ui/BlogHeader";
import { useCampusNotes } from "../../feed/model/useCampusNotes";

interface ProfilePageProps {
  model: ReturnType<typeof useCampusNotes>;
}

export function ProfilePage({ model }: ProfilePageProps) {
  return (
    <>
      <BlogHeader isSignedIn={Boolean(model.session)} />
      <main className="profile-main">
        <ProfilePanel
          authError={model.authError}
          profile={model.profile}
          session={model.session}
          onSignOut={model.signOut}
          onUpdateProfile={model.updateProfile}
        />
      </main>
    </>
  );
}
