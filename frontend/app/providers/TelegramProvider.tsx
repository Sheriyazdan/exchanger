import React, { useEffect } from "react";
import WebApp from "@twa-dev/sdk";
import { useStore } from "../store/useStore"; // Zustand store

export const TelegramProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const setUser = useStore((s) => s.setUser);
  const setTheme = useStore((s) => s.setTheme);

  useEffect(() => {
    const isTelegram = !!window.Telegram?.WebApp;

    if (isTelegram) {
      WebApp.ready();
      setUser(WebApp.initDataUnsafe?.user || null);
      setTheme(WebApp.colorScheme || "light");

      WebApp.onEvent("themeChanged", () => {
        setTheme(WebApp.colorScheme || "light");
      });
    } else {
      setUser({
        id: 1,
        first_name: "Local",
        last_name: "User",
        username: "dev_user",
      });
      setTheme("light");
    }
  }, [setUser, setTheme]);

  return <>{children}</>;
};
