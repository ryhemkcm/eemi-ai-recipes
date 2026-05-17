import supabase from "@/supabase/client";

export default async function RecettesPage() {
  const client = await supabase();

  const { data: recipes, error } = await client
    .from("recipes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
  }

  return (
    <main className="min-h-screen bg-[#fff7ed] p-10">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/icons/book.png"
              alt="recipes"
              className="h-10 w-10 object-contain"
            />

            <h2 className="text-2xl font-extrabold text-gray-900">
              Mes recettes
            </h2>
          </div>

          <a
            href="/dashboard"
            className="rounded-2xl bg-orange-500 px-5 py-3 font-bold text-white"
          >
            Nouvelle recette
          </a>
        </div>

        {recipes && recipes.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <div
                key={recipe.id}
                className="rounded-[2rem] bg-white p-6 shadow-xl border border-orange-100"
              >
                <p className="mb-2 text-sm font-bold uppercase text-orange-500">
                  {recipe.dish_type}
                </p>

                <h2 className="text-2xl font-bold text-gray-900">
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
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] bg-white p-10 text-center shadow-xl">
            <p className="text-xl font-bold text-gray-800">
              Aucune recette enregistrée pour le moment.
            </p>

            <a
              href="/dashboard"
              className="mt-5 inline-block rounded-2xl bg-orange-500 px-6 py-3 font-bold text-white"
            >
              Générer ma première recette
            </a>
          </div>
        )}
      </section>
    </main>
  );
}