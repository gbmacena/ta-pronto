import React, { useState } from "react";
import { useNavigation, usePreventRemove } from "@react-navigation/native";
import type { NavigationAction } from "@react-navigation/native";
import Confirmar from "./Confirmar";

type Props = {
  /** Há mudança que se perde se a tela fechar. */
  mudou: boolean;
  enviando: boolean;
};

/** Pergunta antes de fechar a tela: vale para a seta, o Voltar do Android e o gesto do iOS. */
export default function GuardaSaida({ mudou, enviando }: Props) {
  const navigation = useNavigation();
  const [saida, setSaida] = useState<NavigationAction | null>(null);
  usePreventRemove(mudou, ({ data }) => setSaida(data.action));

  return (
    <Confirmar
      visivel={mudou && !!saida}
      titulo={enviando ? "Sair enquanto salva?" : "Sair sem salvar?"}
      texto={
        enviando
          ? "As mudanças ainda estão sendo enviadas. Se a conexão falhar, elas se perdem."
          : "O que você mudou nesta tela se perde."
      }
      confirmar={enviando ? "Sair mesmo assim" : "Sair sem salvar"}
      cancelar={enviando ? "Esperar" : "Continuar editando"}
      aoCancelar={() => setSaida(null)}
      aoConfirmar={() => {
        setSaida(null);
        if (saida) navigation.dispatch(saida);
      }}
    />
  );
}
