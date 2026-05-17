"use client";

import { useEffect, useState } from "react";
import { searchRecipes } from "../../actions/searchRecipe";

type Recipe = {
  id: string;
  title: string;
  content: string;
  dish_type: string;
  ingredients: string;
};

export default function RecherchePage() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      const data = await searchRecipes(search);
      setRecipes(data as Recipe[]);
    };

    fetchRecipes();
  }, [search]);

  return (
    <main className="min-h-screen bg-[#fff7ed] p-10">
      <section className="mx-auto max-w-6xl">
        <div className="rounded-[2.5rem] bg-white p-8 shadow-2xl">
          <h1 className="mb-6 text-4xl font-extrabold text-gray-900">
            Rechercher une recette 🔎
          </h1>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Nom, ingrédient ou type de plat..."
            className="w-full rounded-2xl border border-gray-200 px-5 py-4 outline-none focus:ring-2 focus:ring-orange-400"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recipes.length > 0 ? (
              recipes.map((recipe) => (
                <div
                  key={recipe.id}
                  className="rounded-[2rem] border border-orange-100 bg-orange-50 p-6 shadow-lg"
                >
                  <p className="mb-2 text-sm font-bold uppercase text-orange-500">
                    {recipe.dish_type}
                  </p>

                  <h2 className="text-2xl font-extrabold text-gray-900">
                    {recipe.title}
                  </h2>

                  <p className="mt-3 line-clamp-4 text-gray-600">
                    {recipe.content}
                  </p>

                  <a
                    href={`/recettes/${recipe.id}`}
                    className="mt-5 inline-block font-bold text-orange-500"
                  >
                    Voir la recette →
                  </a>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-3xl bg-orange-50 p-10 text-center">
                <p className="text-lg text-gray-600">
                  Aucun résultat trouvé.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}