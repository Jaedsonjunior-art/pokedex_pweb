'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function BuscarPage() {
  const [termo, setTermo] = useState('')
  const [resultado, setResultado] = useState(null)
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const query = termo.trim().toLowerCase()
    if (!query) return

    setCarregando(true)
    setErro('')
    setResultado(null)

    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`)
      if (!res.ok) {
        setErro('Pokémon não encontrado.')
      } else {
        const data = await res.json()
        setResultado(data)
      }
    } catch {
      setErro('Erro ao consultar a PokéAPI.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Buscar Pokémon</h1>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          placeholder="Ex.: pikachu ou 25"
          className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2"
        />
        <button
          type="submit"
          disabled={carregando}
          className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 disabled:opacity-50"
        >
          {carregando ? 'A buscar...' : 'Buscar'}
        </button>
      </form>

      {erro && <p className="text-red-600 font-medium">{erro}</p>}

      {resultado && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex items-center gap-6 shadow-sm">
          <img
            src={resultado.sprites.front_default}
            alt={resultado.name}
            className="w-28 h-28 object-contain"
          />
          <div className="space-y-2">
            <h2 className="text-xl font-bold capitalize">
              #{resultado.id} — {resultado.name}
            </h2>
            <p className="text-sm text-slate-600">
              Tipos: {resultado.types.map((t) => t.type.name).join(', ')}
            </p>
            <Link
              href={`/pokemons/${resultado.id}`}
              className="inline-block text-sm text-red-600 font-medium hover:underline"
            >
              Ver detalhes completos →
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}