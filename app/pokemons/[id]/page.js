import Link from 'next/link'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return Array.from({ length: 24 }, (_, idx) => ({
    id: String(idx + 1),
  }))
}

export default async function PokemonDetalhePage({ params }) {
  const { id } = await params
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)

  if (!res.ok) {
    notFound()
  }

  const pokemon = await res.json()

  return (
    <section className="space-y-6">
      <Link href="/pokemons" className="text-sm text-red-600 hover:underline">
        ← Voltar à listagem
      </Link>

      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col sm:flex-row items-center gap-6">
        <img
          src={pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default}
          alt={pokemon.name}
          className="w-40 h-40 object-contain"
        />

        <div className="space-y-2 flex-1">
          <span className="text-sm text-slate-400">#{String(pokemon.id).padStart(3, '0')}</span>
          <h1 className="text-3xl font-bold capitalize">{pokemon.name}</h1>
          <p className="text-slate-600">
            <strong>Tipos:</strong> {pokemon.types.map((t) => t.type.name).join(', ')}
          </p>
          <p className="text-slate-600">
            <strong>Altura:</strong> {pokemon.height / 10} m | <strong>Peso:</strong> {pokemon.weight / 10} kg
          </p>
        </div>
      </div>
    </section>
  )
}