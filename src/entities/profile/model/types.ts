export interface UserSession {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
  };
}

export interface Profile {
  userId: string;
  email: string;
  displayName: string;
  avatarUrl: string;
  favoriteTopics: string[];
}
