import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";
import type { StackScreenProps } from "../types/navigation";
import Barrado from "../ui/Barrado";
import Campo from "../ui/Campo";
import Logo from "../ui/Logo";
import PontoCruz from "../ui/PontoCruz";
import { FLOR, MOTIVOS } from "../ui/riscos";
import { MARGEM, cor, fonte } from "../ui/tema";

export default function LoginScreen({ navigation }: StackScreenProps<"Login">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const insets = useSafeAreaInsets();
  const larguraPano = Math.min(useWindowDimensions().width, 480) - MARGEM * 2;
  const ponto = Math.floor(((larguraPano - 36) / 44) * 2) / 2;

  const handleLogin = async () => {
    setError("");
    if (!email || !password) {
      setError("Preencha todos os campos.");
      return;
    }
    try {
      await login(email, password);
      navigation.replace("Main");
    } catch (e: any) {
      setError("E-mail ou senha inválidos.");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={s.tela}
    >
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={[s.rolagem, { paddingBottom: insets.bottom + 20 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: larguraPano }}>
          <View style={[s.pano, { paddingTop: insets.top + 24 + ponto * 7 }]}>
            <View style={[s.panela, { top: insets.top + 24 }]}>
              <PontoCruz risco={MOTIVOS.ALMOCO} ponto={ponto} />
            </View>
            <Logo ponto={ponto} />
            <View style={s.canteiro}>
              {[0, 1, 2, 3, 4].map((i) => (
                <PontoCruz
                  key={i}
                  risco={FLOR}
                  ponto={ponto / 2}
                  troca={i % 2 ? { r: "a" } : undefined}
                />
              ))}
            </View>
          </View>
          <Barrado largura={larguraPano} cor={cor.gema} furo={cor.parede} />
        </View>

        <View style={[s.form, { width: larguraPano }]}>
          <Text style={s.frase}>
            As receitas de casa, no celular.
          </Text>
          <Campo
            rotulo="E-mail"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <Campo
            rotulo="Senha"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            onSubmitEditing={handleLogin}
            direita={
              <TouchableOpacity
                onPress={() => setShowPassword((prev) => !prev)}
                style={s.olho}
                accessibilityRole="button"
                accessibilityLabel={
                  showPassword ? "Esconder senha" : "Mostrar senha"
                }
              >
                <Feather
                  name={showPassword ? "eye" : "eye-off"}
                  size={20}
                  color={cor.linha}
                />
              </TouchableOpacity>
            }
          />
          {error ? (
            <Text style={s.erro} accessibilityRole="alert">
              {error}
            </Text>
          ) : null}
          <TouchableOpacity
            style={s.botao}
            onPress={handleLogin}
            activeOpacity={0.85}
            accessibilityRole="button"
          >
            <Text style={s.botaoTexto}>Entrar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={s.link}
            onPress={() => navigation.replace("Cadastro")}
            accessibilityRole="button"
          >
            <Text style={s.linkTexto}>Não tem conta? Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.parede },
  rolagem: { flexGrow: 1, alignItems: "center" },
  pano: { backgroundColor: cor.pano, paddingHorizontal: 18, paddingBottom: 18 },
  panela: { position: "absolute", right: 18 },
  canteiro: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
  form: { flex: 1, justifyContent: "flex-end", gap: 14, paddingTop: 18 },
  frase: { fontFamily: fonte.texto, fontSize: 19, lineHeight: 26, color: "#fff" },
  olho: { width: 48, height: 48, alignItems: "center", justifyContent: "center" },
  erro: {
    fontFamily: fonte.forte,
    fontSize: 16,
    color: cor.texto,
    backgroundColor: cor.gema,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  botao: {
    minHeight: 54,
    borderRadius: 4,
    backgroundColor: cor.gema,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  botaoTexto: { fontFamily: fonte.forte, fontSize: 20, color: cor.texto },
  link: { minHeight: 48, alignItems: "center", justifyContent: "center" },
  linkTexto: {
    fontFamily: fonte.texto,
    fontSize: 17,
    color: "#fff",
    textDecorationLine: "underline",
  },
});
