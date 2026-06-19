const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

const getReadableError = (text: string, fallback: string) => {
  if (!text) return fallback;

  try {
    const payload = JSON.parse(text) as { code?: string; error_code?: string; message?: string; msg?: string };
    const code = payload.code ?? payload.error_code;
    const message = payload.message ?? payload.msg ?? "";
    const lowerMessage = message.toLowerCase();

    if (code === "PGRST205" && message.includes("profiles")) {
      return "В Supabase не создана таблица profiles. Выполните SQL из supabase/schema.sql в Supabase SQL Editor.";
    }

    if (code === "PGRST205") {
      return "В Supabase не найдена нужная таблица. Проверьте, что схема базы данных применена.";
    }

    if (code === "user_already_exists") return "Пользователь с таким email уже зарегистрирован.";
    if (lowerMessage.includes("invalid login credentials")) return "Неверный email или пароль.";
    if (lowerMessage.includes("email signups are disabled")) return "Регистрация по email отключена в настройках Supabase.";
    if (lowerMessage.includes("email rate limit exceeded")) {
      return "Слишком много писем подтверждения. Подождите немного или временно отключите подтверждение email в Supabase.";
    }

    return message || fallback;
  } catch {
    return text;
  }
};

export const ensureSupabaseConfig = () => {
  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase не настроен. Заполните VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY в файле .env.");
  }

  return { supabaseUrl, supabaseKey };
};

export const restRequest = async <T,>(path: string, options: RequestInit = {}, accessToken?: string) => {
  const config = ensureSupabaseConfig();

  const response = await fetch(`${config.supabaseUrl}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: config.supabaseKey,
      Authorization: `Bearer ${accessToken ?? config.supabaseKey}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(getReadableError(text, "Supabase вернул ошибку запроса."));
  }

  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
};

export const authRequest = async <T,>(path: string, options: RequestInit = {}, accessToken?: string) => {
  const config = ensureSupabaseConfig();

  const response = await fetch(`${config.supabaseUrl}/auth/v1/${path}`, {
    ...options,
    headers: {
      apikey: config.supabaseKey,
      Authorization: `Bearer ${accessToken ?? config.supabaseKey}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(getReadableError(text, "Supabase Auth вернул ошибку запроса."));
  }

  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
};
