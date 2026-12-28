import React, { useCallback, useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../types/navigation";
import { useAuth } from "../context/AuthContext";
import { SEM_CONEXAO } from "../services/erros";
import { useRecipesStore } from "../store/recipesStore";
import Busca from "../ui/Busca";
import Estado from "../ui/Estado";
import Logo from "../ui/Logo";
import Varal from "../ui/Varal";
import { CATEGORIAS, filtrar } from "../ui/receita";
import { MARGEM, cor, fonte } from "../ui/tema";

export default function RecipesScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user } = useAuth();
  const userId = user?.id;
  const insets = useSafeAreaInsets();

  const { recipes, loading, falhou, fetchRecipes } = useRecipesStore();
  const [search, setSearch] = useState("");
  const [categoria, setCategoria] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (userId) fetchRecipes();
    }, [userId])
  );

  const visiveis = useMemo(
    () => filtrar(recipes, search, categoria),
    [recipes, search, categoria]
  );

  const topo = (
    <View>
      <View style={s.marca}>
        <Logo ponto={3} cor="#fff" emLinha />
      </View>
      <Busca valor={search} aoMudar={setSearch} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        style={{ marginHorizontal: -MARGEM }}
        contentContainerStyle={s.categorias}
      >
        {[{ valor: null, nome: "Todas" }, ...CATEGORIAS].map((c) => {
          const ativa = categoria === c.valor;
          return (
            <TouchableOpacity
              key={c.nome}
              onPress={() => setCategoria(c.valor)}
              style={s.categoria}
              accessibilityRole="button"
              accessibilityState={{ selected: ativa }}
            >
              <Text style={[s.categoriaTexto, ativa && s.categoriaAtiva]}>
                {c.nome}
              </Text>
              <View style={[s.pesponto, ativa && { borderColor: cor.gema }]} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      {falhou && recipes.length > 0 ? (
        <View style={s.desatualizada} accessibilityRole="alert">
          <Text style={s.desatualizadaTexto}>
            Sem conexão. Estas são as receitas já carregadas.
          </Text>
          <TouchableOpacity
            style={s.denovo}
            onPress={fetchRecipes}
            accessibilityRole="button"
          >
            <Text style={s.denovoTexto}>Tentar de novo</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );

  return (
    <View style={[s.tela, { paddingTop: insets.top }]}>
      <StatusBar style="light" />
      <Varal
        receitas={visiveis}
        busca={search}
        topo={topo}
        carregando={loading && recipes.length === 0}
        aoAbrir={(id) => navigation.navigate("DetalheReceita", { id })}
        vazio={
          falhou && recipes.length === 0 ? (
            <Estado
              titulo="As receitas não carregaram"
              texto={SEM_CONEXAO}
              acao="Tentar de novo"
              aoAgir={fetchRecipes}
            />
          ) : recipes.length === 0 ? (
            <Estado
              titulo="Varal vazio"
              texto="Ninguém guardou receita ainda."
              acao="Escrever a primeira"
              aoAgir={() => navigation.navigate("Criar Receita")}
            />
          ) : (
            <Estado
              titulo="Nenhuma receita encontrada"
              texto="Confira a busca e a categoria. Para vários ingredientes, separe por vírgula: ovo, leite."
              acao="Ver todas"
              aoAgir={() => {
                setSearch("");
                setCategoria(null);
              }}
            />
          )
        }
      />
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.parede },
  marca: { paddingTop: 12, paddingBottom: 12 },
  categorias: { paddingHorizontal: MARGEM - 12, paddingBottom: 6 },
  categoria: { minHeight: 48, paddingHorizontal: 12, justifyContent: "center" },
  categoriaTexto: { fontFamily: fonte.texto, fontSize: 18, color: "#F6DCE4" },
  categoriaAtiva: { fontFamily: fonte.forte, color: "#fff" },
  pesponto: {
    borderTopWidth: 3,
    borderStyle: "dashed",
    borderColor: "transparent",
    marginTop: 3,
  },
  desatualizada: { backgroundColor: cor.gema, borderRadius: 4, paddingHorizontal: 14, paddingTop: 10, marginBottom: 14 },
  desatualizadaTexto: { fontFamily: fonte.texto, fontSize: 17, lineHeight: 23, color: cor.texto },
  denovo: { minHeight: 48, justifyContent: "center", alignSelf: "flex-start" },
  denovoTexto: {
    fontFamily: fonte.forte,
    fontSize: 17,
    color: cor.texto,
    textDecorationLine: "underline",
  },
});
