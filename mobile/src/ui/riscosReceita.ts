import type { Risco } from "./riscos";

// Riscos escolhidos pelo nome da receita. Quem não tem um fica com o da categoria.
const BOLO: Risco = [
  ".........v.........",
  "........vvv........",
  ".........v.........",
  "....rrrrrrrrrrr....",
  "..rrrrrrrrrrrrrrr..",
  ".rrrrrrrrrrrrrrrrr.",
  ".rrcrrrcrrrrcrrrcr.",
  ".rccrrccryrccrrccr.",
  ".ycyyycyyyyycyyycy.",
  ".yyyyyyyyyyyyyyyyy.",
  ".vvvvvvvvvvvvvvvvv.",
  ".yyyyyyyyyyyyyyyyy.",
  ".yyyyyyyyyyyyyyyyy.",
  "aaaaaaaaaaaaaaaaaaa",
  "......aaaaaaa......",
];

const PAO: Risco = [
  "....mmmmmmmmmmm....",
  "..mmlllllllllllmm..",
  ".mlllylllylllylllm.",
  "mlllyllllyllllyllllm",
  "mllyllllyllllylllllm",
  "mllllllllllllllllllm",
  ".mmllllllllllllllmm.",
  "..mllllllllllllllm..",
  "..mllllllllllllllm..",
  "..mllllllllllllllm..",
  "..mmmmmmmmmmmmmmmm..",
];

const PEIXE: Risco = [
  ".........aaa........",
  "........aaaa........",
  "a....aaaaaaaaa......",
  "aa.aaaarrarraaaa....",
  "aaaaaarrarrarraaaa..",
  ".aaaaaarrarraaacaaa.",
  ".aaaaarrarrarraamaa.",
  ".aaaaaarrarraaaaaaa.",
  "aaaaaarrarrarraavv..",
  "aa.aaaarrarraaaa....",
  "a....aaaaaaaaa......",
  ".........aaa........",
];

const GALINHA: Risco = [
  ".............vv.v..",
  ".............vvvv..",
  "............cccc...",
  "...........ccmccyy.",
  "vv.........ccccccy.",
  "vvv........ccccvv..",
  ".vvvv.....cccccv...",
  "..vvccccccccccc....",
  "..cccrrrrcccccc....",
  "..ccccrrrrccccc....",
  "...cccrrrcccccc....",
  "....cccccccccc.....",
  "......cccccc.......",
  "........y.y........",
  ".......yy.yy.......",
];

const MILHO: Risco = [
  ".........yy........",
  "........yyyy.......",
  ".......yylyyy......",
  ".......ylyylyy.....",
  "......yyylyyyy.....",
  "..g...ylyyylyy...g.",
  "..gg..yyylyyyy..gg.",
  "..ggg.ylyyylyy.ggg.",
  "...ggggyylyyyyggg..",
  "...gggggyyylyggg...",
  "....gggggyygggg....",
  ".....ggggggggg.....",
  "......ggggggg......",
  "........ggg........",
  ".........g.........",
];

const CENOURA: Risco = [
  ".....g...g...g.....",
  "......g..g..g......",
  "...gg.gg.g.gg.gg...",
  ".....ggggggggg.....",
  ".......ggggg.......",
  "......lllllll......",
  ".....lllllllll.....",
  ".....llvvlllll.....",
  "......lllllll......",
  "......lllvvll......",
  ".......lllll.......",
  ".......lvlll.......",
  "........lll........",
  "........lll........",
  ".........l.........",
];

const MORANGO: Risco = [
  ".........g.........",
  "......g..g..g......",
  ".....ggggggggg.....",
  "....rrggggggrrr....",
  "...rrrrrggrrrrrr...",
  "...rryrrrrrryrrr...",
  "...rrrrrryrrrrrr...",
  "...rrrrrrrrrrryr...",
  "....ryrrrryrrrr....",
  "....rrrrrrrrrrr....",
  ".....rrryrrryr.....",
  "......rrrrrrr......",
  ".......rryrr.......",
  "........rrr........",
];

const DOCINHO: Risco = [
  "......mmmmmmm......",
  "....mmmcmmmymmm....",
  "...mmymmmmmmmmcm...",
  "...mmmmmrmmmcmmm...",
  "...mcmmmmmmmmmmm...",
  "...mmmmcmmymmmrm...",
  ".r.rmmmmmmmmmmmr.r.",
  ".rrrcrrrcrrrcrrrcr.",
  "..rrcrrrcrrrcrrrc..",
  "..rrrcrrcrrrcrrcr..",
  "...rrcrrcrrrcrrr...",
  "...rrrrrrrrrrrrr...",
];

const OVO: Risco = [
  "......aaaaaaa......",
  "....aacccccccaa....",
  "...aycccyyyccccaa..",
  "..accccyyyyycccca..",
  "..acccyyyyyyycccaaaa",
  "..acccyyyyyyycccammm",
  "..acccyyyyyyycccaaaa",
  "..accccyyyyycccca..",
  "...acccccyyccccaa..",
  "....aacccccccaa....",
  "......aaaaaaa......",
];

