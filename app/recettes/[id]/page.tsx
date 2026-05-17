export default function DetailRecettePage() {
  return (
    <main className="min-h-screen bg-[#fff7ed] p-10">
      <section className="mx-auto max-w-4xl rounded-[2rem] bg-white p-8 shadow-2xl">

        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-500">
            Recette IA
          </p>

          <h1 className="mt-2 text-5xl font-extrabold text-gray-900">
            Poulet healthy 🍗
          </h1>

          <p className="mt-4 text-gray-600">
            Recette personnalisée générée selon votre profil nutritionnel.
          </p>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-4">

          <div className="rounded-3xl bg-orange-50 p-5 text-center">
            <p className="text-3xl">🔥</p>
            <p className="mt-2 font-bold">450 kcal</p>
          </div>

          <div className="rounded-3xl bg-orange-50 p-5 text-center">
            <p className="text-3xl">🥩</p>
            <p className="mt-2 font-bold">35g protéines</p>
          </div>

          <div className="rounded-3xl bg-orange-50 p-5 text-center">
            <p className="text-3xl">🍚</p>
            <p className="mt-2 font-bold">40g glucides</p>
          </div>

          <div className="rounded-3xl bg-orange-50 p-5 text-center">
            <p className="text-3xl">🥑</p>
            <p className="mt-2 font-bold">15g lipides</p>
          </div>

        </div>

        <div className="rounded-[2rem] bg-gradient-to-br from-orange-50 to-rose-50 p-8">

          <h2 className="text-3xl font-bold mb-6">
            Préparation 🍽️
          </h2>

          <div className="space-y-5 text-gray-700 leading-8">

            <p>
              1. Préchauffez le four à 200°C.
            </p>

            <p>
              2. Faites cuire le quinoa pendant 12 minutes.
            </p>

            <p>
              3. Faites revenir le poulet avec les épices.
            </p>

            <p>
              4. Servez avec les légumes rôtis.
            </p>

          </div>
        </div>

      </section>
    </main>
  );
}