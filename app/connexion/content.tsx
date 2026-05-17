"use client";

import { login } from "@/actions/login";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function Connexion() {
  const [loginResponse, setLoginResponse] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const logged = await login(form);

    if (!logged) {
      setLoginResponse("Identifiant ou mot de passe incorrect");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-100 via-rose-100 to-yellow-100 flex items-center justify-center px-6">
      <section className="w-full max-w-md rounded-3xl bg-white/80 shadow-2xl p-8 border border-white">
        <h1 className="text-3xl font-bold text-center mb-6">Connexion</h1>

        {loginResponse && (
          <p className="mb-4 rounded-xl bg-red-100 text-red-700 px-4 py-3 text-sm">
            {loginResponse}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            name="email"
            placeholder="selena.gomez@email.com"
            required
            className="w-full rounded-xl border border-gray-300 px-4 py-3"
          />

          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            required
            className="w-full rounded-xl border border-gray-300 px-4 py-3"
          />

          <button className="w-full rounded-xl bg-orange-500 text-white font-semibold py-3">
            Se connecter
          </button>
        </form>
      </section>
    </main>
  );
}