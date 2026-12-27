import React, { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Barrado from "../ui/Barrado";
import Botao from "../ui/Botao";
import Campo from "../ui/Campo";
import PontoCruz from "../ui/PontoCruz";
import { CATEGORIAS } from "../ui/receita";
import { MOTIVOS } from "../ui/riscos";
import { MARGEM, cor, fonte } from "../ui/tema";

export type Ingredient = { name: string; quantity: string };
export type RecipeFields = {
  title: string;
  description: string;
  instructions: string;
  category: string;
  ingredients: Ingredient[];
};

export const EMPTY_RECIPE: RecipeFields = {
  title: "",
  description: "",
  instructions: "",
  category: CATEGORIAS[0].valor,
  ingredients: [{ name: "", quantity: "" }],
};

type Errors = {
  title?: string;
  ingredients: { name?: string; quantity?: string }[];
};

const isBlank = (i: Ingredient) => !i.name.trim() && !i.quantity.trim();

/** O que vai para a API: sem espaço sobrando nem linha em branco. */
export function cleanRecipe(values: RecipeFields): RecipeFields {
  return {
    ...values,
    title: values.title.trim(),
    description: values.description.trim(),
    instructions: values.instructions.trim(),
    ingredients: values.ingredients
      .filter((i) => !isBlank(i))
      .map((i) => ({ name: i.name.trim(), quantity: i.quantity.trim() })),
  };
}

/** Linha toda em branco sai; linha pela metade é erro; sobra pelo menos uma. */
function validate(values: RecipeFields) {
  const errors: Errors = { ingredients: [] };
  if (!values.title.trim()) errors.title = "Dê um nome para a receita.";

  const allBlank = values.ingredients.every(isBlank);
  values.ingredients.forEach((ing, idx) => {
    if (isBlank(ing) && !(allBlank && idx === 0)) return;
    const e: { name?: string; quantity?: string } = {};
    if (!ing.quantity.trim()) e.quantity = "Quanto vai?";
    if (!ing.name.trim()) e.name = "Qual ingrediente?";
    if (e.name || e.quantity) errors.ingredients[idx] = e;
  });

  return { errors, ok: !errors.title && !errors.ingredients.some(Boolean) };
}

/** Chave do primeiro campo com erro, na ordem da tela. */
function firstError(errors: Errors) {
  if (errors.title) return "title";
  const idx = errors.ingredients.findIndex(Boolean);
  if (idx < 0) return undefined;
  return `${errors.ingredients[idx].quantity ? "quantity" : "name"}-${idx}`;
}

interface Props {
  values: RecipeFields;
  onChange: (values: RecipeFields) => void;
  onSubmit: (values: RecipeFields) => void;
  submitLabel: string;
  submittingLabel: string;
  loading?: boolean;
  /** Erro devolvido pela API, mostrado junto do botão. */
  submitError?: string;
}

export default function RecipeForm({
  values,
  onChange,
  onSubmit,
  submitLabel,
  submittingLabel,
  loading = false,
  submitError,
}: Props) {
  const { width, fontScale } = useWindowDimensions();
  // Lado a lado só quando "2 colheres de sopa" cabe inteiro na quantidade.
  const narrow = width / fontScale < 480;
  // Três categorias por linha; menos quando a letra aumentada não deixa "Sobremesa" caber.
  const inner = width - MARGEM * 2;
  const columns = Math.max(1, Math.min(3, Math.floor((inner + 8) / (84 * fontScale + 4 + 8))));
  const categoryWidth = Math.floor((inner - 8 * (columns - 1)) / columns);
  const [errors, setErrors] = useState<Errors>({ ingredients: [] });
  const [invalid, setInvalid] = useState(false);
  const scroll = useRef<ScrollView>(null);
  const content = useRef<View>(null);
  const inputs = useRef<Record<string, TextInput | null>>({});
  // Muda a cada envio barrado, para a tela ir até o erro depois de mostrar os recados.
  const [rejected, setRejected] = useState(0);

  useEffect(() => {
    if (!rejected) return;
    const input = inputs.current[firstError(errors) || ""];
    if (!input || !content.current) return;
    input.focus();
    input.measureLayout(content.current, (_x, y) => {
      // Sobra espaço para o rótulo aparecer acima do campo.
      scroll.current?.scrollTo({ y: Math.max(0, y - 24 - 28 * fontScale), animated: true });
    });
  }, [rejected]);

  const keep = (key: string) => (input: TextInput | null) => {
    inputs.current[key] = input;
  };

  function set<K extends keyof RecipeFields>(field: K, value: RecipeFields[K]) {
    const next = { ...values, [field]: value };
    onChange(next);
    if (invalid) {
      const check = validate(next);
      setErrors(check.errors);
      setInvalid(!check.ok);
    }
  }

  function changeIngredient(idx: number, field: keyof Ingredient, value: string) {
    set(
      "ingredients",
      values.ingredients.map((ing, i) => (i === idx ? { ...ing, [field]: value } : ing))
    );
  }

  function submit() {
    const check = validate(values);
    setErrors(check.errors);
    setInvalid(!check.ok);
    if (check.ok) {
      onSubmit(cleanRecipe(values));
      return;
    }
    setRejected((n) => n + 1);
  }

  return (
    <KeyboardAvoidingView style={s.screen} behavior="padding">
      <ScrollView
        ref={scroll}
        contentContainerStyle={{ paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View ref={content} collapsable={false}>
          <Barrado largura={width} cor={cor.parede} furo={cor.pano} />
          <View style={s.body}>
            <Campo
              noPano
              editable={!loading}
              campoRef={keep("title")}
              rotulo="Nome da receita"
              value={values.title}
              onChangeText={(v) => set("title", v)}
              erro={errors.title}
            />
            <Campo
              noPano
              editable={!loading}
              rotulo="Descrição"
              dica="Opcional. Um detalhe que ajude quem vai fazer."
              value={values.description}
              onChangeText={(v) => set("description", v)}
              multiline
              style={{ minHeight: 100 }}
            />

            <View>
              <Text style={s.section} accessibilityRole="header">
                Categoria
              </Text>
              <View style={s.categories}>
                {CATEGORIAS.map((c) => {
                  const active = values.category === c.valor;
                  return (
                    <TouchableOpacity
                      key={c.valor}
                      style={[s.category, { width: categoryWidth }, active && s.categoryActive]}
                      onPress={() => set("category", c.valor)}
                      disabled={loading}
                      activeOpacity={0.8}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: active }}
                      accessibilityLabel={c.nome}
                    >
                      <View style={s.motif}>
                        <PontoCruz
                          risco={MOTIVOS[c.valor]}
                          ponto={2.8}
                          cor={active ? undefined : "#B79AA4"}
                        />
                      </View>
                      <Text style={[s.categoryText, active && s.categoryTextActive]}>
                        {c.nome}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View>
              <Text style={s.section} accessibilityRole="header">
                Ingredientes
              </Text>
              {values.ingredients.map((ing, idx) => (
                <View key={idx} style={s.ingredient}>
                  <View style={[s.fields, narrow && { flexDirection: "column", gap: 10 }]}>
                    <View style={narrow ? undefined : { flex: 5 }}>
                      <Campo
                        noPano
                        editable={!loading}
                        campoRef={keep(`quantity-${idx}`)}
                        rotulo="Quantidade"
                        semRotulo={!narrow && idx > 0}
                        nome={`Quantidade do ingrediente ${idx + 1}`}
                        placeholder="2 xícaras"
                        style={s.short}
                        value={ing.quantity}
                        onChangeText={(v) => changeIngredient(idx, "quantity", v)}
                        erro={errors.ingredients[idx]?.quantity}
                        autoCapitalize="none"
                      />
                    </View>
                    <View style={narrow ? undefined : { flex: 6 }}>
                      <Campo
                        noPano
                        editable={!loading}
                        campoRef={keep(`name-${idx}`)}
                        rotulo="Ingrediente"
                        semRotulo={!narrow && idx > 0}
                        nome={`Nome do ingrediente ${idx + 1}`}
                        placeholder="farinha"
                        style={s.short}
                        value={ing.name}
                        onChangeText={(v) => changeIngredient(idx, "name", v)}
                        erro={errors.ingredients[idx]?.name}
                        autoCapitalize="none"
                      />
                    </View>
                  </View>
                  {values.ingredients.length > 1 ? (
                    <TouchableOpacity
                      disabled={loading}
                      style={[
                        s.remove,
                        { marginTop: !narrow && idx > 0 ? 2 : 6 + 22 * fontScale },
                      ]}
                      onPress={() =>
                        set("ingredients", values.ingredients.filter((_, i) => i !== idx))
                      }
                      accessibilityRole="button"
                      accessibilityLabel={`Tirar ingrediente ${idx + 1}`}
                    >
                      <Feather name="x" size={22} color={cor.linha} />
                    </TouchableOpacity>
                  ) : null}
                </View>
              ))}
              <TouchableOpacity
                style={s.add}
                disabled={loading}
                onPress={() =>
                  set("ingredients", [...values.ingredients, { name: "", quantity: "" }])
                }
                accessibilityRole="button"
                accessibilityLabel="Mais um ingrediente"
              >
                <Feather name="plus" size={20} color={cor.linha} />
                <Text style={s.addText}>Mais um ingrediente</Text>
              </TouchableOpacity>
            </View>

            <Campo
              noPano
              editable={!loading}
              rotulo="Modo de preparo"
              dica="Escreva um passo por linha: eles aparecem numerados."
              value={values.instructions}
              onChangeText={(v) => set("instructions", v)}
              multiline
            />

            {invalid || submitError ? (
              <Text style={s.error} accessibilityRole="alert">
                {invalid
                  ? "Falta preencher. Veja os recados abaixo dos campos."
                  : submitError}
              </Text>
            ) : null}
            <Botao tipo="vinho" onPress={submit} enviando={loading && submittingLabel}>
              {submitLabel}
            </Botao>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: cor.pano },
  body: { paddingHorizontal: MARGEM, paddingTop: 18, gap: 22 },
  section: { fontFamily: fonte.forte, fontSize: 23, lineHeight: 30, color: cor.linha, marginBottom: 8 },
  categories: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  category: {
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 7,
    borderRadius: 4,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: cor.risco,
  },
  categoryActive: { borderStyle: "solid", borderColor: cor.linha },
  motif: { height: 50, justifyContent: "flex-end", marginBottom: 6 },
  categoryText: { fontFamily: fonte.texto, fontSize: 15, lineHeight: 21, color: cor.textoSuave },
  categoryTextActive: { fontFamily: fonte.forte, color: cor.linha },
  ingredient: {
    flexDirection: "row",
    gap: 4,
    paddingBottom: 12,
    marginBottom: 12,
    borderBottomWidth: 2,
    borderStyle: "dashed",
    borderColor: cor.risco,
  },
  fields: { flex: 1, flexDirection: "row", gap: 8 },
  short: { fontSize: 17, paddingHorizontal: 10 },
  remove: { width: 48, height: 48, marginRight: -10, alignItems: "center", justifyContent: "center" },
  add: { minHeight: 48, flexDirection: "row", alignItems: "center", gap: 8, alignSelf: "flex-start" },
  addText: { fontFamily: fonte.forte, fontSize: 18, color: cor.linha },
  error: { fontFamily: fonte.forte, fontSize: 17, lineHeight: 24, color: cor.linha },
});