const LIMAO: Risco = [
  "......ggggggg......",
  "....ggccccccccg....",
  "...gcyyycyycyyycg..",
  "..gcyyyycyycyyyycg.",
  "..gccyyycyycyyyccg.",
  ".gcyccyyycyyyccyycg",
  ".gcyyyccccccccyyycg",
  ".gcyyyycccccyyyyycg",
  ".gccccccccccccccccg",
  "..ggggggggggggggggg",
];

const MACARRAO: Risco = [
  "..........aa.......",
  "..........aa.......",
  ".....yyyyyaayyy....",
  "...yylyylyaaylyyy..",
  "..ylyyvvvyaayylyyy.",
  "..yyvvvvvvvylyylyy.",
  ".yylyvvvvvyylyyylyy",
  "aaaaaaaaaaaaaaaaaaa",
  ".aaccrccrccrccrcaa.",
  "..aacccccccccccaa..",
  "...aaaaaaaaaaaaa...",
  ".....aaaaaaaaa.....",
];

const ABACATE: Risco = [
  "........ggg........",
  ".......gyyyg.......",
  "......gyyyyyg......",
  "......gyyyyyg......",
  ".....gyyyyyyyg.....",
  "....gyyyyyyyyyg....",
  "...gyyyymmmyyyyg...",
  "...gyyymmmmmyyyg...",
  "...gyyymmcmmyyyg...",
  "...gyyyymmmyyyyg...",
  "....gyyyyyyyyyg....",
  ".....ggyyyyygg.....",
  ".......ggggg.......",
];

const PALAVRAS: [Risco, string][] = [
  [BOLO, "bolo bolos torta tortas cuca rocambole naked cupcake"],
  [PAO, "pao paes broa broas bisnaguinha rosca focaccia sanduiche"],
  [PEIXE, "peixe peixada moqueca bacalhau bacalhoada atum sardinha tilapia salmao pescada"],
  [GALINHA, "frango galinha galinhada canja coxinha coxinhas chester peru"],
  [MILHO, "milho pamonha pamonhas canjica curau cuscuz polenta angu fuba pipoca"],
  [CENOURA, "cenoura cenouras legumes salada saladas"],
  [MORANGO, "morango morangos"],
  [DOCINHO, "brigadeiro brigadeiros beijinho beijinhos cajuzinho bombom trufa trufas chocolate"],
  [OVO, "ovo ovos omelete omeletes"],
  [LIMAO, "limao limoes limonada laranja laranjas laranjada caipirinha"],
  [MACARRAO, "macarrao macarronada espaguete lasanha nhoque talharim yakisoba"],
  [ABACATE, "abacate abacates guacamole"],
];

const POR_PALAVRA = new Map<string, Risco>();
PALAVRAS.forEach(([risco, lista]) =>
  lista.split(" ").forEach((p) => POR_PALAVRA.set(p, risco))
);

/** A primeira palavra conhecida do título decide: "Bolo de cenoura" é bolo. */
export function riscoPeloNome(tituloSemAcento: string): Risco | undefined {
  for (const p of tituloSemAcento.split(/[^a-z]+/)) {
    const risco = POR_PALAVRA.get(p);
    if (risco) return risco;
  }
  return undefined;
}

export const RISCOS_RECEITA = PALAVRAS.map(([r]) => r);

// Alfabeto do monograma, 5 x 7 pontos.
const ABC: Record<string, string> = {
  A: ".vvv.v...vv...vvvvvvv...vv...vv...v",
  B: "vvvv.v...vv...vvvvv.v...vv...vvvvv.",
  C: ".vvvvv....v....v....v....v.....vvvv",
  D: "vvvv.v...vv...vv...vv...vv...vvvvv.",
  E: "vvvvvv....v....vvvv.v....v....vvvvv",
  F: "vvvvvv....v....vvvv.v....v....v....",
  G: ".vvvvv....v....v..vvv...vv...v.vvvv",
  H: "v...vv...vv...vvvvvvv...vv...vv...v",
  I: ".vvv...v....v....v....v....v...vvv.",
  J: "..vvv...v....v....v.v..v.v..v..vv..",
  K: "v...vv..v.v.v..vv...v.v..v..v.v...v",
  L: "v....v....v....v....v....v....vvvvv",
  M: "v...vvv.vvv.v.vv.v.vv...vv...vv...v",
  N: "v...vvv..vv.v.vv..vvv...vv...vv...v",
  O: ".vvv.v...vv...vv...vv...vv...v.vvv.",
  P: "vvvv.v...vv...vvvvv.v....v....v....",
  Q: ".vvv.v...vv...vv...vv.v.vv..v..vv.v",
  R: "vvvv.v...vv...vvvvv.v.v..v..v.v...v",
  S: ".vvvvv....v.....vvv.....v....vvvvv.",
  T: "vvvvv..v....v....v....v....v....v..",
  U: "v...vv...vv...vv...vv...vv...v.vvv.",
  V: "v...vv...vv...vv...vv...v.v.v...v..",
  W: "v...vv...vv...vv.v.vv.v.vvv.vvv...v",
  X: "v...vv...v.v.v...v...v.v.v...vv...v",
  Y: "v...vv...v.v.v...v....v....v....v..",
  Z: "vvvvv....v...v...v...v...v....vvvvv",
};

export function letraBordada(letra: string): Risco | undefined {
  const d = ABC[letra];
  return d ? (d.match(/.{5}/g) as Risco) : undefined;
}
