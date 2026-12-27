import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext<any>(null);

export function ThemeProvider({ children }: any) {
  const [colorScheme, setColorScheme] = useState("white");
  const [accentColor, setAccentColor] = useState("#3478F6");

  return (
    <ThemeContext.Provider
      value={{
        colorScheme,
        setColorScheme,
        accentColor,
        setAccentColor,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme должен использоваться внутри ThemeProvider");
  }

  return context;
}