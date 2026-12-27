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
