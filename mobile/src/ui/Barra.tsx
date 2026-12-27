import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cor, fonte } from "./tema";

type Props = { titulo?: string; aoVoltar?: () => void; direita?: React.ReactNode };

/** Topo vinho das telas internas. */
export default function Barra({ titulo, aoVoltar, direita }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[s.barra, { paddingTop: insets.top }]}>
      {aoVoltar ? (
        <TouchableOpacity
          style={s.acao}
          onPress={aoVoltar}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <Feather name="arrow-left" size={26} color="#fff" />
        </TouchableOpacity>
      ) : null}
      <Text
        style={[s.titulo, !aoVoltar && { marginLeft: 12 }]}
        accessibilityRole={titulo ? "header" : undefined}
        numberOfLines={1}
      >
        {titulo}
      </Text>
      {direita}
    </View>
  );
}

const s = StyleSheet.create({
  barra: {
    backgroundColor: cor.parede,
    flexDirection: "row",
    alignItems: "center",
    minHeight: 52,
    paddingHorizontal: 8,
    zIndex: 2,
  },
  acao: { width: 52, height: 52, alignItems: "center", justifyContent: "center" },
  titulo: {
    flex: 1,
    fontFamily: fonte.forte,
    fontSize: 23,
    lineHeight: 30,
    paddingVertical: 11,
    color: "#fff",
  },
});
