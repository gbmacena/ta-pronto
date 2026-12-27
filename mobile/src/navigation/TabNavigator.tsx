import React from "react";
import { Text, useWindowDimensions } from "react-native";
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
  const { width, fontScale } = useWindowDimensions();
  // A letra cresce com a do sistema até "Favoritos" ocupar a largura da aba.
  const letra = Math.max(13, Math.min(13 * fontScale, (width / 4 - 6) / 4.7));
  const linha = Math.ceil(letra * 1.3);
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
        tabBarLabel: ({ color }) => (
          <Text
            allowFontScaling={false}
            numberOfLines={1}
            style={{ fontFamily: fonte.forte, fontSize: letra, lineHeight: linha, color }}
          >
            {route.name === "Criar Receita" ? "Criar" : route.name}
          </Text>
        ),
        tabBarItemStyle: { paddingHorizontal: 0 },
        // A barra não sobe junto com o teclado, para sobrar espaço no formulário.
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          height: 47 + linha + insets.bottom,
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
      />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
