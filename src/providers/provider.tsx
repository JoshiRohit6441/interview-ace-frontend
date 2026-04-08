"use client";

import { HeroUIProvider } from "@heroui/react";
import { Provider } from "react-redux";
import { store } from "../redux/store";
import AuthProvider from "./AuthProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Provider store={store}>
        <AuthProvider>
          <HeroUIProvider>{children}</HeroUIProvider>
        </AuthProvider>
      </Provider>
    </>
  );
}
