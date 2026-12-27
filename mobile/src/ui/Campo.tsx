import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { cor, fonte } from "./tema";

type Props = React.ComponentProps<typeof TextInput> & {
  rotulo: string;
  direita?: React.ReactNode;
};

export default function Campo({ rotulo, direita, ...resto }: Props) {
  const [foco, setFoco] = useState(false);
  return (
    <View>
      <Text style={s.rotulo}>{rotulo}</Text>
      <View style={[s.caixa, foco && s.foco]}>
        <TextInput
          accessibilityLabel={rotulo}
          style={s.input}
          onFocus={() => setFoco(true)}
          onBlur={() => setFoco(false)}
          selectionColor={cor.linha}
          {...resto}
        />
        {direita}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  rotulo: { fontFamily: fonte.forte, fontSize: 16, color: "#fff", marginBottom: 6 },
  caixa: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: cor.pano,
    borderRadius: 4,
    borderWidth: 3,
    borderColor: cor.pano,
  },
  foco: { borderColor: cor.gema },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    paddingHorizontal: 13,
    fontFamily: fonte.texto,
    fontSize: 18,
    color: cor.texto,
  },
});
