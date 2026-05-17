export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-[#fff7ed] p-10">
      <section className="mx-auto max-w-4xl rounded-[2rem] bg-white p-8 shadow-2xl">

        <h1 className="text-4xl font-extrabold mb-8">
          Liste de courses 🛒
        </h1>

        <ul className="space-y-4 text-lg">
          <li>🥚 Œufs</li>
          <li>🍅 Tomates</li>
          <li>🍗 Poulet</li>
          <li>🥦 Brocolis</li>
        </ul>

      </section>
    </main>
  );
}