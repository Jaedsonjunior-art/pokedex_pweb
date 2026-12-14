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
    <section className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Buscar Pokémon</h1>
        <p className="mt-1 text-sm text-slate-500">
          Pesquise pelo nome (ex.: <span className="font-medium text-slate-700">pikachu</span>) ou pelo número da Pokédex (ex.: <span className="font-medium text-slate-700">25</span>).
        </p>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            placeholder="Ex.: pikachu ou 25"
            className="flex-1 rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-red-500 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
          />
          <button
            type="submit"
            disabled={carregando}
            className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-red-600/20 transition-all hover:bg-red-700 active:scale-[0.99] disabled:opacity-50"
          >
            {carregando ? 'A buscar...' : 'Buscar'}
          </button>
        </form>
      </div>

      {erro && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {erro}
        </div>
      )}

      {resultado && (
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:flex-row">
          <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl bg-slate-50">
            <img
              src={resultado.sprites.front_default}
              alt={resultado.name}
              className="h-28 w-28 object-contain"
            />
          </div>

          <div className="flex-1 space-y-3 text-center sm:text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                #{String(resultado.id).padStart(3, '0')}
              </span>
              <h2 className="text-2xl font-extrabold capitalize text-slate-900">
                {resultado.name}
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {resultado.types.map((t) => (
                <span
                  key={t.type.name}
                  className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700"
                >
                  {t.type.name}
                </span>
              ))}
            </div>

            <div className="pt-1">
              <Link
                href={`/pokemons/${resultado.id}`}
                className="inline-flex items-center gap-1 rounded-xl bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100"
              >
                Ver detalhes completos →
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}