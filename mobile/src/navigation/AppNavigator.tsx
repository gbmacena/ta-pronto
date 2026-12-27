import { useEffect, useRef } from "react";
import {
  DefaultTheme,
  NavigationContainer,
  useNavigationContainerRef,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import RecipesScreen from "../screens/RecipesScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import CreateRecipeScreen from "../screens/CreateRecipeScreen";
import RecipeDetailScreen from "../screens/RecipeDetailScreen";
import EditProfileScreen from "../screens/EditProfileScreen";
import TabNavigator from "./TabNavigator";
import type { RootStackParamList } from "../types/navigation";
import EditRecipeScreen from "../screens/EditRecipeScreen";
import { useAuth } from "../context/AuthContext";
import { useRecipesStore } from "../store/recipesStore";
import { cor } from "../ui/tema";

// Fundo vinho também entre uma tela e outra.
const tema = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: cor.parede },
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { token } = useAuth();
  const navigation = useNavigationContainerRef<RootStackParamList>();
  const tinhaSessao = useRef(false);

  // A sessão terminou, pelo botão Sair ou pelo servidor: volta para a entrada.
  useEffect(() => {
    if (tinhaSessao.current && !token) {
      useRecipesStore.getState().setRecipes([]);
      navigation.reset({ index: 0, routes: [{ name: "Login" }] });
    }
    tinhaSessao.current = !!token;
  }, [token]);

  return (
    <NavigationContainer ref={navigation} theme={tema}>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Cadastro" component={RegisterScreen} />
        <Stack.Screen name="Receitas" component={RecipesScreen} />
        <Stack.Screen name="Favoritos" component={FavoritesScreen} />
        <Stack.Screen name="Criar Receita" component={CreateRecipeScreen} />
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="DetalheReceita"
          component={RecipeDetailScreen}
        />
        <Stack.Screen name="EditarPerfil" component={EditProfileScreen} />
        <Stack.Screen
          name="EditarReceita"
          component={EditRecipeScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
