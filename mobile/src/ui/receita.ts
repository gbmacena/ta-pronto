// Só apresentação: o valor gravado continua sendo o da API (CAFE, ALMOCO...).
export const CATEGORIAS = [
  { valor: "CAFE", nome: "Café" },
  { valor: "ALMOCO", nome: "Almoço" },
  { valor: "JANTA", nome: "Janta" },
  { valor: "SOBREMESA", nome: "Sobremesa" },
  { valor: "BEBIDA", nome: "Bebida" },
  { valor: "LANCHE", nome: "Lanche" },
];

export function nomeCategoria(valor?: string) {
  return CATEGORIAS.find((c) => c.valor === valor)?.nome || "Sem categoria";
}

// Cada linha escrita no modo de preparo vira um passo; numeração digitada sai.
export function passos(texto?: string | null) {
  return (texto || "")
    .split(/\n+/)
    .map((l) => l.replace(/^\s*\d+\s*[.)-]\s+/, "").trim())
    .filter(Boolean);
}

/** Minúsculas e sem acento, para "almoço" e "almoco" serem a mesma busca. */
export function semAcento(texto?: string | null) {
  return (texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

type Buscavel = {
  title: string;
  category?: string;
  ingredients?: { name: string }[];
};

const palavras = (texto: string) =>
  semAcento(texto).split(/[^a-z0-9]+/).filter(Boolean);

/** "ovos" vira "ovo" e "limoes" vira "limao". */
const singular = (p: string) =>
  p.length > 3 ? p.replace(/[ao]es$/, "ao").replace(/s$/, "") : p;

/** Toda palavra do termo começa alguma palavra do texto. "ovo" não acha "novo". */
function contem(texto: string, termo: string) {
  const doTexto = palavras(texto);
  return palavras(termo).every((t) =>
    doTexto.some((p) => p.startsWith(t) || singular(p).startsWith(singular(t)))
  );
}

/** "ovo, leite" são dois termos. */
const termos = (busca: string) =>
  busca.split(",").filter((t) => palavras(t).length > 0);

const noNome = (r: Buscavel, termo: string) =>
  contem(r.title, termo) ||
  (!!r.category && contem(nomeCategoria(r.category), termo));

const ingredienteCom = (r: Buscavel, termo: string) =>
  r.ingredients?.find((i) => contem(i.name, termo))?.name;

/** Cada termo tem que estar no nome, na categoria ou em um ingrediente. */
export function filtrar<T extends Buscavel>(
  receitas: T[],
  busca: string,
  categoria: string | null
) {
  const procurados = termos(busca);
  return receitas.filter(
    (r) =>
      (!categoria || r.category === categoria) &&
      procurados.every((t) => noNome(r, t) || !!ingredienteCom(r, t))
  );
}

/** O que o cartão mostra para explicar por que a receita apareceu. */
export function ingredientesBuscados(receita: Buscavel, busca: string) {
  const nomes = termos(busca)
    .filter((t) => !noNome(receita, t))
    .map((t) => ingredienteCom(receita, t))
    .filter((nome) => !!nome);
  return [...new Set(nomes)].join(", ").replace(/, ([^,]*)$/, " e $1");
}
