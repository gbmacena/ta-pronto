import React, { useState } from "react";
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
import { emailValido, mensagemDeErro } from "../services/erros";
import type { StackScreenProps } from "../types/navigation";
import { useAviso } from "../ui/Aviso";
import Barra from "../ui/Barra";
import Barrado from "../ui/Barrado";
import Botao from "../ui/Botao";
import Campo from "../ui/Campo";
import Monograma from "../ui/Monograma";
import { MARGEM, cor, fonte } from "../ui/tema";

export default function EditProfileScreen({
  navigation,
}: StackScreenProps<"EditarPerfil">) {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [erros, setErros] = useState<{ name?: string; email?: string }>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const avisar = useAviso((a) => a.avisar);
  const insets = useSafeAreaInsets();
  const largura = Math.min(useWindowDimensions().width, 480) - MARGEM * 2;

  async function handleSave() {
    if (loading) return;
    setError("");
    const novos: typeof erros = {};
    if (!name.trim()) novos.name = "Escreva o seu nome.";
    if (!emailValido(email)) novos.email = "Escreva um e-mail completo, como nome@exemplo.com.";
    setErros(novos);
    if (Object.keys(novos).length) return;

    setLoading(true);
    const dados = { name: name.trim(), email: email.trim() };
    try {
      await api.put(`/users/${user.id}`, dados);
      setUser({ ...user, ...dados });
      avisar("Perfil salvo.");
      navigation.goBack();
    } catch (e) {
      setError(mensagemDeErro(e, "O perfil não foi salvo. Tente de novo."));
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
              autoComplete="name"
              autoCapitalize="words"
            />
            <Campo
              rotulo="E-mail"
              value={email}
              onChangeText={setEmail}
              erro={erros.email}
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
