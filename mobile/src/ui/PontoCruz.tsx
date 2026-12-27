import React from "react";
import Svg, { Path } from "react-native-svg";
import type { Risco } from "./riscos";

const LINHAS: Record<string, string> = {
  v: "#A3123F",
  r: "#E8708F",
  g: "#2F7A4A",
  y: "#F0B323",
  m: "#7A4326",
  a: "#2F62A8",
  l: "#D97B2B",
  c: "#EADBC0",
};

type Props = {
  risco: Risco;
  ponto: number;
  /** Troca de linha: { v: "a" } borda de azul o que o risco pede em vinho. */
  troca?: Record<string, string>;
  /** Borda tudo com uma cor só, sem o miolo colorido e com linha mais grossa. */
  cor?: string;
};

function PontoCruz({ risco, ponto, troca, cor }: Props) {
  const largura = Math.max(...risco.map((l) => l.length));
  const caminhos: Record<string, string> = {};
  risco.forEach((linha, y) => {
    for (let x = 0; x < linha.length; x++) {
      if (linha[x] === "." || (cor && linha[x] === "y")) continue;
      const letra = troca?.[linha[x]] || linha[x];
      const tinta = cor || LINHAS[letra] || letra;
      caminhos[tinta] =
        (caminhos[tinta] || "") +
        `M${x + 0.12} ${y + 0.12}l.76 .76M${x + 0.88} ${y + 0.12}l-.76 .76`;
    }
  });
  return (
    <Svg
      width={largura * ponto}
      height={risco.length * ponto}
      viewBox={`0 0 ${largura} ${risco.length}`}
    >
      {Object.entries(caminhos).map(([tinta, d]) => (
        <Path
          key={tinta}
          d={d}
          stroke={tinta}
          strokeWidth={cor ? 0.46 : 0.3}
          strokeLinecap="round"
          fill="none"
        />
      ))}
    </Svg>
  );
}

export default React.memo(PontoCruz);
