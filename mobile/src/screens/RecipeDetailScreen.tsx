import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Feather, FontAwesome } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import api from "../services/api";
import type { StackScreenProps } from "../types/navigation";
import { useAuth } from "../context/AuthContext";
import { useRecipesStore } from "../store/recipesStore";
import Barrado from "../ui/Barrado";
import PontoCruz from "../ui/PontoCruz";
import { bordado } from "../ui/bordado";
import { nomeCategoria, passos } from "../ui/receita";
import { MARGEM, cor, fonte } from "../ui/tema";

export default function RecipeDetailScreen({
  route,
  navigation,
}: StackScreenProps<"DetalheReceita">) {
  const { id } = route.params;
  const { user } = useAuth();
  const userId = user?.id;
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const { recipes, fetchRecipes, updateRecipe } = useRecipesStore();
  const [loading, setLoading] = useState(true);
  const [recipe, setRecipe] = useState<any>(null);

  useEffect(() => {
    const found = recipes.find((r) => r.id === id);
    if (found) {
      setRecipe(found);
      setLoading(false);
    } else {
      fetchRecipe();
    }
  }, [id, recipes]);

  async function fetchRecipe() {
    setLoading(true);
    try {
      const res = await api.get(`/recipes/${id}`, { params: { userId } });
      setRecipe(res.data);
      updateRecipe(res.data);
    } catch (e) {
      setRecipe(null);
    }
    setLoading(false);
  }

  async function handleToggleFavorite(recipeId: string, userLiked: boolean) {
    if (!userId) {
      Alert.alert("Erro", "Usuário não identificado.");
      return;
    }
    try {
      let updatedRecipe;
      if (userLiked) {
        await api.delete(`/recipes/${recipeId}/favorite`, { data: { userId } });
        updatedRecipe = { ...recipe, userLiked: false };
      } else {
        await api.post(`/recipes/${recipeId}/favorite`, { userId });
        updatedRecipe = { ...recipe, userLiked: true };
      }
      setRecipe(updatedRecipe);
      updateRecipe(updatedRecipe);
    } catch (e) {
      Alert.alert("Erro", "Erro ao atualizar favorito. Tente novamente.");
    }
  }

  const barra = (
    <View style={[s.barra, { paddingTop: insets.top }]}>
      <TouchableOpacity
        style={s.acao}
        onPress={() => navigation.goBack()}
        accessibilityRole="button"
        accessibilityLabel="Voltar"
      >
        <Feather name="arrow-left" size={26} color="#fff" />
      </TouchableOpacity>
      {recipe ? (
        <TouchableOpacity
          style={s.acao}
          onPress={() => handleToggleFavorite(recipe.id, recipe.userLiked)}
          accessibilityRole="button"
          accessibilityState={{ selected: !!recipe.userLiked }}
          accessibilityLabel={
            recipe.userLiked ? "Tirar dos favoritos" : "Guardar nos favoritos"
          }
        >
          <FontAwesome
            name={recipe.userLiked ? "heart" : "heart-o"}
            size={26}
            color={recipe.userLiked ? cor.gema : "#fff"}
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );

  if (loading || !recipe) {
    return (
      <View style={s.tela}>
        <StatusBar style="light" />
        {barra}
        <View style={s.centro}>
          {loading ? (
            <ActivityIndicator size="large" color={cor.linha} />
          ) : (
            <Text style={s.texto}>Receita não encontrada.</Text>
          )}
        </View>
      </View>
    );
  }

  const b = bordado(recipe.category, recipe.id);
  const preparo = passos(recipe.instructions);

  return (
    <View style={s.tela}>
      <StatusBar style="light" />
      {barra}
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}>
        <Barrado largura={width} cor={cor.parede} furo={cor.pano} />
        <View style={s.abertura}>
          <PontoCruz risco={b.risco} troca={b.troca} ponto={11} />
        </View>
        <View style={s.corpo}>
          <Text style={s.titulo} accessibilityRole="header">
            {recipe.title}
          </Text>
          <Text style={s.categoria}>{nomeCategoria(recipe.category)}</Text>
          {recipe.description ? (
            <Text style={[s.texto, { marginTop: 12 }]}>{recipe.description}</Text>
          ) : null}

          <Text style={s.secao} accessibilityRole="header">
            Ingredientes
          </Text>
          {recipe.ingredients && recipe.ingredients.length > 0 ? (
            recipe.ingredients.map((ing: any, idx: number) => (
              <View key={idx} style={s.ingrediente}>
                <Text style={s.quantidade}>{ing.quantity}</Text>
                <Text style={s.nome}>{ing.name}</Text>
              </View>
            ))
          ) : (
            <Text style={s.texto}>Sem ingredientes cadastrados.</Text>
          )}

          <Text style={s.secao} accessibilityRole="header">
            Modo de preparo
          </Text>
          {preparo.length > 1 ? (
            preparo.map((p, i) => (
              <View key={i} style={s.passo}>
                <Text style={s.numero}>{i + 1}</Text>
                <Text style={[s.texto, { flex: 1 }]}>{p}</Text>
              </View>
            ))
          ) : (
            <Text style={s.texto}>
              {preparo[0] || "Sem modo de preparo cadastrado."}
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.pano },
  centro: { flex: 1, alignItems: "center", justifyContent: "center" },
  barra: {
    backgroundColor: cor.parede,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    zIndex: 2,
  },
  acao: { width: 52, height: 52, alignItems: "center", justifyContent: "center" },
  abertura: { alignItems: "center", paddingTop: 20, paddingBottom: 26 },
  corpo: { paddingHorizontal: MARGEM },
  titulo: { fontFamily: fonte.forte, fontSize: 34, lineHeight: 39, color: cor.linha },
  categoria: { fontFamily: fonte.texto, fontSize: 18, color: cor.textoSuave, marginTop: 6 },
  secao: { fontFamily: fonte.forte, fontSize: 25, color: cor.linha, marginTop: 34, marginBottom: 6 },
  texto: { fontFamily: fonte.texto, fontSize: 19, lineHeight: 28, color: cor.texto },
  ingrediente: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 14,
    paddingVertical: 11,
    borderBottomWidth: 2,
    borderStyle: "dashed",
    borderColor: cor.risco,
  },
  quantidade: { width: 128, fontFamily: fonte.forte, fontSize: 19, lineHeight: 26, color: cor.texto },
  nome: { flex: 1, fontFamily: fonte.texto, fontSize: 19, lineHeight: 26, color: cor.texto },
  passo: { flexDirection: "row", gap: 14, marginTop: 12 },
  numero: { width: 26, fontFamily: fonte.forte, fontSize: 25, lineHeight: 28, color: cor.linha },
});
