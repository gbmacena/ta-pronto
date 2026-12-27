import axios from "axios";

export const SEM_CONEXAO =
  "Não deu para falar com o servidor. Confira a internet e tente de novo.";

export const SESSAO_ACABOU = "Sua sessão acabou. Entre de novo.";

/** Sem resposta do servidor: internet caída, servidor fora do ar ou tempo esgotado. */
export function semResposta(e: unknown) {
  return axios.isAxiosError(e) && !e.response;
}

// A API também devolve mensagens técnicas em inglês; só estas vão para a tela.
const CONHECIDAS = [
  "E-mail já cadastrado",
  "Senha muito curta",
  "Nome é obrigatório",
  "Usuário não encontrado",
  "Receita não encontrada",
  "A receita deve ter pelo menos um ingrediente",
];

export function mensagemDeErro(e: unknown, padrao: string) {
  if (semResposta(e)) return SEM_CONEXAO;
  if (axios.isAxiosError(e) && e.response?.status === 401) return SESSAO_ACABOU;
  if (axios.isAxiosError(e) && (e.response?.status || 0) >= 500) {
    return "O servidor teve um problema. Tente de novo daqui a pouco.";
  }
  const texto = axios.isAxiosError(e) ? e.response?.data?.message : undefined;
  return CONHECIDAS.includes(texto) ? `${texto}.` : padrao;
}

export function erroDoNome(nome: string) {
  return nome.trim() ? undefined : "Escreva o seu nome.";
}

export function erroDoEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ? undefined
    : "Escreva um e-mail completo, como nome@exemplo.com.";
}
