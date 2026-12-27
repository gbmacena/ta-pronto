import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { create } from "zustand";
import { MARGEM, cor, fonte } from "./tema";

type AvisoStore = {
  texto: string | null;
  avisar: (texto: string) => void;
  limpar: () => void;
};

export const useAviso = create<AvisoStore>((set) => ({
  texto: null,
  avisar: (texto) => set({ texto }),
  limpar: () => set({ texto: null }),
}));

/** Faixa curta de confirmação ("Receita guardada."), acima da barra de abas. */
export default function Aviso() {
  const { texto, limpar } = useAviso();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!texto) return;
    const t = setTimeout(limpar, 4000);
    return () => clearTimeout(t);
  }, [texto]);

  return (
    <View
      style={[s.lugar, { bottom: insets.bottom + 78 }]}
      pointerEvents="none"
      accessibilityLiveRegion="polite"
    >
      {texto ? (
        <Text style={s.aviso} accessibilityRole="alert">
          {texto}
        </Text>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  lugar: { position: "absolute", left: MARGEM, right: MARGEM },
  aviso: {
    fontFamily: fonte.forte,
    fontSize: 18,
    lineHeight: 24,
    color: cor.texto,
    backgroundColor: cor.gema,
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
});
