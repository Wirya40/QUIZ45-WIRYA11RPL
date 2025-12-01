"use client";
import { createContext, useContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("Guest");
  const [selectedCategory, setSelectedCategory] = useState("");

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        isLoggedIn,
        setIsLoggedIn,
        userName,
        setUserName,
        selectedCategory,
        setSelectedCategory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
