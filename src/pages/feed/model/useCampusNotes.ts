import { useProfileSession } from "../../../features/auth/model/useProfileSession";
import { useArticleWorkspace } from "./useArticleWorkspace";

export function useCampusNotes() {
  const auth = useProfileSession();
  const feed = useArticleWorkspace({
    authError: auth.authError,
    profile: auth.profile,
    session: auth.session,
  });

  return {
    ...auth,
    ...feed,
  };
}
