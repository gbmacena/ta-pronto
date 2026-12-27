import { MOTIVOS } from "./riscos";
import { riscoPeloNome } from "./riscosReceita";
import { semAcento } from "./receita";

// O risco sai do nome da receita ("bolo", "frango") e, sem palavra conhecida, da
// categoria. Nesse caso a cor da linha varia pelo id, para dois panos da mesma
// categoria não ficarem iguais.
const TROCAS: Record<string, string>[] = [
  {},
  { v: "a", r: "c", a: "v", g: "l" },
  { v: "g", r: "y", a: "g", y: "l", g: "v" },
];
const DOCES: Record<string, string>[] = [
  {},
  { m: "v", y: "r", l: "y", v: "g", a: "g" },
  { y: "c", a: "v", l: "m" },
];
// Tons mais claros que os das linhas, para o barrado aparecer sobre a parede.
const BARRAS: Record<string, string[]> = {
  CAFE: ["#5B93DB", "#5DB07A", "#F29BB2"],
  ALMOCO: ["#F29BB2", "#5B93DB", "#F0B323"],
  JANTA: ["#5DB07A", "#F29BB2", "#F0B323"],
  SOBREMESA: ["#F0B323", "#F29BB2", "#EADBC0"],
  BEBIDA: ["#5B93DB", "#F29BB2", "#5DB07A"],
  LANCHE: ["#F0914A", "#F0914A", "#F0914A"],
};

export function bordado(categoria?: string, id = "", titulo = "") {
  const proprio = riscoPeloNome(semAcento(titulo));
  const chave = categoria && MOTIVOS[categoria] ? categoria : "ALMOCO";
  const troca =
    chave === "LANCHE"
      ? 0
      : [...id].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 9973, 7) %
        TROCAS.length;
  return {
    risco: proprio || MOTIVOS[chave],
    troca: proprio ? undefined : chave === "SOBREMESA" ? DOCES[troca] : TROCAS[troca],
    barra: BARRAS[chave][troca],
  };
}
