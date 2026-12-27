import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import api from "../services/api";
import { emailValido, mensagemDeErro } from "../services/erros";
import type { StackScreenProps } from "../types/navigation";
import { useAviso } from "../ui/Aviso";
import Barrado from "../ui/Barrado";
import Botao from "../ui/Botao";
import Campo, { CampoSenha } from "../ui/Campo";
import Logo from "../ui/Logo";
import Monograma from "../ui/Monograma";
import { MARGEM, cor, fonte } from "../ui/tema";

type Erros = { name?: string; email?: string; password?: string };

export default function RegisterScreen({
  navigation,
}: StackScreenProps<"Cadastro">) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const avisar = useAviso((a) => a.avisar);
  const insets = useSafeAreaInsets();
  const larguraPano = Math.min(useWindowDimensions().width, 480) - MARGEM * 2;

  async function handleRegister() {
    if (loading) return;
    setError("");
    const novos: Erros = {};
    if (!name.trim()) novos.name = "Escreva o seu nome.";
    if (!emailValido(email)) novos.email = "Escreva um e-mail completo, como nome@exemplo.com.";
    if (password.length < 6) novos.password = "A senha precisa de pelo menos 6 caracteres.";
    setErros(novos);
    if (Object.keys(novos).length) return;

    setLoading(true);
    try {
      await api.post("/users", { email: email.trim(), name: name.trim(), password });
      avisar("Conta criada. Agora é só entrar.");
      navigation.replace("Login");
    } catch (e) {
      setError(mensagemDeErro(e, "A conta não foi criada. Confira os dados e tente de novo."));
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={s.tela}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={[s.rolagem, { paddingBottom: insets.bottom + 20 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: larguraPano }}>
          <View style={[s.pano, { paddingTop: insets.top + 22 }]}>
            <Logo ponto={3.4} emLinha />
            <Monograma nome={name} ponto={6} />
          </View>
          <Barrado largura={larguraPano} cor={cor.gema} furo={cor.parede} />
        </View>

        <View style={[s.form, { width: larguraPano }]}>
          <Text style={s.titulo} accessibilityRole="header">
            Criar conta
          </Text>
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
          <CampoSenha
            rotulo="Senha"
            value={password}
            onChangeText={setPassword}
            erro={erros.password}
            dica="Pelo menos 6 caracteres."
            autoComplete="new-password"
            returnKeyType="go"
            onSubmitEditing={handleRegister}
          />
          {error ? (
            <Text style={s.erro} accessibilityRole="alert">
              {error}
            </Text>
          ) : null}
          <Botao onPress={handleRegister} enviando={loading && "Criando conta"}>
            Criar conta
          </Botao>
          <TouchableOpacity
            style={s.link}
            onPress={() => navigation.replace("Login")}
            accessibilityRole="button"
          >
            <Text style={s.linkTexto}>Já tem conta? Entrar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.parede },
  rolagem: { flexGrow: 1, alignItems: "center" },
  pano: {
    backgroundColor: cor.pano,
    paddingHorizontal: 16,
    paddingBottom: 16,
    alignItems: "center",
    gap: 18,
  },
  form: { flex: 1, gap: 14, paddingTop: 20 },
  titulo: { fontFamily: fonte.forte, fontSize: 32, lineHeight: 38, color: "#fff" },
  erro: {
    fontFamily: fonte.forte,
    fontSize: 16,
    lineHeight: 22,
    color: cor.texto,
    backgroundColor: cor.gema,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  link: { minHeight: 48, alignItems: "center", justifyContent: "center" },
  linkTexto: {
    fontFamily: fonte.texto,
    fontSize: 17,
    color: "#fff",
    textDecorationLine: "underline",
  },
});
