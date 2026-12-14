import Link from 'next/link'

export const revalidate = 3600

export default async function PokemonsPage() {
  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=24')
  const data = await res.json()

  const pokemons = data.results.map((item) => {
    const id = item.url.split('/').filter(Boolean).pop()
    return {
      id,
      name: item.name,
      sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    }
  })

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Pokédex</h1>
          <p className="text-sm text-slate-500">
            Clique num Pokémon para ver os atributos e tipos completos
          </p>
        </div>
        <Link
          href="/buscar"
          className="inline-flex items-center gap-1 rounded-xl bg-red-50 px-3.5 py-2 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100"
        >
          Ir para busca →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {pokemons.map((p) => (
          <Link
            key={p.id}
            href={`/pokemons/${p.id}`}
            className="group relative flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-red-300 hover:shadow-md"
          >
            <span className="self-end rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-500 transition-colors group-hover:bg-red-50 group-hover:text-red-600">
              #{String(p.id).padStart(3, '0')}
            </span>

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
    </section>
  )
}