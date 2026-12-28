import React from "react";
import { FlatList, StyleSheet, View, useWindowDimensions } from "react-native";
import type { Recipe } from "../store/recipesStore";
import PanoReceita, { PanoEmBranco } from "./PanoReceita";
import { ingredientesBuscados } from "./receita";
import { MARGEM } from "./tema";

const VAO = 14;

type Props = {
  receitas: Recipe[];
  /** Texto buscado, para o cartão dizer qual ingrediente foi achado. */
  busca: string;
  topo: React.ReactElement;
  carregando: boolean;
  /** O que mostrar quando não há receita para pendurar. */
  vazio: React.ReactElement;
  aoAbrir: (id: string) => void;
};

/** Lista de receitas em Receitas e Favoritos. */
export default function Varal({ receitas, busca, topo, carregando, vazio, aoAbrir }: Props) {
  const { width, fontScale } = useWindowDimensions();
  // Com a letra do sistema bem aumentada, um pano por linha.
  const colunas = fontScale > 1.3 ? 1 : 2;
  const largura = (width - MARGEM * 2 - VAO * (colunas - 1)) / colunas;

  return (
    <FlatList
      key={colunas}
      data={carregando ? [] : receitas}
      numColumns={colunas}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={topo}
      columnWrapperStyle={colunas > 1 ? s.fila : undefined}
      contentContainerStyle={s.lista}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      renderItem={({ item, index }) => (
        <PanoReceita
          receita={item}
          largura={largura}
          escala={fontScale}
          leva={ingredientesBuscados(item, busca)}
          corda={index % colunas === 0 ? width : undefined}
          onPress={() => aoAbrir(item.id)}
        />
      )}
      ListEmptyComponent={
        carregando ? (
          <View accessible accessibilityLabel="Carregando receitas" accessibilityRole="progressbar">
            {[0, 1, 2].map((fila) => (
              <View key={fila} style={[s.fila, { flexDirection: "row" }]}>
                {Array.from({ length: colunas }, (_, i) => (
                  <PanoEmBranco key={i} largura={largura} corda={i ? undefined : width} />
                ))}
              </View>
            ))}
          </View>
        ) : (
          vazio
        )
      }
    />
  );
}

const s = StyleSheet.create({
  lista: { paddingHorizontal: MARGEM, paddingBottom: 24 },
  fila: {
    gap: VAO,
    marginHorizontal: -MARGEM,
    paddingHorizontal: MARGEM,
    marginBottom: 14,
  },
});
