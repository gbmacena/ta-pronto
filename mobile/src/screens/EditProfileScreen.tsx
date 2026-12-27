import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { erroDoEmail, erroDoNome, mensagemDeErro } from "../services/erros";
import type { StackScreenProps } from "../types/navigation";
import { useAviso } from "../ui/Aviso";
import Barra from "../ui/Barra";
import Barrado from "../ui/Barrado";
import Botao from "../ui/Botao";
import Campo from "../ui/Campo";
import GuardaSaida from "../ui/GuardaSaida";
import Monograma from "../ui/Monograma";
import { MARGEM, cor, fonte } from "../ui/tema";

export default function EditProfileScreen({
  navigation,
}: StackScreenProps<"EditarPerfil">) {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  // Depois de uma tentativa inválida, cada recado some assim que o campo fica certo.
  const [conferir, setConferir] = useState(false);
  const [salvo, setSalvo] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const avisar = useAviso((a) => a.avisar);
  const insets = useSafeAreaInsets();
  const largura = Math.min(useWindowDimensions().width, 480) - MARGEM * 2;

  const erros = conferir ? { name: erroDoNome(name), email: erroDoEmail(email) } : {};
  const mudou =
    name.trim() !== (user?.name || "") || email.trim() !== (user?.email || "");

  // Quem já saiu durante o envio não pode ter a tela em que está fechada.
  useEffect(() => {
    if (salvo && navigation.isFocused()) navigation.goBack();
  }, [salvo]);

  async function handleSave() {
    if (loading) return;
    setError("");
    const invalido = !!(erroDoNome(name) || erroDoEmail(email));
    setConferir(invalido);
    if (invalido) return;

    setLoading(true);
    const dados = { name: name.trim(), email: email.trim() };
    try {
      await api.put(`/users/${user.id}`, dados);
      // Se a pessoa saiu da conta durante o envio, ela continua fora.
      setUser((atual: any) => atual && { ...atual, ...dados });
      avisar("Perfil salvo.");
      setSalvo(true);
    } catch (e) {
      const texto = mensagemDeErro(e, "O perfil não foi salvo. Tente de novo.");
      setError(texto);
      if (!navigation.isFocused()) avisar(`O perfil não foi salvo. ${texto}`);
      setLoading(false);
    }
  }

  return (
    <View style={s.tela}>
      <StatusBar style="light" />
      <Barra titulo="Editar perfil" aoVoltar={() => navigation.goBack()} />
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={[s.rolagem, { paddingBottom: insets.bottom + 24 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={{ width: largura }}>
            <View style={s.pano}>
              <Monograma nome={name} ponto={6} />
            </View>
            <Barrado largura={largura} cor={cor.gema} furo={cor.parede} />
          </View>
          <View style={[s.form, { width: largura }]}>
            <Campo
              rotulo="Nome"
              value={name}
              onChangeText={setName}
              erro={erros.name}
              editable={!loading}
              autoComplete="name"
              autoCapitalize="words"
            />
            <Campo
              rotulo="E-mail"
              value={email}
              onChangeText={setEmail}
              erro={erros.email}
              editable={!loading}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            {error ? (
              <Text style={s.erro} accessibilityRole="alert">
                {error}
              </Text>
            ) : null}
            <View style={{ marginTop: 6 }}>
              <Botao onPress={handleSave} enviando={loading && "Salvando"}>
                Salvar perfil
              </Botao>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <GuardaSaida mudou={mudou && !salvo} enviando={loading} />
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.parede },
  rolagem: { flexGrow: 1, alignItems: "center" },
  pano: { backgroundColor: cor.pano, paddingVertical: 20, alignItems: "center" },
  form: { gap: 16, paddingTop: 22 },
  erro: {
    fontFamily: fonte.forte,
    fontSize: 16,
    lineHeight: 22,
    color: cor.texto,
    backgroundColor: cor.gema,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
});
