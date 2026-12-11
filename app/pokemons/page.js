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
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Pokédex</h1>
        <Link href="/buscar" className="text-sm text-red-600 font-medium hover:underline">
          Ir para busca →
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {pokemons.map((p) => (
          <Link
            key={p.id}
            href={`/pokemons/${p.id}`}
            className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col items-center shadow-sm hover:border-red-400 transition"
          >
            <img src={p.sprite} alt={p.name} className="w-24 h-24 object-contain" />
            <span className="text-xs text-slate-400">#{String(p.id).padStart(3, '0')}</span>
            <span className="mt-1 font-semibold capitalize text-slate-800">{p.name}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}