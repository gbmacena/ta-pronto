import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../types/navigation";
import { useAuth } from "../context/AuthContext";
import { useRecipesStore } from "../store/recipesStore";
import type { Recipe } from "../store/recipesStore";
import Logo from "../ui/Logo";
import PanoReceita from "../ui/PanoReceita";
import { CATEGORIAS } from "../ui/receita";
import { MARGEM, cor, fonte } from "../ui/tema";

const VAO = 14;

export default function RecipesScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user } = useAuth();
  const userId = user?.id;

  const { recipes, loading, fetchRecipes } = useRecipesStore();
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState<Recipe[]>([]);
  const [categoria, setCategoria] = useState<string | null>(null);
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const largura = (width - MARGEM * 2 - VAO) / 2;
  const visiveis = categoria
    ? filtered.filter((r) => r.category === categoria)
    : filtered;

  useEffect(() => {
    fetchRecipes(userId);
  }, [userId]);

  useEffect(() => {
    setFiltered(
      !search
        ? recipes
        : recipes.filter(
            (r) =>
              r.title.toLowerCase().includes(search.toLowerCase()) ||
              (r.category &&
                r.category.toLowerCase().includes(search.toLowerCase()))
          )
    );
  }, [search, recipes]);

  function handleSearch(text: string) {
    setSearch(text);
  }

  const topo = (
    <View>
      <View style={s.marca}>
        <Logo ponto={3} cor="#fff" emLinha />
      </View>
      <View style={s.busca}>
        <Feather name="search" size={20} color={cor.linha} />
        <TextInput
          style={s.buscaTexto}
          placeholder="Buscar pelo nome"
          accessibilityLabel="Buscar receita pelo nome"
          placeholderTextColor={cor.textoSuave}
          value={search}
          onChangeText={handleSearch}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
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
    </View>
  );

  return (
    <View style={[s.tela, { paddingTop: insets.top }]}>
      <StatusBar style="light" />
      <FlatList
        data={loading ? [] : visiveis}
        numColumns={2}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={topo}
        columnWrapperStyle={s.varal}
        contentContainerStyle={s.lista}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <PanoReceita
            receita={item}
            largura={largura}
            corda={index % 2 === 0 ? width : undefined}
            onPress={() =>
              navigation.navigate("DetalheReceita", { id: item.id })
            }
          />
        )}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator size="large" color="#fff" style={{ marginTop: 48 }} />
          ) : (
            <View style={s.vazio}>
              <View style={s.corda} />
              <Text style={s.vazioTitulo}>Varal vazio</Text>
              <Text style={s.vazioTexto}>
                {search || categoria
                  ? "Nenhuma receita encontrada."
                  : "Ainda não há receitas. Crie a primeira em Criar."}
              </Text>
            </View>
          )
        }
      />
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.parede },
  lista: { paddingHorizontal: MARGEM, paddingBottom: 28 },
  marca: { paddingTop: 18, paddingBottom: 16 },
  busca: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: cor.pano,
    borderRadius: 4,
    paddingHorizontal: 14,
  },
  buscaTexto: {
    flex: 1,
    minHeight: 48,
    marginLeft: 10,
    fontFamily: fonte.texto,
    fontSize: 18,
    color: cor.texto,
  },
  categorias: { paddingHorizontal: MARGEM, gap: 20, paddingTop: 6, paddingBottom: 12 },
  categoria: { minHeight: 48, minWidth: 48, justifyContent: "center" },
  categoriaTexto: { fontFamily: fonte.texto, fontSize: 18, color: "#F6DCE4" },
  categoriaAtiva: { fontFamily: fonte.forte, color: "#fff" },
  pesponto: {
    borderTopWidth: 3,
    borderStyle: "dashed",
    borderColor: "transparent",
    marginTop: 3,
  },
  varal: {
    gap: VAO,
    marginHorizontal: -MARGEM,
    paddingHorizontal: MARGEM,
    marginBottom: 22,
  },
  vazio: { alignItems: "center", paddingTop: 20, gap: 8 },
  corda: { alignSelf: "stretch", marginHorizontal: -MARGEM, height: 2, backgroundColor: "#fff", marginBottom: 28 },
  vazioTitulo: { fontFamily: fonte.forte, fontSize: 24, color: "#fff" },
  vazioTexto: { fontFamily: fonte.texto, fontSize: 18, lineHeight: 25, color: "#fff", textAlign: "center" },
});
