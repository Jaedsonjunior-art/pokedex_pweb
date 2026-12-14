'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'

export default function BuscarPage() {
  const [catalogo, setCatalogo] = useState([])
  const [termo, setTermo] = useState('')
  const [resultado, setResultado] = useState(null)
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  useEffect(() => {
    let ativo = true

    async function carregarCatalogo() {
      try {
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=251')
        if (!res.ok) return
        const data = await res.json()

        const lista = (data.results || []).map((item) => {
          const id = Number(item.url.split('/').filter(Boolean).pop())
          return {
            id,
            name: item.name,
            gen: id <= 151 ? 1 : 2,
            sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
          }
        })

        if (ativo) setCatalogo(lista)
      } catch {
        // Mantém a busca direta por submit funcionando mesmo se o catálogo falhar
      }
    }

    carregarCatalogo()
    return () => {
      ativo = false
    }
  }, [])

  const sugestoes = useMemo(() => {
    const q = termo.trim().toLowerCase()
    if (!q || catalogo.length === 0) return []

    const apenasNumeros = /^\d+$/.test(q)

    const filtrados = catalogo.filter((p) => {
      if (apenasNumeros) {
        return String(p.id).startsWith(q)
      }
      return p.name.includes(q)
    })

    // Prioriza quem começa com o texto digitado
    filtrados.sort((a, b) => {
      if (apenasNumeros) return a.id - b.id
      const aStarts = a.name.startsWith(q) ? 0 : 1
      const bStarts = b.name.startsWith(q) ? 0 : 1
      return aStarts - bStarts || a.id - b.id
    })

    return filtrados.slice(0, 8)
  }, [termo, catalogo])

  async function buscarPokemonDetalhado(valor) {
    const query = String(valor || '').trim().toLowerCase()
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

  function handleSubmit(e) {
    e.preventDefault()
    buscarPokemonDetalhado(termo)
  }

  function selecionarSugestao(pokemon) {
    setTermo(pokemon.name)
    buscarPokemonDetalhado(pokemon.id)
  }

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Buscar Pokémon</h1>
        <p className="mt-1 text-sm text-slate-500">
          Digite para ver opções da 1ª e 2ª geração em tempo real (ex.:{' '}
          <span className="font-medium text-slate-700">cyn</span>,{' '}
          <span className="font-medium text-slate-700">pikachu</span> ou{' '}
          <span className="font-medium text-slate-700">25</span>).
        </p>

        <form onSubmit={handleSubmit} className="relative mt-4 flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <input
              type="text"
              value={termo}
              onChange={(e) => {
                setTermo(e.target.value)
                if (erro) setErro('')
              }}
              placeholder="Ex.: cyndaquil, pikachu ou 25"
              autoComplete="off"
              className="w-full rounded-xl border border-slate-300 bg-slate-50/60 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-red-500 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
            />

            {sugestoes.length > 0 && (
              <ul
                role="listbox"
                className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl"
              >
                {sugestoes.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => selecionarSugestao(p)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-2 text-left transition-colors hover:bg-red-50/70"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={p.sprite}
                          alt={p.name}
                          className="h-10 w-10 rounded-lg bg-slate-50 object-contain"
                        />
                        <div>
                          <span className="text-sm font-bold capitalize text-slate-900">
                            {p.name}
                          </span>
                          <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
                            G{p.gen}
                          </span>
                        </div>
                      </div>

                      <span className="text-xs font-bold text-slate-400">
                        #{String(p.id).padStart(3, '0')}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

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