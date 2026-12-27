import { ThemeProvider } from "../theme/themeChange";
import { Stack } from 'expo-router';
export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false, animation: "none" }} />
    </ThemeProvider>
  );
}