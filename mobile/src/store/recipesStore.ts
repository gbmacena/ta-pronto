import { create } from "zustand";
import api from "../services/api";

export type Recipe = {
  id: string;
  title: string;
  description: string;
  category?: string;
  [key: string]: any;
};

type RecipesStore = {
  recipes: Recipe[];
  loading: boolean;
  /** A última busca na API falhou; `recipes` guarda o que já tinha chegado. */
  falhou: boolean;
  fetchRecipes: () => Promise<void>;
  /** Receita recém-criada: entra na lista sem esperar a próxima busca. */
  addRecipe: (recipe: Recipe) => void;
  updateRecipe: (recipe: Recipe) => void;
  /** Ids excluídos aqui: uma busca feita antes da exclusão não traz a receita de volta. */
  excluidas: string[];
  removeRecipe: (id: string) => void;
  setRecipes: (recipes: Recipe[]) => void;
};

// Criadas aqui e ainda não vistas em uma busca feita depois delas.
let novas: Recipe[] = [];
let ultimoPedido = 0;
let ultimoAplicado = 0;

export const useRecipesStore = create<RecipesStore>((set, get) => ({
  recipes: [],
  loading: false,
  falhou: false,
  excluidas: [],
  async fetchRecipes() {
    const pedido = ++ultimoPedido;
    const jaCriadas = novas;
    set({ loading: true });
    try {
      const res = await api.get("/recipes");
      // Uma resposta atrasada não passa por cima de outra mais nova.
      if (pedido > ultimoAplicado) {
        ultimoAplicado = pedido;
        novas = novas.filter((n) => !jaCriadas.includes(n));
        const chegou = new Set(res.data.map((r: Recipe) => r.id));
        set({
          recipes: [...res.data, ...novas.filter((n) => !chegou.has(n.id))].filter(
            (r) => !get().excluidas.includes(r.id)
          ),
          falhou: false,
        });
      }
    } catch {
      set({ falhou: true });
    }
    set({ loading: false });
  },
  addRecipe(recipe: Recipe) {
    novas = [...novas, recipe];
    set({ recipes: [...get().recipes.filter((r) => r.id !== recipe.id), recipe] });
  },
  updateRecipe(recipe: Recipe) {
    // Trocar a lista por uma cópia igual faria a tela da receita buscar de novo, sem fim.
    if (!get().recipes.some((r) => r.id === recipe.id)) return;
    set({
      recipes: get().recipes.map((r: Recipe) =>
        r.id === recipe.id ? recipe : r
      ),
    });
  },
  removeRecipe(id: string) {
    set({
      excluidas: [...get().excluidas, id],
      recipes: get().recipes.filter((r) => r.id !== id),
    });
  },
  setRecipes(recipes: Recipe[]) {
    novas = [];
    set({ recipes, falhou: false });
  },
}));
