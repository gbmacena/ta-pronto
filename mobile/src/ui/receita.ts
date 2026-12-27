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

type Buscavel = { title: string; category?: string };

export function filtrar<T extends Buscavel>(
  receitas: T[],
  busca: string,
  categoria: string | null
) {
  const alvo = semAcento(busca).trim();
  return receitas.filter(
    (r) =>
      (!categoria || r.category === categoria) &&
      (!alvo ||
        semAcento(r.title).includes(alvo) ||
        (!!r.category && semAcento(nomeCategoria(r.category)).includes(alvo)))
  );
}
