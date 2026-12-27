import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import RecipeForm, { EMPTY_RECIPE, cleanRecipe } from "../components/RecipeForm";
import type { RecipeFields } from "../components/RecipeForm";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { mensagemDeErro } from "../services/erros";
import { useRecipesStore } from "../store/recipesStore";
import type { StackScreenProps } from "../types/navigation";
import { useAviso } from "../ui/Aviso";
import Barra from "../ui/Barra";
import Estado from "../ui/Estado";
import GuardaSaida from "../ui/GuardaSaida";
import { MARGEM, cor } from "../ui/tema";

export default function EditRecipeScreen({
  route,
  navigation,
}: StackScreenProps<"EditarReceita">) {
  const { id } = route.params;
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const { fetchRecipes, updateRecipe } = useRecipesStore.getState();
  const avisar = useAviso((a) => a.avisar);

  const [values, setValues] = useState<RecipeFields>(EMPTY_RECIPE);
  const [original, setOriginal] = useState<RecipeFields>(EMPTY_RECIPE);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const changed = useMemo(
    () => JSON.stringify(cleanRecipe(values)) !== JSON.stringify(cleanRecipe(original)),
    [values, original]
  );

  useEffect(() => {
    fetchRecipe();
  }, []);

  // Quem já saiu durante o envio não pode ter a tela em que está fechada.
  useEffect(() => {
    if (saved && navigation.isFocused()) navigation.goBack();
  }, [saved]);

  async function fetchRecipe() {
    setLoading(true);
    setLoadError("");
    try {
      const { data } = await api.get(`/recipes/${id}`);
      const recipe: RecipeFields = {
        title: data.title || "",
        description: data.description || "",
        instructions: data.instructions || "",
        category: data.category || EMPTY_RECIPE.category,
        ingredients: data.ingredients?.length
          ? data.ingredients.map((ing: any) => ({
              name: ing.name,
              quantity: ing.quantity,
            }))
          : EMPTY_RECIPE.ingredients,
      };
      setValues(recipe);
      setOriginal(recipe);
    } catch (e) {
      setLoadError(mensagemDeErro(e, "Tente de novo daqui a pouco."));
    }
    setLoading(false);
  }

  async function handleSave(recipe: RecipeFields) {
    setError("");
    setSaving(true);
    try {
      await api.put(`/recipes/${id}`, recipe);
      const atual = useRecipesStore.getState().recipes.find((r) => r.id === id);
      if (atual) updateRecipe({ ...atual, ...recipe });
      fetchRecipes(user.id);
      avisar("Alterações salvas.");
      setSaved(true);
    } catch (e) {
      const texto = mensagemDeErro(e, "As alterações não foram salvas. Tente de novo.");
      setError(texto);
      if (!navigation.isFocused()) avisar(`A receita não foi salva. ${texto}`);
      setSaving(false);
    }
  }

  return (
    <View style={[s.tela, { paddingBottom: insets.bottom }]}>
      <StatusBar style="light" />
      <Barra titulo="Editar receita" aoVoltar={() => navigation.goBack()} />
      {loading || loadError ? (
        <View style={s.centro}>
          {loading ? (
            <ActivityIndicator
              size="large"
              color={cor.linha}
              accessibilityLabel="Carregando receita"
            />
          ) : (
            <Estado
              noPano
              titulo="A receita não carregou"
              texto={loadError}
              acao="Tentar de novo"
              aoAgir={fetchRecipe}
            />
          )}
        </View>
      ) : (
        <RecipeForm
          values={values}
          onChange={setValues}
          onSubmit={handleSave}
          submitLabel="Salvar alterações"
          submittingLabel="Salvando"
          loading={saving}
          submitError={error}
        />
      )}
      <GuardaSaida mudou={changed && !loading && !saved} enviando={saving} />
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.pano },
  centro: { flex: 1, justifyContent: "center", paddingHorizontal: MARGEM },
});
