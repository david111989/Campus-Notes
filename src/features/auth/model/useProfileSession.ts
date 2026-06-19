import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { authRepository } from "../../../entities/profile/api/authRepository";
import type { Profile, UserSession } from "../../../entities/profile/model/types";

export function useProfileSession() {
  const [session, setSession] = useState<UserSession | null>(() => authRepository.getStoredSession());
  const [profile, setProfile] = useState<Profile | null>(null);
  const [authError, setAuthError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (session && ["/login", "/signup"].includes(location.pathname)) {
      navigate("/", { replace: true });
    }
  }, [location.pathname, navigate, session]);

  useEffect(() => {
    if (!session) {
      setProfile(null);
      return;
    }

    authRepository
      .getProfile(session)
      .then((loadedProfile) => {
        setProfile(loadedProfile);
        setAuthError("");
      })
      .catch((requestError: Error) => {
        setProfile(null);
        setAuthError(requestError.message);
      });
  }, [session]);

  const signIn = async (email: string, password: string) => {
    setAuthError("");

    try {
      const nextSession = await authRepository.signIn(email, password);
      authRepository.saveSession(nextSession);
      setSession(nextSession);
      navigate("/", { replace: true });
      return true;
    } catch (requestError) {
      setAuthError(requestError instanceof Error ? requestError.message : "Не удалось войти.");
      return false;
    }
  };

  const signUp = async (email: string, password: string, displayName: string) => {
    setAuthError("");

    try {
      const nextSession = await authRepository.signUp(email, password, displayName);

      if (!nextSession) {
        setAuthError("Аккаунт создан. Если включено подтверждение почты, подтвердите email и войдите.");
        return false;
      }

      authRepository.saveSession(nextSession);
      setSession(nextSession);
      navigate("/", { replace: true });
      return true;
    } catch (requestError) {
      setAuthError(requestError instanceof Error ? requestError.message : "Не удалось создать аккаунт.");
      return false;
    }
  };

  const signOut = () => {
    authRepository.clearSession();
    setSession(null);
    setProfile(null);
    navigate("/login", { replace: true });
  };

  const updateProfile = async (nextProfile: Pick<Profile, "displayName" | "avatarUrl" | "favoriteTopics">) => {
    if (!session) return;

    setAuthError("");

    try {
      const saved = await authRepository.updateProfile(session, nextProfile);
      setProfile(saved);
    } catch (requestError) {
      setAuthError(requestError instanceof Error ? requestError.message : "Не удалось сохранить профиль.");
    }
  };

  return {
    authError,
    profile,
    session,
    setAuthError,
    signIn,
    signOut,
    signUp,
    updateProfile,
  };
}
