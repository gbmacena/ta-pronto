import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import api from "../services/api";
import { SEM_CONEXAO, mensagemDeErro, semResposta } from "../services/erros";
import type { StackScreenProps } from "../types/navigation";
import { useAuth } from "../context/AuthContext";
import { useRecipesStore } from "../store/recipesStore";
import { useAviso } from "../ui/Aviso";
import Barra from "../ui/Barra";
import Barrado from "../ui/Barrado";
import Estado from "../ui/Estado";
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
  const { width, fontScale } = useWindowDimensions();
  // Com a letra bem aumentada, a quantidade fica em cima do ingrediente.
  const empilha = fontScale > 1.3;

  const { recipes, updateRecipe } = useRecipesStore();
  const [loading, setLoading] = useState(true);
  const [recipe, setRecipe] = useState<any>(null);
  const [falhou, setFalhou] = useState(false);
  const [mudando, setMudando] = useState(false);
  const avisar = useAviso((a) => a.avisar);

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
      setFalhou(semResposta(e));
    }
    setLoading(false);
  }

  async function handleToggleFavorite(recipeId: string, userLiked: boolean) {
    if (!userId) {
      avisar("Entre de novo para guardar favoritos.");
      return;
    }
    setMudando(true);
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
      avisar(mensagemDeErro(e, "O favorito não mudou. Tente de novo."));
    }
    setMudando(false);
  }

  const barra = (
    <Barra
      aoVoltar={() => navigation.goBack()}
      direita={
        recipe ? (
          <TouchableOpacity
            style={s.acao}
            onPress={() => handleToggleFavorite(recipe.id, recipe.userLiked)}
            disabled={mudando}
            accessibilityRole="button"
            accessibilityState={{ selected: !!recipe.userLiked, busy: mudando }}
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
        ) : undefined
      }
    />
  );

  if (loading || !recipe) {
    return (
      <View style={s.tela}>
        <StatusBar style="light" />
        {barra}
        <View style={s.centro}>
          {loading ? (
            <ActivityIndicator
              size="large"
              color={cor.linha}
              accessibilityLabel="Carregando receita"
            />
          ) : (
            <Estado
              noPano
              titulo={falhou ? "A receita não carregou" : "Receita não encontrada"}
              texto={falhou ? SEM_CONEXAO : "Ela pode ter sido excluída por quem a criou."}
              acao={falhou ? "Tentar de novo" : "Voltar"}
              aoAgir={falhou ? fetchRecipe : () => navigation.goBack()}
            />
          )}
        </View>
      </View>
    );
  }

  const b = bordado(recipe.category, recipe.id, recipe.title);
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
              <View key={idx} style={[s.ingrediente, empilha && s.empilhado]}>
                <Text style={[s.quantidade, empilha ? { width: "100%" } : { width: 128 * fontScale }]}>{ing.quantity}</Text>
                <Text style={[s.nome, empilha && s.nomeEmpilhado]}>{ing.name}</Text>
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
                <Text style={[s.texto, { flex: 1, minWidth: 0 }]}>{p}</Text>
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
  centro: { flex: 1, justifyContent: "center", paddingHorizontal: MARGEM },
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
  empilhado: { flexDirection: "column", alignItems: "stretch", gap: 0 },
  nomeEmpilhado: { flex: 0, flexBasis: "auto" },
  quantidade: { flexShrink: 0, fontFamily: fonte.forte, fontSize: 19, lineHeight: 26, color: cor.texto },
  // minWidth: palavra única muito longa quebra em vez de sair da tela.
  nome: { flex: 1, minWidth: 0, fontFamily: fonte.texto, fontSize: 19, lineHeight: 26, color: cor.texto },
  passo: { flexDirection: "row", gap: 14, marginTop: 12 },
  numero: { width: 26, fontFamily: fonte.forte, fontSize: 25, lineHeight: 28, color: cor.linha },
});
