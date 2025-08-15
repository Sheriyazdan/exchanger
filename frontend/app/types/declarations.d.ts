import type WebApp from "@twa-dev/sdk";

declare global {
  interface Window {
    Telegram?: {
      WebApp: typeof WebApp;
    };
  }
}

declare module "*.css";

export {};
