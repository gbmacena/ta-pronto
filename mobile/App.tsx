import React, { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./src/navigation/AppNavigator";
import { AuthProvider } from "./src/context/AuthContext";
import Aviso from "./src/ui/Aviso";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { AveriaSerifLibre_400Regular } from "@expo-google-fonts/averia-serif-libre/400Regular";
import { AveriaSerifLibre_700Bold } from "@expo-google-fonts/averia-serif-libre/700Bold";

// A abertura fica na tela até as fontes carregarem.
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [prontas, erro] = useFonts({
    AveriaSerifLibre_400Regular,
    AveriaSerifLibre_700Bold,
  });
  // Se a fonte falhar, o app abre com a do sistema em vez de travar.
  const pronto = prontas || !!erro;
  useEffect(() => {
    if (pronto) SplashScreen.hideAsync().catch(() => {});
  }, [pronto]);

  if (!pronto) return null;

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="light" />
        <AppNavigator />
        <Aviso />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
