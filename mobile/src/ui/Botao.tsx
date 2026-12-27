import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import { cor, fonte } from "./tema";

type Props = {
  children: string;
  onPress: () => void;
  /** Troca o texto e trava o botão enquanto o pedido está em andamento. */
  enviando?: string | false;
  desligado?: boolean;
  tipo?: "gema" | "vinho" | "contorno" | "contornoClaro";
};

export default function Botao({
  children,
  onPress,
  enviando,
  desligado,
  tipo = "gema",
}: Props) {
  const tinta = { gema: cor.texto, vinho: "#fff", contorno: cor.linha, contornoClaro: "#fff" }[tipo];
  const parado = !!enviando || desligado;
  return (
    <TouchableOpacity
      style={[s.botao, s[tipo], desligado && !enviando && { opacity: 0.5 }]}
      onPress={onPress}
      disabled={parado}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityState={{ disabled: parado, busy: !!enviando }}
    >
      {enviando ? <ActivityIndicator color={tinta} /> : null}
      <Text style={[s.texto, { color: tinta }]}>{enviando || children}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  botao: {
    minHeight: 54,
    borderRadius: 4,
    paddingHorizontal: 18,
    paddingVertical: 10,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  gema: { backgroundColor: cor.gema },
  vinho: { backgroundColor: cor.linha },
  contorno: { borderWidth: 2, borderColor: cor.linha },
  contornoClaro: { borderWidth: 2, borderColor: "#fff" },
  texto: { fontFamily: fonte.forte, fontSize: 19, textAlign: "center" },
});
