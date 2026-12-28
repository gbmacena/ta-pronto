import assert from "node:assert/strict";
import { test } from "node:test";
import { filtrar, ingredientesBuscados } from "./receita";

const receita = (title: string, category: string, ...nomes: string[]) => ({
  title,
  category,
  ingredients: nomes.map((name) => ({ name })),
});
const bolo = receita("Bolo de fubá", "CAFE", "fubá", "ovos", "leite", "goiabada em cubos");
const pudim = receita("Pudim", "SOBREMESA", "leite condensado", "leite", "ovos");
const limonada = receita("Limonada", "BEBIDA", "limões", "açúcar");
const antiga = { title: "Pão de queijo novo", category: "LANCHE" };
const todas = [bolo, pudim, limonada, antiga];

const busca = (texto: string, categoria: string | null = null) =>
  filtrar(todas, texto, categoria).map((r) => r.title);

test("acha pelo ingrediente, com ou sem acento", () => {
  assert.deepEqual(busca("goiabada"), ["Bolo de fubá"]);
  assert.deepEqual(busca("ACUCAR"), ["Limonada"]);
});

test("vários ingredientes: só as receitas que levam todos", () => {
  assert.deepEqual(busca("ovo, leite"), ["Bolo de fubá", "Pudim"]);
  assert.deepEqual(busca("ovo, leite, fubá"), ["Bolo de fubá"]);
  assert.deepEqual(busca("ovo, limão"), []);
});

test("vírgula sobrando não muda o resultado", () => {
  assert.deepEqual(busca("goiabada, "), ["Bolo de fubá"]);
  assert.equal(busca(" , ").length, todas.length);
});

test("singular e plural são a mesma busca", () => {
  assert.deepEqual(busca("limão"), ["Limonada"]);
  assert.deepEqual(busca("limões"), ["Limonada"]);
  assert.deepEqual(busca("limo"), ["Limonada"]);
  assert.deepEqual(busca("ovos"), busca("ovo"));
});

test("compara o começo da palavra: ovo não traz novo", () => {
  assert.ok(!busca("ovo").includes("Pão de queijo novo"));
});

test("as palavras de um termo precisam estar no mesmo ingrediente", () => {
  assert.deepEqual(busca("leite condensado"), ["Pudim"]);
  assert.deepEqual(busca("leite goiabada"), []);
});

test("nome e categoria continuam valendo, junto com ingrediente", () => {
  assert.deepEqual(busca("bolo"), ["Bolo de fubá"]);
  assert.deepEqual(busca("café"), ["Bolo de fubá"]);
  assert.deepEqual(busca("pudim, ovo"), ["Pudim"]);
  assert.deepEqual(busca("leite", "SOBREMESA"), ["Pudim"]);
});

test("diz qual ingrediente fez a receita aparecer", () => {
  assert.equal(ingredientesBuscados(bolo, "goiabada"), "goiabada em cubos");
  assert.equal(ingredientesBuscados(bolo, "ovo, leite, goiabada"), "ovos, leite e goiabada em cubos");
  assert.equal(ingredientesBuscados(bolo, "bolo, ovo"), "ovos");
  assert.equal(ingredientesBuscados(bolo, "fubá"), "");
  assert.equal(ingredientesBuscados(bolo, ""), "");
});
