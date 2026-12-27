import React from "react";
import { View } from "react-native";
import PontoCruz from "./PontoCruz";
import { semAcento } from "./receita";
import { FLOR } from "./riscos";
import { letraBordada } from "./riscosReceita";

/** Primeira e última inicial, como em roupa de casa. */
export function iniciais(nome: string) {
  const letras = semAcento(nome)
    .toUpperCase()
    .split(/\s+/)
    .map((p) => p[0])
    .filter((l) => l && letraBordada(l));
  return letras.length > 1 ? [letras[0], letras[letras.length - 1]] : letras;
}

/** Iniciais bordadas entre duas flores; sem nome ainda, só as flores. */
export default function Monograma({ nome, ponto }: { nome: string; ponto: number }) {
  return (
    <View
      style={{ flexDirection: "row", alignItems: "center", gap: ponto * 2.5, height: ponto * 11 }}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <PontoCruz risco={FLOR} ponto={ponto * 0.8} />
      {iniciais(nome).map((l, i) => (
        <PontoCruz key={i} risco={letraBordada(l)!} ponto={ponto * 1.35} />
      ))}
      <PontoCruz risco={FLOR} ponto={ponto * 0.8} troca={{ r: "a" }} />
    </View>
  );
}
