import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Botao from "./Botao";
import { MARGEM, cor, fonte } from "./tema";

type Props = {
  titulo: string;
  texto?: string;
  acao?: string;
  aoAgir?: () => void;
  /** Sobre o pano branco, sem a corda do varal. */
  noPano?: boolean;
};

/** Vazio, erro e falha de rede: diz o que houve e o que fazer. */
export default function Estado({ titulo, texto, acao, aoAgir, noPano }: Props) {
  const tinta = { color: noPano ? cor.texto : "#fff" };
  return (
    <View style={s.caixa} accessibilityLiveRegion="polite">
      {noPano ? null : <View style={s.corda} />}
      <Text style={[s.titulo, tinta]}>{titulo}</Text>
      {texto ? <Text style={[s.texto, tinta]}>{texto}</Text> : null}
      {acao && aoAgir ? (
        <View style={{ marginTop: 14 }}>
          <Botao onPress={aoAgir} tipo={noPano ? "vinho" : "gema"}>
            {acao}
          </Botao>
        </View>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  caixa: { alignItems: "center", paddingTop: 12, gap: 8 },
  corda: {
    alignSelf: "stretch",
    marginHorizontal: -MARGEM,
    height: 2,
    backgroundColor: "#fff",
    marginBottom: 28,
  },
  titulo: { fontFamily: fonte.forte, fontSize: 24, lineHeight: 30, textAlign: "center" },
  texto: { fontFamily: fonte.texto, fontSize: 18, lineHeight: 25, textAlign: "center" },
});
