"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Lottie from "lottie-react";
import animationData from "./animation.json";

import { generateRecipe } from "@/actions/generateRecipe";
import { saveRecipe } from "../../actions/saveRecipe";

export default function DashboardPage() {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleGenerate = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const form = new FormData(e.currentTarget);

        const dishType = form.get("dishType") as string;
        const ingredients = form.get("ingredients") as string;
        const people = form.get("people") as string;

        const response = await generateRecipe(`
      Génère une recette personnalisée.

      Type de plat : ${dishType}
      Ingrédients disponibles : ${ingredients}
      Nombre de personnes : ${people}

      Donne :
      - un titre
      - les ingrédients
      - les étapes
      - une analyse nutritionnelle complète avec calories, protéines, glucides, lipides, vitamines et minéraux.
    `);

        await saveRecipe({
            title: `${dishType} aux ingrédients disponibles`,
            dishType,
            ingredients,
            people: Number(people),
            content: response || "",
        });

        sessionStorage.setItem("generatedRecipe", response || "");

        setLoading(false);
        router.push("/resultat");
    };

    return (
        <main className="min-h-screen overflow-hidden bg-gradient-to-br from-orange-50 via-rose-50 to-yellow-50 px-6 py-8">
            <section className="mx-auto w-full max-w-[1700px]">
                <div className="mb-6 grid items-center gap-4 rounded-[2.5rem] bg-white/80 p-6 shadow-2xl border border-white lg:grid-cols-2">
                    <div>
                        <p className="ml-10 mb-4 inline-block rounded-full bg-orange-100 px-5 py-2 text-sm font-bold uppercase tracking-widest text-orange-600">
                            Assistant cuisine
                        </p>

                        <h1 className="ml-10 text-4xl font-black leading-tight text-gray-900 md:text-5xl">
                            On cuisine quoi
                            <span className="ml-10 block bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
                                aujourd’hui ?
                            </span>
                        </h1>

                        <p className="ml-10 mt-6 max-w-xl text-lg text-gray-600">
                            Donne les ingrédients que tu as à la maison et découvre
                            instantanément une recette gourmande adaptée à ton envie du moment.
                        </p>
                    </div>

                    <div className="flex justify-center">
                        <div className="h-[250px] w-full max-w-xs overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-100 to-rose-100 p-2 shadow-inner">
                            <Lottie animationData={animationData} loop />
                        </div>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1.6fr_0.6fr]">
                    <form
                        method="post"
                        onSubmit={handleGenerate}
                        className="min-h-[760px] space-y-7 rounded-[2.5rem] bg-white p-10 shadow-2xl border border-orange-100"
                    >
                        <div>
                            <label className="mb-3 flex items-center gap-3 text-lg font-bold text-gray-900">
                                <img
                                    src="/icons/plat.png"
                                    alt="plat"
                                    className="h-10 w-10 object-contain"
                                />
                                <span>Type de plat</span>
                            </label>

                            <select
                                name="dishType"
                                className="w-full rounded-2xl border border-gray-200 bg-orange-50 px-5 py-4 outline-none focus:ring-2 focus:ring-orange-400"
                            >
                                <option>Plat principal</option>
                                <option>Dessert</option>
                                <option>Entrée</option>
                                <option>Petit-déjeuner</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-3 flex items-center gap-3 text-lg font-bold text-gray-900">
                                <img
                                    src="/icons/ingredient.png"
                                    alt="ingredients"
                                    className="h-10 w-10 object-contain"
                                />
                                <span>Ingrédients disponibles</span>
                            </label>

                            <textarea
                                name="ingredients"
                                required
                                placeholder="Ex : riz, poulet, tomates, œufs, avocat..."
                                className="min-h-48 w-full rounded-2xl border border-gray-200 px-5 py-4 outline-none focus:ring-2 focus:ring-orange-400"
                            />
                        </div>

                        <div>
                            <label className="mb-3 flex items-center gap-3 text-lg font-bold text-gray-900">
                                <img
                                    src="/icons/personne.png"
                                    alt="personnes"
                                    className="h-10 w-10 object-contain"
                                />
                                <span>Nombre de personnes</span>
                            </label>

                            <input
                                name="people"
                                type="number"
                                min="1"
                                required
                                placeholder="Ex : 4"
                                className="w-full rounded-2xl border border-gray-200 px-5 py-4 outline-none focus:ring-2 focus:ring-orange-400"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 py-5 text-lg font-extrabold text-white shadow-xl transition hover:scale-[1.01] disabled:opacity-60"
                        >
                            {loading
                                ? "Création de la recette..."
                                : "Créer ma recette magique ✨"}
                        </button>
                    </form>

                    <aside className="w-full space-y-6">
                        <a
                            href="/recettes"
                            className="block rounded-[2.5rem] bg-white p-8 shadow-xl border border-orange-100 transition hover:-translate-y-1"
                        >
                            <div className="flex items-center gap-3">
                                <img
                                    src="/icons/book.png"
                                    alt="recipes"
                                    className="h-8 w-8 object-contain"
                                />

                                <h2 className="text-2xl font-extrabold text-gray-900">
                                    Mes recettes
                                </h2>
                            </div>

                            <p className="mt-2 text-gray-600">
                                Retrouve toutes tes créations culinaires.
                            </p>
                        </a>

                        <a
                            href="/recherche"
                            className="block rounded-[2.5rem] bg-pink-400 p-8 text-white shadow-xl transition hover:-translate-y-1"
                        >
                            <div className="flex items-center gap-3">
                                <img
                                    src="/icons/search.png"
                                    alt="search"
                                    className="h-8 w-8 object-contain"
                                />

                                <h2 className="text-2xl font-extrabold">Recherche</h2>
                            </div>

                            <p className="mt-2 text-orange-100">
                                Recherche par nom, ingrédient ou type de plat.
                            </p>
                        </a>

                        <a
                            href="/profil"
                            className="block rounded-[2.5rem] bg-white p-8 shadow-xl border border-orange-100 transition hover:-translate-y-1"
                        >
                            <div className="flex items-center gap-3">
                                <img
                                    src="/icons/profile (2).png"
                                    alt="profile"
                                    className="h-8 w-8 object-contain"
                                />

                                <h2 className="text-2xl font-extrabold text-gray-900">
                                    Mon profil
                                </h2>
                            </div>

                            <p className="mt-2 text-gray-600">
                                Gère tes objectifs et préférences alimentaires.
                            </p>
                        </a>
                    </aside>
                </div>
            </section>
        </main>
    );
}