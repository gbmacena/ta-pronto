import React from "react";
import Svg, { Circle, Path } from "react-native-svg";

/** Barrado de crochê: a barra do pano, com um bico a cada ~22 px. */
function Barrado({ largura, cor, furo }: { largura: number; cor: string; furo: string }) {
  if (largura <= 0) return null;
  const n = Math.max(3, Math.round(largura / 22));
  const p = largura / n;
  const r = p / 2;
  let d = `M0 0H${largura}V8`;
  for (let i = n; i > 0; i--) d += `A${r} ${r} 0 0 1 ${(i - 1) * p} 8`;
  return (
    <Svg width={largura} height={9 + r} style={{ marginTop: -1 }}>
      <Path d={d + "Z"} fill={cor} />
      {Array.from({ length: n }, (_, i) => (
        <React.Fragment key={i}>
          <Circle cx={(i + 0.5) * p} cy={r * 0.36 + 8} r={r * 0.3} fill={furo} />
          <Circle cx={(i + 0.24) * p} cy={5} r={1.3} fill={furo} />
          <Circle cx={(i + 0.76) * p} cy={5} r={1.3} fill={furo} />
        </React.Fragment>
      ))}
    </Svg>
  );
}

export default React.memo(Barrado);
