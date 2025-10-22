import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import GlobalStyles from "./styles/GlobalStyles.js";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 1, // 5 minutes
      // gcTime: 1000 * 60 * 10, // 10 minutes
    },
  },
});

import App from "./App.jsx";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />

      <GlobalStyles />

      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{ zIndex: 9999, marginTop: "1rem" }}
        toastOptions={{
          success: {
            duration: 3000,
          },
          error: {
            duration: 4000,
          },
          style: {
            fontSize: "1.6rem",
            maxWidth: "50rem",
            padding: "1.6rem 2.4rem",
            borderRadius: "0.8rem",
            color: "var(--color-grey-700)",
            background: "var(--color-grey-0)",
          },
        }}
      />

      <App />
    </QueryClientProvider>
  </StrictMode>
);
