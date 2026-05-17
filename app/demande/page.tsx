"use client";

import { FormEvent, useState } from "react";
import { generateRecipe } from "@/actions/generateRecipe";

export default function DemandePage() {
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = new FormData(e.currentTarget);

    const dishType = form.get("dishType");
    const ingredients = form.get("ingredients");
    const people = form.get("people");

    const response = await generateRecipe(`
      Génère une recette personnalisée.

      Type de plat : ${dishType}
      Ingrédients disponibles : ${ingredients}
      Nombre de personnes : ${people}

      Donne :
      - un titre
      - les ingrédients
      - les étapes
      - une analyse nutritionnelle avec calories, protéines, glucides, lipides, vitamines et minéraux.
    `);

    setRecipe(response || "");
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#fff7ed] px-6 py-10">
      <section className="mx-auto max-w-6xl">
        <div className="mb-10 rounded-[2rem] bg-gradient-to-r from-orange-500 to-rose-500 p-10 text-white shadow-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest">
            Assistant IA culinaire
          </p>

          <h1 className="text-4xl font-extrabold md:text-5xl">
            Crée ta recette personnalisée
          </h1>

          <p className="mt-4 max-w-2xl text-orange-50">
            Indique tes ingrédients, ton objectif nutritionnel et le nombre de
            personnes.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <form
            onSubmit={handleGenerate}
            className="rounded-[2rem] bg-white p-8 shadow-xl border border-orange-100 space-y-6"
          >
            <div>
              <label className="mb-2 block font-semibold text-gray-800">
                Type de plat
              </label>

              <select
                name="dishType"
                className="w-full rounded-2xl border border-gray-200 bg-orange-50 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option>Plat principal</option>
                <option>Dessert</option>
                <option>Entrée</option>
                <option>Petit-déjeuner</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-semibold text-gray-800">
                Ingrédients disponibles
              </label>

              <textarea
                name="ingredients"
                placeholder="Ex : œufs, lait, farine..."
                required
                className="min-h-28 w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-gray-800">
                Nombre de personnes
              </label>

              <input
                name="people"
                type="number"
                min="1"
                placeholder="Ex : 4"
                required
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 py-4 font-bold text-white shadow-lg hover:scale-[1.01] transition"
            >
              {loading ? "Génération..." : "Générer ma recette ✨"}
            </button>

            {recipe && (
  <div className="mt-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-50 to-rose-50 shadow-2xl border border-orange-100">
    <div className="bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-5 text-white">
      <p className="text-sm font-semibold uppercase tracking-widest">
        Recette générée par IA
      </p>
      <h2 className="mt-1 text-2xl font-extrabold">
        Ton plat personnalisé 🍽️
      </h2>
    </div>

    <div className="p-6">
      <div className="mb-5 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-2xl">🔥</p>
          <p className="text-xs font-semibold text-gray-600">Calories</p>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-2xl">🥩</p>
          <p className="text-xs font-semibold text-gray-600">Protéines</p>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-2xl">🥦</p>
          <p className="text-xs font-semibold text-gray-600">Vitamines</p>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-inner">
        <p className="whitespace-pre-line text-gray-700 leading-8">
          {recipe}
        </p>
      </div>
    </div>
  </div>
)}
          </form>

          <aside className="space-y-6">
            <div className="rounded-[2rem] bg-white p-6 shadow-xl border border-orange-100">
              <h2 className="text-xl font-bold text-gray-900">
                Ton profil est pris en compte
              </h2>

              <p className="mt-3 text-gray-600">
                Objectif nutritionnel et préférences seront utilisés.
              </p>
            </div>

            <div className="rounded-[2rem] bg-orange-900 p-6 text-white shadow-xl">
              <h2 className="text-xl font-bold">Analyse nutritionnelle</h2>

              <ul className="mt-4 space-y-3 text-orange-50">
                <li>🔥 Calories estimées</li>
                <li>🥩 Protéines</li>
                <li>🍚 Glucides</li>
                <li>🥑 Lipides</li>
                <li>🥦 Vitamines & minéraux</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}