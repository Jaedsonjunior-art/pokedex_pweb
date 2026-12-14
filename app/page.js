import Link from 'next/link'

export default function HomePage() {
  return (
    <section className="space-y-8">
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-10">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-red-600 via-red-500 to-rose-500" />

        <div className="max-w-2xl space-y-4">
          <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-700">
            Next.js App Router • PokéAPI • Supabase
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Pokédex PWEB
          </h1>

          <p className="text-base leading-relaxed text-slate-600">
            Explore criaturas da PokéAPI, pesquise estatísticas por nome ou número e monte a
            sua própria equipa personalizada com persistência na nuvem.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/pokemons"
              className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-red-600/20 transition-all hover:bg-red-700 active:scale-[0.99]"
            >
              Ver Pokédex
            </Link>
            <Link
              href="/buscar"
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 active:scale-[0.99]"
            >
              Buscar Pokémon
            </Link>
            <Link
              href="/meus-pokemons"
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-800 transition-all hover:bg-emerald-100 active:scale-[0.99]"
            >
              Gerir Meus Pokémon
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">01 • Catálogo</p>
          <h2 className="mt-1 text-base font-bold text-slate-900">Explorar Pokédex</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Navegue pelos primeiros Pokémon com sprites oficiais e páginas de detalhes.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-700">02 • Pesquisa</p>
          <h2 className="mt-1 text-base font-bold text-slate-900">Busca Instantânea</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Encontre qualquer Pokémon diretamente pelo nome em inglês ou número da Pokédex.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">03 • Equipa</p>
          <h2 className="mt-1 text-base font-bold text-slate-900">Coleção do Treinador</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Adicione Pokémon favoritos, defina apelidos, ajuste níveis e organize a sua equipa.
          </p>
        </div>
      </div>
    </section>
  )
}