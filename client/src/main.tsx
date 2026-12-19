import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import "./index.css";
import App from "./App.tsx";
import { ApiError } from "./api/request.ts";

const handleUnauthorized = (error: unknown) => {
  if (
    error instanceof ApiError &&
    error.status === 401 &&
    localStorage.getItem("token")
  ) {
    localStorage.removeItem("token");
    queryClient.setQueryData(["me"], null);
  }
};

const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleUnauthorized }),
  mutationCache: new MutationCache({ onError: handleUnauthorized }),
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
