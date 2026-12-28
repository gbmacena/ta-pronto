import React, { useCallback, useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import api from "../services/api";
import { SEM_CONEXAO } from "../services/erros";
import type { RootStackParamList } from "../types/navigation";
import { useAuth } from "../context/AuthContext";
import { useRecipesStore } from "../store/recipesStore";
import type { Recipe } from "../store/recipesStore";
import Busca from "../ui/Busca";
import Estado from "../ui/Estado";
import Varal from "../ui/Varal";
import { filtrar } from "../ui/receita";
import { cor, fonte } from "../ui/tema";

export default function FavoritesScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user } = useAuth();
  const userId = user?.id;
  const insets = useSafeAreaInsets();
  const excluidas = useRecipesStore((r) => r.excluidas);
  const [carregadas, setCarregadas] = useState<Recipe[]>([]);
  const favorites = useMemo(
    () => carregadas.filter((r) => !excluidas.includes(r.id)),
    [carregadas, excluidas]
  );
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [falhou, setFalhou] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (userId) fetchFavorites();
    }, [userId])
  );

  async function fetchFavorites() {
    setLoading(true);
    try {
      const res = await api.get("/recipes", {
        params: { onlyFavorites: true },
      });
      setCarregadas(res.data);
      setFalhou(false);
    } catch {
      setCarregadas([]);
      setFalhou(true);
    }
    setLoading(false);
  }

  const visiveis = useMemo(
    () => filtrar(favorites, search, null),
    [favorites, search]
  );

  const topo = (
    <View style={s.topo}>
      <Text style={s.titulo} accessibilityRole="header">
        Favoritos
      </Text>
      <Busca valor={search} aoMudar={setSearch} />
    </View>
  );

  return (
    <View style={[s.tela, { paddingTop: insets.top }]}>
      <StatusBar style="light" />
      <Varal
        receitas={visiveis}
        busca={search}
        topo={topo}
        carregando={loading && favorites.length === 0}
        aoAbrir={(id) => navigation.navigate("DetalheReceita", { id })}
        vazio={
          falhou ? (
            <Estado
              titulo="Os favoritos não carregaram"
              texto={SEM_CONEXAO}
              acao="Tentar de novo"
              aoAgir={fetchFavorites}
            />
          ) : favorites.length === 0 ? (
            <Estado
              titulo="Nenhum favorito ainda"
              texto="Abra uma receita e toque no coração para guardar aqui."
            />
          ) : (
            <Estado
              titulo="Nenhum favorito encontrado"
              texto="Confira a busca. Para vários ingredientes, separe por vírgula: ovo, leite."
              acao="Ver todos"
              aoAgir={() => setSearch("")}
            />
          )
        }
      />
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.parede },
  topo: { paddingTop: 10, paddingBottom: 20, gap: 12 },
  titulo: { fontFamily: fonte.forte, fontSize: 32, lineHeight: 40, color: "#fff" },
});
