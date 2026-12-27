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
        headerTitleAlign: "center",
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
        tabBarStyle: {
          height: 64 + insets.bottom,
          paddingTop: 6,
          paddingBottom: insets.bottom + 6,
          backgroundColor: cor.paredeFunda,
          borderTopWidth: 0,
        },
      })}
    >
      <Tab.Screen
        name="Receitas"
        component={RecipesScreen}
        options={{
          title: "Receitas",
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Favoritos"
        component={FavoritesScreen}
        options={{
          title: "Favoritos",
          headerTitleStyle: { color: cor.linha, fontFamily: fonte.forte },
        }}
      />
      <Tab.Screen
        name="Criar Receita"
        component={CreateRecipeScreen}
        options={{
          title: "Criar Receita",
          tabBarLabel: "Criar",
          headerTitleStyle: { color: cor.linha, fontFamily: fonte.forte },
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={ProfileScreen}
        options={{
          title: "Perfil",
          headerTitleStyle: { color: cor.linha, fontFamily: fonte.forte },
        }}
      />
    </Tab.Navigator>
  );
}
