import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import RecipesScreen from "../screens/RecipesScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import CreateRecipeScreen from "../screens/CreateRecipeScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cor, fonte } from "../ui/tema";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Feather.glyphMap = "home";
          if (route.name === "Receitas") iconName = "book-open";
          if (route.name === "Favoritos") iconName = "heart";
          if (route.name === "Criar Receita") iconName = "plus-circle";
          if (route.name === "Perfil") iconName = "user";
          return <Feather name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: cor.gema,
        tabBarInactiveTintColor: "#F6DCE4",
        tabBarLabelStyle: { fontFamily: fonte.forte, fontSize: 13, lineHeight: 17 },
        // A barra não sobe junto com o teclado, para sobrar espaço no formulário.
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          height: 64 + insets.bottom,
          paddingTop: 6,
          paddingBottom: insets.bottom + 6,
          backgroundColor: cor.paredeFunda,
          borderTopWidth: 0,
        },
      })}
    >
      <Tab.Screen name="Receitas" component={RecipesScreen} />
      <Tab.Screen name="Favoritos" component={FavoritesScreen} />
      <Tab.Screen
        name="Criar Receita"
        component={CreateRecipeScreen}
        options={{ tabBarLabel: "Criar" }}
      />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
