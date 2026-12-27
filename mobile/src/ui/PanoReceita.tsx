import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import type { Recipe } from "../store/recipesStore";
import Barrado from "./Barrado";
import PontoCruz from "./PontoCruz";
import { bordado } from "./bordado";
import { nomeCategoria } from "./receita";
import { MARGEM, cor, fonte } from "./tema";

type Props = { receita: Recipe; largura: number; onPress: () => void; corda?: number };

/** Uma receita: um pano pendurado no varal. A primeira da fila traz a corda. */
function PanoReceita({ receita, largura, onPress, corda }: Props) {
  const b = bordado(receita.category, receita.id);
  return (
    <TouchableOpacity
      style={{ width: largura, flexGrow: 0 }}
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`${receita.title}, ${nomeCategoria(receita.category)}${
        receita.userLiked ? ", nos favoritos" : ""
      }`}
    >
      {corda ? <View style={[s.corda, { width: corda }]} /> : null}
      <View style={s.pano}>
        <View style={s.risco}>
          <PontoCruz risco={b.risco} troca={b.troca} ponto={5} />
        </View>
        <Text style={s.titulo} numberOfLines={4}>
          {receita.title}
        </Text>
        <View style={s.rodape}>
          <Text style={s.categoria}>{nomeCategoria(receita.category)}</Text>
          {receita.userLiked ? (
            <FontAwesome name="heart" size={15} color={cor.linha} />
          ) : null}
        </View>
      </View>
      <Barrado largura={largura} cor={b.barra} furo={cor.parede} />
      <View style={[s.pregador, { left: 14 }]} />
      <View style={[s.pregador, { right: 14 }]} />
    </TouchableOpacity>
  );
}

export default React.memo(PanoReceita);

const s = StyleSheet.create({
  pano: { flex: 1, backgroundColor: cor.pano, padding: 12, paddingTop: 24, marginTop: 9 },
  corda: { position: "absolute", top: 8, left: -MARGEM, height: 2, backgroundColor: "#fff" },
  risco: { height: 92, alignItems: "center", justifyContent: "flex-end", marginBottom: 14 },
  titulo: { fontFamily: fonte.forte, fontSize: 19, lineHeight: 23, color: cor.texto },
  rodape: {
    marginTop: "auto",
    paddingTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoria: { fontFamily: fonte.texto, fontSize: 15, color: cor.textoSuave },
  pregador: {
    position: "absolute",
    top: 0,
    width: 9,
    height: 24,
    borderRadius: 2,
    backgroundColor: cor.pregador,
    borderBottomWidth: 9,
    borderBottomColor: "#C78F4C",
  },
});
