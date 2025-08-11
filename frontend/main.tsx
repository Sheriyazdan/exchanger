import React from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { RouterProvider } from '@tanstack/router';

// import router from './app/router';
import { TelegramProvider } from "./app/providers/TelegramProvider";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <TelegramProvider>
        hellow
        {/* <RouterProvider router={router} /> */}
      </TelegramProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
