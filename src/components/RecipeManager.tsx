import { useState } from "react";
import { Ingredient } from "../data/ingredients";
import Category from "./CategorySection";
import ProduceRecipes from "./ProduceRecipes";

function RecipeManager() {
  const [selectedIngredients, setSelectedIngredients] = useState<Ingredient[]>([]);

  const handleAdd = (ingredient: Ingredient) => {
    setSelectedIngredients((prev) => (prev.find((i) => i.id === ingredient.id) ? prev : [...prev, ingredient]));
  };

  const handleRemove = (id: number) => {
    setSelectedIngredients((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="app-contents">
      <Category onAdd={handleAdd} />
      <ProduceRecipes
        selectedIngredients={selectedIngredients}
        onRemove={handleRemove}
      />
    </div>
  );
}

export default RecipeManager;
