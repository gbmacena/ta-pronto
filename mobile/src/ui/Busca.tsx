import React, { useState } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { cor, fonte } from "./tema";

type Props = { valor: string; aoMudar: (texto: string) => void };

export default function Busca({ valor, aoMudar }: Props) {
  const [foco, setFoco] = useState(false);
  return (
    <View style={[s.caixa, foco && { borderColor: cor.gema }]}>
      <Feather name="search" size={20} color={cor.linha} />
      <TextInput
        style={s.texto}
        placeholder="Nome ou ingredientes"
        accessibilityLabel="Buscar por nome, categoria ou ingredientes separados por vírgula"
        placeholderTextColor={cor.textoSuave}
        value={valor}
        onChangeText={aoMudar}
        onFocus={() => setFoco(true)}
        onBlur={() => setFoco(false)}
        selectionColor={cor.linha}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {valor ? (
        <TouchableOpacity
          style={s.limpar}
          onPress={() => aoMudar("")}
          accessibilityRole="button"
          accessibilityLabel="Limpar busca"
        >
          <Feather name="x" size={20} color={cor.linha} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  caixa: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: cor.pano,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: cor.pano,
    paddingLeft: 12,
  },
  texto: {
    flex: 1,
    minWidth: 0,
    minHeight: 46,
    // O foco aparece na borda da caixa; sem isto a web desenha outra por dentro.
    outlineWidth: 0,
    marginLeft: 10,
    fontFamily: fonte.texto,
    fontSize: 18,
    color: cor.texto,
  },
  limpar: { width: 48, height: 46, alignItems: "center", justifyContent: "center" },
});
