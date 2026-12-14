import Link from 'next/link'

export const revalidate = 3600

export default async function PokemonsPage({ searchParams }) {
  const params = await searchParams
  const gen = params?.gen || 'all'
  const page = Math.max(1, Number(params?.page) || 1)
  const perPage = 36

  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=251', {
    next: { revalidate: 3600 },
  })
  const data = await res.json()

  let pokemons = data.results.map((item) => {
    const id = Number(item.url.split('/').filter(Boolean).pop())
    return {
      id,
      name: item.name,
      gen: id <= 151 ? 1 : 2,
      sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    }
  })

  if (gen === '1') pokemons = pokemons.filter((p) => p.gen === 1)
  if (gen === '2') pokemons = pokemons.filter((p) => p.gen === 2)

  const totalPages = Math.max(1, Math.ceil(pokemons.length / perPage))
  const safePage = Math.min(page, totalPages)
  const start = (safePage - 1) * perPage
  const visiblePokemons = pokemons.slice(start, start + perPage)

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Pokédex (1ª e 2ª Geração)
          </h1>
          <p className="text-sm text-slate-500">
            Mostrando {visiblePokemons.length} de {pokemons.length} Pokémon • Clique para ver golpes, status e evoluções
          </p>
        </div>

        <Link
          href="/buscar"
          className="inline-flex items-center gap-1 rounded-xl bg-red-50 px-3.5 py-2 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100"
        >
          Ir para busca →
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Link
          href="/pokemons?gen=all&page=1"
          className={`rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors ${
            gen === 'all'
              ? 'bg-red-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          Todas (1–251)
        </Link>
        <Link
          href="/pokemons?gen=1&page=1"
          className={`rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors ${
            gen === '1'
              ? 'bg-red-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          1ª Geração (#001–#151)
        </Link>
        <Link
          href="/pokemons?gen=2&page=1"
          className={`rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors ${
            gen === '2'
              ? 'bg-red-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          2ª Geração (#152–#251)
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {visiblePokemons.map((p) => (
          <Link
            key={p.id}
            href={`/pokemons/${p.id}`}
            className="group relative flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-red-300 hover:shadow-md"
          >
            <div className="flex w-full items-center justify-between">
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
                G{p.gen}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-500 transition-colors group-hover:bg-red-50 group-hover:text-red-600">
                #{String(p.id).padStart(3, '0')}
              </span>
            </div>

            <div className="my-2 flex h-24 w-24 items-center justify-center rounded-full bg-slate-50 transition-colors group-hover:bg-red-50/50">
              <img
                src={p.sprite}
                alt={p.name}
                className="h-22 w-22 object-contain transition-transform duration-200 group-hover:scale-110"
              />
            </div>

            <span className="mt-1 text-base font-bold capitalize text-slate-800 transition-colors group-hover:text-red-600">
              {p.name}
            </span>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white px-5 py-3.5 shadow-sm">
          <Link
            href={`/pokemons?gen=${gen}&page=${Math.max(1, safePage - 1)}`}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              safePage <= 1
                ? 'pointer-events-none bg-slate-100 text-slate-400'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            ← Anterior
          </Link>

          <span className="text-sm font-medium text-slate-600">
            Página <strong className="text-slate-900">{safePage}</strong> de{' '}
            <strong className="text-slate-900">{totalPages}</strong>
          </span>

          <Link
            href={`/pokemons?gen=${gen}&page=${Math.min(totalPages, safePage + 1)}`}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              safePage >= totalPages
                ? 'pointer-events-none bg-slate-100 text-slate-400'
                : 'bg-red-600 text-white hover:bg-red-700'
            }`}
          >
            Próxima →
          </Link>
        </div>
      )}
    </section>
  )
}