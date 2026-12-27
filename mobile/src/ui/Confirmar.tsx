import React from "react";
import { Modal, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Barrado from "./Barrado";
import Botao from "./Botao";
import { MARGEM, cor, fonte } from "./tema";

type Props = {
  visivel: boolean;
  titulo: string;
  texto: string;
  confirmar: string;
  cancelar?: string;
  enviando?: string | false;
  erro?: string;
  aoConfirmar: () => void;
  aoCancelar: () => void;
};

/** Pergunta antes de algo que não tem volta. O Voltar do Android cancela. */
export default function Confirmar({
  visivel,
  titulo,
  texto,
  confirmar,
  cancelar = "Cancelar",
  enviando,
  erro,
  aoConfirmar,
  aoCancelar,
}: Props) {
  const largura = Math.min(useWindowDimensions().width - MARGEM * 2, 420);
  const fechar = () => {
    if (!enviando) aoCancelar();
  };
  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      onRequestClose={fechar}
      statusBarTranslucent
    >
      <View style={s.fundo}>
        <View style={{ width: largura }} accessibilityViewIsModal>
          <View style={s.pano}>
            <Text style={s.titulo} accessibilityRole="header">
              {titulo}
            </Text>
            <Text style={s.texto}>{texto}</Text>
            {erro ? (
              <Text style={s.erro} accessibilityRole="alert">
                {erro}
              </Text>
            ) : null}
            <View style={s.botoes}>
              <Botao tipo="vinho" onPress={aoConfirmar} enviando={enviando}>
                {confirmar}
              </Botao>
              <Botao tipo="contorno" onPress={fechar} desligado={!!enviando}>
                {cancelar}
              </Botao>
            </View>
          </View>
          <Barrado largura={largura} cor={cor.gema} furo="#4A0B21" />
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: "rgba(64, 8, 28, 0.86)",
    alignItems: "center",
    justifyContent: "center",
  },
  pano: { backgroundColor: cor.pano, padding: 20, paddingTop: 24 },
  titulo: { fontFamily: fonte.forte, fontSize: 25, lineHeight: 30, color: cor.linha },
  texto: { fontFamily: fonte.texto, fontSize: 19, lineHeight: 27, color: cor.texto, marginTop: 8 },
  erro: { fontFamily: fonte.forte, fontSize: 17, lineHeight: 24, color: cor.linha, marginTop: 12 },
  botoes: { gap: 10, marginTop: 20 },
});
