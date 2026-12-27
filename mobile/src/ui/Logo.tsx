import React from "react";
import { View } from "react-native";
import PontoCruz from "./PontoCruz";
import { palavra } from "./riscos";

const TA = palavra("tá");
const PRONTO = palavra("pronto");

/** O nome bordado. Em uma linha no topo das telas, em duas na entrada. */
export default function Logo({
  ponto = 7,
  cor,
  emLinha,
}: {
  ponto?: number;
  cor?: string;
  emLinha?: boolean;
}) {
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="Tá Pronto"
      style={
        emLinha
          ? { flexDirection: "row", gap: ponto * 4 }
          : { gap: ponto, alignItems: "flex-start" }
      }
    >
      <PontoCruz risco={TA} ponto={ponto} cor={cor} />
      <PontoCruz risco={PRONTO} ponto={ponto} cor={cor} />
    </View>
  );
}
