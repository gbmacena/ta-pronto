import React from "react";
import { StatusBar } from "expo-status-bar";
import AppNavigator from "./src/navigation/AppNavigator";
import { AuthProvider } from "./src/context/AuthContext";
import { useFonts } from "expo-font";
import { AveriaSerifLibre_400Regular } from "@expo-google-fonts/averia-serif-libre/400Regular";
import { AveriaSerifLibre_700Bold } from "@expo-google-fonts/averia-serif-libre/700Bold";

export default function App() {
  const [prontas, erro] = useFonts({
    AveriaSerifLibre_400Regular,
    AveriaSerifLibre_700Bold,
  });
  // Se a fonte falhar, o app abre com a do sistema em vez de travar.
  if (!prontas && !erro) return null;

  return (
    <AuthProvider>
      <StatusBar style="auto" />
      <AppNavigator />
    </AuthProvider>
  );
}
