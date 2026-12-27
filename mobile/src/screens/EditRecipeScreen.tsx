import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import RecipeForm, { EMPTY_RECIPE } from "../components/RecipeForm";
import type { RecipeFields } from "../components/RecipeForm";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { mensagemDeErro } from "../services/erros";
import { useRecipesStore } from "../store/recipesStore";
import type { StackScreenProps } from "../types/navigation";
import { useAviso } from "../ui/Aviso";
import Barra from "../ui/Barra";
import Estado from "../ui/Estado";
import { MARGEM, cor } from "../ui/tema";

export default function EditRecipeScreen({
  route,
  navigation,
}: StackScreenProps<"EditarReceita">) {
  const { id } = route.params;
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const fetchRecipes = useRecipesStore((r) => r.fetchRecipes);
  const avisar = useAviso((a) => a.avisar);

  const [values, setValues] = useState<RecipeFields>(EMPTY_RECIPE);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRecipe();
  }, []);

  async function fetchRecipe() {
    setLoading(true);
    setLoadError("");
    try {
      const { data } = await api.get(`/recipes/${id}`);
      setValues({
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
      });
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
      await fetchRecipes(user.id);
      avisar("Alterações salvas.");
      navigation.goBack();
    } catch (e) {
      setError(mensagemDeErro(e, "As alterações não foram salvas. Tente de novo."));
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
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.pano },
  centro: { flex: 1, justifyContent: "center", paddingHorizontal: MARGEM },
});
