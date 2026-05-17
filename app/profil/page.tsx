export default function ProfilPage() {
  return (
    <main className="min-h-screen bg-[#fff7ed] p-10">
      <section className="mx-auto max-w-3xl rounded-[2rem] bg-white p-8 shadow-2xl">
        <h1 className="text-4xl font-extrabold mb-8">
          Mon profil 👤
        </h1>

        <div className="space-y-6">

          <div>
            <label className="block mb-2 font-semibold">
              Intolérances alimentaires
            </label>

            <textarea
              placeholder="Ex : gluten, lactose..."
              className="w-full rounded-2xl border border-gray-200 p-4"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Objectif nutritionnel
            </label>

            <select className="w-full rounded-2xl border border-gray-200 p-4">
              <option>Prise de masse</option>
              <option>Perte de poids</option>
              <option>Gain d’énergie</option>
            </select>
          </div>

          <button className="rounded-2xl bg-orange-500 px-8 py-4 text-white font-bold">
            Sauvegarder
          </button>

        </div>
      </section>
    </main>
  );
}