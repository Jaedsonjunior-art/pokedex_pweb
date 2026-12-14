import Link from 'next/link'
import { ListaInfinita } from './ListaInfinita'

export const revalidate = 3600

export default async function PokemonsPage({ searchParams }) {
  const params = await searchParams
  const gen = params?.gen || 'all'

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

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/85 bg-white/90 px-5 py-4 shadow-sm backdrop-blur-md">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Pokédex (1ª e 2ª Geração)
          </h1>
          <p className="text-sm text-slate-500">
            Role a lista para carregar mais Pokémon • Clique para ver golpes, status e evoluções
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
          href="/pokemons?gen=all"
          className={`rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors ${
            gen === 'all'
              ? 'bg-red-600 text-white'
              : 'border border-slate-200 bg-white/90 text-slate-700 hover:bg-white'
          }`}
        >
          Todas (1–251)
        </Link>
        <Link
          href="/pokemons?gen=1"
          className={`rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors ${
            gen === '1'
              ? 'bg-red-600 text-white'
              : 'border border-slate-200 bg-white/90 text-slate-700 hover:bg-white'
          }`}
        >
          1ª Geração (#001–#151)
        </Link>
        <Link
          href="/pokemons?gen=2"
          className={`rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors ${
            gen === '2'
              ? 'bg-red-600 text-white'
              : 'border border-slate-200 bg-white/90 text-slate-700 hover:bg-white'
          }`}
        >
          2ª Geração (#152–#251)
        </Link>
      </div>

      <ListaInfinita pokemons={pokemons} batchSize={24} />
    </section>
  )
}