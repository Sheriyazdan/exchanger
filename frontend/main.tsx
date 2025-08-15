import React from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TelegramProvider } from "./app/providers/TelegramProvider";
import { MobileFrameProvider } from "./app/providers/MobileFrameProvider";

import "./app/styles/index.css";
import StartPage from "./pages/StartPage/FormPage";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <TelegramProvider>
        <MobileFrameProvider>
          <StartPage />
        </MobileFrameProvider>
      </TelegramProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
