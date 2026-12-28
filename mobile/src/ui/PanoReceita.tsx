import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import type { Recipe } from "../store/recipesStore";
import Barrado from "./Barrado";
import PontoCruz from "./PontoCruz";
import { bordado } from "./bordado";
import { nomeCategoria } from "./receita";
import { MARGEM, cor, fonte } from "./tema";

const DENTRO = 10;

/** Diminui a letra só quando a maior palavra não cabe inteira na linha. */
function letraDoTitulo(titulo: string, largura: number, escala: number) {
  const maior = Math.max(...titulo.split(/[\s-]+/).map((p) => p.length), 1);
  const cabe = (largura - DENTRO * 2) / (maior * 0.6 * escala);
  return Math.max(13, Math.min(18, Math.floor(cabe * 2) / 2));
}

function Pregadores() {
  return (
    <>
      <View style={[s.pregador, { left: 12 }]} />
      <View style={[s.pregador, { right: 12 }]} />
    </>
  );
}

type Props = {
  receita: Recipe;
  largura: number;
  escala: number;
  onPress: () => void;
  corda?: number;
  /** Ingredientes que fizeram a receita aparecer na busca. */
  leva?: string;
};

/** Uma receita: um pano pendurado no varal. A primeira da fila traz a corda. */
function PanoReceita({ receita, largura, escala, onPress, corda, leva }: Props) {
  const b = bordado(receita.category, receita.id, receita.title);
  const letra = letraDoTitulo(receita.title, largura, escala);
  return (
    <TouchableOpacity
      style={{ width: largura }}
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`${receita.title}, ${nomeCategoria(receita.category)}${
        leva ? `, leva ${leva}` : ""
      }${
        receita.userLiked ? ", nos favoritos" : ""
      }`}
    >
      {corda ? <View style={[s.corda, { width: corda }]} /> : null}
      <View style={s.pano}>
        <View style={s.risco}>
          <PontoCruz risco={b.risco} troca={b.troca} ponto={3.8} />
        </View>
        <Text
          style={[s.titulo, { fontSize: letra, lineHeight: letra * 1.2 }]}
          numberOfLines={4}
        >
          {receita.title}
        </Text>
        {leva ? (
          <Text style={s.leva} numberOfLines={3}>
            Leva {leva}
          </Text>
        ) : null}
        <View style={s.rodape}>
          <Text style={s.categoria}>{nomeCategoria(receita.category)}</Text>
          {receita.userLiked ? (
            <FontAwesome name="heart" size={14} color={cor.linha} />
          ) : null}
        </View>
      </View>
      <Barrado largura={largura} cor={b.barra} furo={cor.parede} />
      <Pregadores />
    </TouchableOpacity>
  );
}

export default React.memo(PanoReceita);

/** Pano ainda sem bordado, enquanto as receitas chegam. */
export function PanoEmBranco({ largura, corda }: { largura: number; corda?: number }) {
  return (
    <View style={{ width: largura }}>
      {corda ? <View style={[s.corda, { width: corda }]} /> : null}
      <View style={s.emBranco} />
      <Barrado largura={largura} cor={cor.risco} furo={cor.parede} />
      <Pregadores />
    </View>
  );
}

const s = StyleSheet.create({
  pano: {
    flex: 1,
    backgroundColor: cor.pano,
    padding: DENTRO,
    paddingTop: 20,
    paddingBottom: 8,
    marginTop: 9,
  },
  emBranco: { height: 150, backgroundColor: cor.pano, marginTop: 9 },
  corda: { position: "absolute", top: 8, left: -MARGEM, height: 2, backgroundColor: "#fff" },
  risco: { height: 68, alignItems: "center", justifyContent: "flex-end", marginBottom: 10 },
  titulo: { fontFamily: fonte.forte, color: cor.texto },
  leva: { fontFamily: fonte.texto, fontSize: 15, lineHeight: 19, color: cor.linha, marginTop: 4 },
  rodape: {
    marginTop: "auto",
    paddingTop: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoria: { fontFamily: fonte.texto, fontSize: 15, color: cor.textoSuave },
  pregador: {
    position: "absolute",
    top: 0,
    width: 9,
    height: 22,
    borderRadius: 2,
    backgroundColor: cor.pregador,
    borderBottomWidth: 8,
    borderBottomColor: "#C78F4C",
  },
});
