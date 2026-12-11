import Link from 'next/link'

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h1 className="text-3xl font-bold text-slate-900">Pokédex PWEB</h1>
        <p className="mt-2 text-slate-600">
          Aplicação web desenvolvida em Next.js (App Router) com integração à PokéAPI,
          autenticação e persistência de dados no Supabase.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/pokemons"
            className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700"
          >
            Ver Pokédex
          </Link>
          <Link
            href="/buscar"
            className="bg-slate-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-slate-900"
          >
            Buscar Pokémon
          </Link>
          <Link
            href="/meus-pokemons"
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-emerald-700"
          >
            Gerir Meus Pokémon
          </Link>
        </div>
      </div>
    </section>
  )
}