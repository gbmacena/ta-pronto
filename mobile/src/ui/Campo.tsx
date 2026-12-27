import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { cor, fonte } from "./tema";

type Props = React.ComponentProps<typeof TextInput> & {
  rotulo: string;
  /** Nome lido pelo leitor de tela quando o rótulo visível é curto demais. */
  nome?: string;
  erro?: string;
  dica?: string;
  /** Em listas de campos iguais, o rótulo aparece só na primeira linha. */
  semRotulo?: boolean;
  /** Campo sobre o pano branco: ganha contorno e texto vinho. */
  noPano?: boolean;
  direita?: React.ReactNode;
  campoRef?: React.Ref<TextInput>;
};

export default function Campo({
  rotulo,
  nome,
  erro,
  dica,
  semRotulo,
  noPano,
  direita,
  campoRef,
  style,
  multiline,
  editable = true,
  ...resto
}: Props) {
  const [foco, setFoco] = useState(false);
  const recado = erro || dica;
  return (
    <View>
      {semRotulo ? null : (
        <Text style={[s.rotulo, noPano && { color: cor.linha }]}>{rotulo}</Text>
      )}
      <View
        style={[
          s.caixa,
          noPano && { borderColor: cor.borda },
          !!erro && { borderColor: noPano ? cor.linha : cor.gema },
          !editable && { opacity: 0.6 },
          foco && { borderColor: noPano ? cor.linha : cor.gema },
        ]}
      >
        <TextInput
          ref={campoRef}
          accessibilityLabel={nome || rotulo}
          accessibilityHint={recado}
          style={[s.input, multiline && s.area, style]}
          multiline={multiline}
          editable={editable}
          onFocus={() => setFoco(true)}
          onBlur={() => setFoco(false)}
          selectionColor={cor.linha}
          placeholderTextColor={cor.textoSuave}
          {...resto}
        />
        {direita}
      </View>
      {recado ? (
        <Text
          style={[
            s.recado,
            { color: noPano ? cor.textoSuave : "#fff" },
            !!erro && { color: noPano ? cor.linha : cor.gema, fontFamily: fonte.forte },
          ]}
          accessibilityRole={erro ? "alert" : undefined}
        >
          {recado}
        </Text>
      ) : null}
    </View>
  );
}

/** Campo de senha com o botão de mostrar. */
export function CampoSenha(props: Omit<Props, "direita" | "secureTextEntry">) {
  const [visivel, setVisivel] = useState(false);
  return (
    <Campo
      {...props}
      secureTextEntry={!visivel}
      autoCapitalize="none"
      autoCorrect={false}
      direita={
        <TouchableOpacity
          onPress={() => setVisivel((v) => !v)}
          style={s.olho}
          accessibilityRole="button"
          accessibilityLabel={visivel ? "Esconder senha" : "Mostrar senha"}
        >
          <Feather name={visivel ? "eye" : "eye-off"} size={20} color={cor.linha} />
        </TouchableOpacity>
      }
    />
  );
}

const s = StyleSheet.create({
  rotulo: { fontFamily: fonte.forte, fontSize: 17, color: "#fff", marginBottom: 6 },
  caixa: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: cor.pano,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: cor.pano,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    // O foco aparece na borda da caixa; sem isto a web desenha outra por dentro.
    outlineWidth: 0,
    paddingHorizontal: 12,
    fontFamily: fonte.texto,
    fontSize: 18,
    color: cor.texto,
  },
  area: { minHeight: 150, paddingTop: 12, paddingBottom: 12, textAlignVertical: "top" },
  recado: { fontFamily: fonte.texto, fontSize: 16, lineHeight: 22, marginTop: 5 },
  olho: { width: 48, height: 48, alignItems: "center", justifyContent: "center" },
});
