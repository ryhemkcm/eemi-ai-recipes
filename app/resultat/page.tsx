"use client";

import { useEffect, useState } from "react";

export default function ResultatPage() {
  const [recipe, setRecipe] = useState("");

  useEffect(() => {
    setRecipe(sessionStorage.getItem("generatedRecipe") || "");
  }, []);

  return (
    <main className="min-h-screen bg-[#fff7ed] px-6 py-10">
      <section className="mx-auto max-w-5xl">
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-2xl">
          <div className="bg-gradient-to-r from-orange-500 to-rose-500 p-10 text-white">
            <p className="text-sm font-bold uppercase tracking-widest">
              Recette générée
            </p>
            <h1 className="mt-3 text-5xl font-extrabold">
              Ta recette personnalisée 🍽️
            </h1>
          </div>

          <div className="p-8">
            <div className="mb-8 grid gap-4 md:grid-cols-4">
              <div className="rounded-3xl bg-orange-50 p-5 text-center">🔥 Calories</div>
              <div className="rounded-3xl bg-orange-50 p-5 text-center">🥩 Protéines</div>
              <div className="rounded-3xl bg-orange-50 p-5 text-center">🍚 Glucides</div>
              <div className="rounded-3xl bg-orange-50 p-5 text-center">🥑 Lipides</div>
            </div>

            <div className="rounded-3xl bg-orange-50 p-6">
              <p className="whitespace-pre-line leading-8 text-gray-700">
                {recipe || "Aucune recette générée."}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/dashboard"
                className="rounded-2xl bg-orange-500 px-6 py-3 font-bold text-white"
              >
                Générer une autre recette
              </a>

              <a
                href="/recettes"
                className="rounded-2xl bg-gray-900 px-6 py-3 font-bold text-white"
              >
                Voir mes recettes
              </a>

              <a
                href="/recherche"
                className="rounded-2xl border border-orange-400 px-6 py-3 font-bold text-orange-600"
              >
                Rechercher une recette
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}