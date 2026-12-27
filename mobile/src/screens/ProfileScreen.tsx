import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { SEM_CONEXAO, mensagemDeErro } from "../services/erros";
import { useRecipesStore } from "../store/recipesStore";
import type { Recipe } from "../store/recipesStore";
import { useAviso } from "../ui/Aviso";
import Barrado from "../ui/Barrado";
import Botao from "../ui/Botao";
import Confirmar from "../ui/Confirmar";
import Estado from "../ui/Estado";
import Monograma from "../ui/Monograma";
import PontoCruz from "../ui/PontoCruz";
import { bordado } from "../ui/bordado";
import { nomeCategoria } from "../ui/receita";
import { MARGEM, cor, fonte } from "../ui/tema";

export default function ProfileScreen({ navigation }: any) {
  const { user, logout } = useAuth();
  const { fetchRecipes, setRecipes } = useRecipesStore();
  const avisar = useAviso((a) => a.avisar);
  const insets = useSafeAreaInsets();
  const largura = useWindowDimensions().width - MARGEM * 2;
  const [myRecipes, setMyRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const [aExcluir, setAExcluir] = useState<Recipe | null>(null);
  const [excluindo, setExcluindo] = useState(false);
  const [erroExcluir, setErroExcluir] = useState("");

  useFocusEffect(
    useCallback(() => {
      if (user?.id) fetchMyRecipes();
    }, [user?.id])
  );

  async function fetchMyRecipes() {
    setLoading(true);
    try {
      const res = await api.get(`/recipes/by-user/${user.id}`);
      setMyRecipes(res.data);
      setFalhou(false);
    } catch {
      setMyRecipes([]);
      setFalhou(true);
    }
    setLoading(false);
  }

  async function handleDelete() {
    if (!aExcluir) return;
    setErroExcluir("");
    setExcluindo(true);
    try {
      await api.delete(`/recipes/${aExcluir.id}`);
      setMyRecipes((atuais) => atuais.filter((r) => r.id !== aExcluir.id));
      setAExcluir(null);
      avisar("Receita excluída.");
      fetchRecipes(user.id);
    } catch (e) {
      setErroExcluir(mensagemDeErro(e, "A receita não foi excluída. Tente de novo."));
    }
    setExcluindo(false);
  }

  function handleLogout() {
    logout();
    setRecipes([]);
    navigation.getParent()?.reset({ index: 0, routes: [{ name: "Login" }] });
  }

  if (!user) return <View style={s.tela} />;

  const topo = (
    <View style={{ marginBottom: 18 }}>
      <View style={[s.cartao, { paddingTop: insets.top + 20 }]}>
        <Monograma nome={user.name} ponto={6} />
        <Text style={s.nome} accessibilityRole="header">
          {user.name}
        </Text>
        <Text style={s.email}>{user.email}</Text>
        <View style={s.conta}>
          <View style={{ flexGrow: 1 }}>
            <Botao tipo="contorno" onPress={() => navigation.navigate("EditarPerfil")}>
              Editar perfil
            </Botao>
          </View>
          <View style={{ flexGrow: 1 }}>
            <Botao tipo="contorno" onPress={handleLogout}>
              Sair
            </Botao>
          </View>
        </View>
      </View>
      <Barrado largura={largura} cor={cor.gema} furo={cor.parede} />
      <Text style={s.secao} accessibilityRole="header">
        Minhas receitas
      </Text>
    </View>
  );

  return (
    <View style={s.tela}>
      <StatusBar style="light" />
      <FlatList
        data={myRecipes}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={topo}
        contentContainerStyle={{ paddingHorizontal: MARGEM, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const b = bordado(item.category, item.id, item.title);
          return (
            <View style={{ marginBottom: 14 }}>
              <View style={s.pano}>
                <TouchableOpacity
                  style={s.receita}
                  onPress={() => navigation.navigate("DetalheReceita", { id: item.id })}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={`Abrir ${item.title}`}
                >
                  <View style={s.risco}>
                    <PontoCruz risco={b.risco} troca={b.troca} ponto={3.4} />
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={s.titulo}>{item.title}</Text>
                    <Text style={s.categoria}>{nomeCategoria(item.category)}</Text>
                  </View>
                </TouchableOpacity>
                <View style={s.acoes}>
                  <TouchableOpacity
                    style={s.acao}
                    onPress={() => navigation.navigate("EditarReceita", { id: item.id })}
                    accessibilityRole="button"
                    accessibilityLabel={`Editar ${item.title}`}
                  >
                    <Feather name="edit-2" size={17} color={cor.linha} />
                    <Text style={s.acaoTexto}>Editar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={s.acao}
                    onPress={() => {
                      setErroExcluir("");
                      setAExcluir(item);
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={`Excluir ${item.title}`}
                  >
                    <Feather name="trash-2" size={17} color={cor.linha} />
                    <Text style={s.acaoTexto}>Excluir</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <Barrado largura={largura} cor={b.barra} furo={cor.parede} />
            </View>
          );
        }}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator
              size="large"
              color="#fff"
              style={{ marginTop: 24 }}
              accessibilityLabel="Carregando suas receitas"
            />
          ) : falhou ? (
            <Estado
              titulo="Suas receitas não carregaram"
              texto={SEM_CONEXAO}
              acao="Tentar de novo"
              aoAgir={fetchMyRecipes}
            />
          ) : (
            <Estado
              titulo="Você ainda não guardou receitas"
              texto="Elas aparecem aqui para editar ou excluir."
              acao="Escrever a primeira"
              aoAgir={() => navigation.navigate("Criar Receita")}
            />
          )
        }
      />
      <Confirmar
        visivel={!!aExcluir}
        titulo="Excluir esta receita?"
        texto={`“${aExcluir?.title || ""}” sai do app para todo mundo e não dá para recuperar.`}
        confirmar="Excluir receita"
        enviando={excluindo && "Excluindo"}
        erro={erroExcluir}
        aoConfirmar={handleDelete}
        aoCancelar={() => setAExcluir(null)}
      />
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.parede },
  cartao: { backgroundColor: cor.pano, paddingHorizontal: 16, paddingBottom: 18, alignItems: "center" },
  nome: {
    fontFamily: fonte.forte,
    fontSize: 27,
    lineHeight: 33,
    color: cor.linha,
    textAlign: "center",
    alignSelf: "stretch",
    marginTop: 12,
  },
  email: { fontFamily: fonte.texto, fontSize: 17, lineHeight: 24, color: cor.textoSuave, textAlign: "center", alignSelf: "stretch" },
  conta: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 16, alignSelf: "stretch" },
  secao: { fontFamily: fonte.forte, fontSize: 25, lineHeight: 32, color: "#fff", marginTop: 20 },
  pano: { backgroundColor: cor.pano },
  receita: { flexDirection: "row", alignItems: "center", gap: 14, padding: 14, paddingBottom: 12 },
  risco: { width: 72, alignItems: "center" },
  titulo: { fontFamily: fonte.forte, fontSize: 19, lineHeight: 24, color: cor.texto },
  categoria: { fontFamily: fonte.texto, fontSize: 16, lineHeight: 22, color: cor.textoSuave, marginTop: 2 },
  acoes: {
    flexDirection: "row",
    marginHorizontal: 14,
    borderTopWidth: 2,
    borderStyle: "dashed",
    borderColor: cor.risco,
  },
  acao: {
    flex: 1,
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  acaoTexto: { fontFamily: fonte.forte, fontSize: 17, color: cor.linha },
});
