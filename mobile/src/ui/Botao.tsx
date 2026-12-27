import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { cor, fonte } from "./tema";

/** Passado esse tempo, o botão avisa que o servidor está demorando. */
const DEMORA = 8000;

type Props = {
  children: string;
  onPress: () => void;
  /** Troca o texto e trava o botão enquanto o pedido está em andamento. */
  enviando?: string | false;
  desligado?: boolean;
  tipo?: "gema" | "vinho" | "contorno";
};

export default function Botao({
  children,
  onPress,
  enviando,
  desligado,
  tipo = "gema",
}: Props) {
  const tinta = { gema: cor.texto, vinho: "#fff", contorno: cor.linha }[tipo];
  const aguardando = !!enviando;
  const [demorando, setDemorando] = useState(false);
  useEffect(() => {
    setDemorando(false);
    if (!aguardando) return;
    const t = setTimeout(() => setDemorando(true), DEMORA);
    return () => clearTimeout(t);
  }, [aguardando]);

  const parado = !!enviando || desligado;
  return (
    <View>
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
      {aguardando && demorando ? (
        <Text
          style={[s.demora, { color: tipo === "gema" ? "#fff" : cor.textoSuave }]}
          accessibilityLiveRegion="polite"
        >
          O servidor está demorando para responder. Pode levar até um minuto.
        </Text>
      ) : null}
    </View>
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
  demora: { fontFamily: fonte.texto, fontSize: 16, lineHeight: 22, textAlign: "center", marginTop: 8 },
  texto: { fontFamily: fonte.forte, fontSize: 19, textAlign: "center" },
});
