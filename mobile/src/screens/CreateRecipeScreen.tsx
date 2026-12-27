import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import RecipeForm, { EMPTY_RECIPE } from "../components/RecipeForm";
import type { RecipeFields } from "../components/RecipeForm";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { mensagemDeErro } from "../services/erros";
import { useRecipesStore } from "../store/recipesStore";
import { useAviso } from "../ui/Aviso";
import Barra from "../ui/Barra";
import { cor } from "../ui/tema";

export default function CreateRecipeScreen({ navigation }: any) {
  const { user } = useAuth();
  const { addRecipe, fetchRecipes } = useRecipesStore.getState();
  const avisar = useAviso((a) => a.avisar);
  const [values, setValues] = useState<RecipeFields>(EMPTY_RECIPE);
  // Muda a cada receita criada, para o formulário voltar limpo e no topo.
  const [formId, setFormId] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCreate(recipe: RecipeFields) {
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/recipes", { ...recipe, createdById: user.id });
      // A API devolve a receita sem os ingredientes.
      if (data?.id) addRecipe({ ...recipe, ...data, ingredients: recipe.ingredients });
      fetchRecipes(user.id);
      setValues(EMPTY_RECIPE);
      setFormId((n) => n + 1);
      avisar("Receita guardada.");
      // Quem trocou de aba durante o envio continua onde está.
      if (navigation.isFocused()) navigation.navigate("Receitas");
    } catch (e) {
      const texto = mensagemDeErro(e, "A receita não foi guardada. Tente de novo.");
      setError(texto);
      if (!navigation.isFocused()) avisar(`A receita não foi guardada. ${texto}`);
    }
    setLoading(false);
  }

  return (
    <View style={s.tela}>
      <StatusBar style="light" />
      <Barra titulo="Nova receita" />
      <RecipeForm
        key={formId}
        values={values}
        onChange={setValues}
        onSubmit={handleCreate}
        submitLabel="Guardar receita"
        submittingLabel="Guardando"
        loading={loading}
        submitError={error}
      />
    </View>
  );
}

const s = StyleSheet.create({ tela: { flex: 1, backgroundColor: cor.pano } });
