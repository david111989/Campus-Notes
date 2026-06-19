import type { Profile, UserSession } from "../model/types";
import { authRequest, restRequest } from "../../../shared/api/supabaseClient";

const sessionKey = "campus-notes-session";

interface AuthResponse {
  access_token?: string;
  refresh_token?: string;
  user?: {
    id: string;
    email?: string;
  };
}

const toSession = (response: AuthResponse): UserSession | null => {
  if (!response.access_token || !response.refresh_token || !response.user?.id) return null;

  return {
    accessToken: response.access_token,
    refreshToken: response.refresh_token,
    user: {
      id: response.user.id,
      email: response.user.email ?? "",
    },
  };
};

const fromProfileRow = (row: Record<string, unknown>): Profile => ({
  userId: String(row.user_id),
  email: String(row.email ?? ""),
  displayName: String(row.display_name ?? ""),
  avatarUrl: String(row.avatar_url ?? ""),
  favoriteTopics: Array.isArray(row.favorite_topics) ? row.favorite_topics.map(String) : [],
});

export const authRepository = {
  getStoredSession() {
    const raw = localStorage.getItem(sessionKey);
    if (!raw) return null;

    try {
      return JSON.parse(raw) as UserSession;
    } catch {
      localStorage.removeItem(sessionKey);
      return null;
    }
  },

  saveSession(session: UserSession) {
    localStorage.setItem(sessionKey, JSON.stringify(session));
  },

  clearSession() {
    localStorage.removeItem(sessionKey);
  },

  async signUp(email: string, password: string, displayName: string) {
    const result = await authRequest<AuthResponse>("signup", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
        data: { display_name: displayName },
      }),
    });

    return toSession(result);
  },

  async signIn(email: string, password: string) {
    const result = await authRequest<AuthResponse>("token?grant_type=password", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    const session = toSession(result);
    if (!session) throw new Error("Не удалось получить сессию пользователя.");
    return session;
  },

  async getProfile(session: UserSession) {
    const rows = await restRequest<Record<string, unknown>[]>(
      `profiles?select=*&user_id=eq.${session.user.id}`,
      {},
      session.accessToken,
    );

    if (rows[0]) return fromProfileRow(rows[0]);

    const created = await restRequest<Record<string, unknown>[]>(
      "profiles",
      {
        method: "POST",
        body: JSON.stringify({
          user_id: session.user.id,
          email: session.user.email,
          display_name: session.user.email.split("@")[0],
          avatar_url: "",
          favorite_topics: [],
        }),
      },
      session.accessToken,
    );

    return fromProfileRow(created[0]);
  },

  async updateProfile(session: UserSession, profile: Pick<Profile, "displayName" | "avatarUrl" | "favoriteTopics">) {
    const rows = await restRequest<Record<string, unknown>[]>(
      `profiles?user_id=eq.${session.user.id}`,
      {
        method: "PATCH",
        body: JSON.stringify({
          display_name: profile.displayName.trim(),
          avatar_url: profile.avatarUrl.trim(),
          favorite_topics: profile.favoriteTopics,
        }),
      },
      session.accessToken,
    );

    return fromProfileRow(rows[0]);
  },
};
