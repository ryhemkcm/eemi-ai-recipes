"use client";

import { register } from "@/actions/register";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function Inscription() {
    const [registration, setRegistration] = useState<string | null>(null);
    const router = useRouter();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("submit intercepté");

        const form = new FormData(e.currentTarget);
        const registered = await register(form);

        if (!registered) {
            setRegistration("Une erreur est survenue");
        } else {
            router.push("/connexion");
        }
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-orange-100 via-rose-100 to-yellow-100 flex items-center justify-center px-6">
            <section className="w-full max-w-md rounded-3xl bg-white/80 backdrop-blur-md shadow-2xl p-8 border border-white">
                <div className="text-center mb-8">
                    <div className="mb-3 flex justify-center">
                        <img
                            src="/icons/plat.png"
                            alt="logo"
                            className="h-16 w-16 object-contain"
                        />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">Créer un compte</h1>
                    <p className="text-gray-600 mt-2">
                        Rejoins ton assistant de recettes personnalisées
                    </p>
                </div>

                {registration && (
                    <p className="mb-4 rounded-xl bg-red-100 text-red-700 px-4 py-3 text-sm">
                        {registration}
                    </p>
                )}

                <form method="post" onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="fullname" className="block text-sm font-medium text-gray-700 mb-2">
                            Nom complet
                        </label>
                        <input
                            type="text"
                            name="fullname"
                            id="fullname"
                            placeholder="Selena Gomez"
                            required
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                        />
                    </div>

                    <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                            Adresse
                        </label>
                        <input
                            type="text"
                            name="address"
                            id="address"
                            placeholder="10 rue de Paris"
                            required
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                        />
                    </div>

                    <div>
                        <label htmlFor="goal" className="block text-sm font-medium text-gray-700 mb-2">
                            Objectif nutritionnel
                        </label>
                        <select
                            name="goal"
                            id="goal"
                            required
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                        >
                            <option value="">Choisir un objectif</option>
                            <option value="prise_masse">Prise de masse</option>
                            <option value="perte_poids">Perte de poids</option>
                            <option value="energie">Gain d’énergie</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder="selena.gomez@email.com"
                            required
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                            Mot de passe
                        </label>
                        <input
                            type="password"
                            name="password"
                            id="password"
                            placeholder="Minimum 6 caractères"
                            required
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                        />
                    </div>

                    <button
                        type="submit"
                        onClick={() => console.log("bouton cliqué")}
                        className="w-full rounded-xl bg-orange-500 text-white font-semibold py-3 hover:bg-orange-600 transition shadow-lg"
                    >
                        S&apos;inscrire
                    </button>
                </form>

                <p className="text-center text-sm text-gray-600 mt-6">
                    Déjà un compte ?{" "}
                    <a href="/connexion" className="font-semibold text-orange-600 hover:text-orange-700">
                        Connexion
                    </a>
                </p>
            </section>
        </main>
    );
}