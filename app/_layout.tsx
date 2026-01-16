import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { Provider } from "react-redux";
import store, { persistor } from "../store/store";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { PersistGate } from "redux-persist/lib/integration/react";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider
          value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
          <Stack>
            {/* <Stack.Screen
              name="screens/login"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="screens/register"
              options={{ headerShown: false }}
            /> */}
            <Stack.Screen
              name="screens/home"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="screens/character/[id]"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="screens/notes"
              options={{ headerShown: false }}
            />
          </Stack>
          <StatusBar style="auto" />
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}
