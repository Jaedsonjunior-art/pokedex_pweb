'use client'

import { useEffect, useMemo, useState } from 'react'
import { adicionarPokemon } from './actions'

export function FormCapturar() {
  const [catalogo, setCatalogo] = useState([])
  const [busca, setBusca] = useState('')
  const [selecionado, setSelecionado] = useState(null)
  const [apelido, setApelido] = useState('')
  const [nivel, setNivel] = useState(5)
  const [aberto, setAberto] = useState(false)
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    let ativo = true
    async function carregar() {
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
      } catch {}
    }
    carregar()
    return () => {
      ativo = false
    }
  }, [])

  const sugestoes = useMemo(() => {
    const q = busca.trim().toLowerCase()
    if (!q || catalogo.length === 0) return []
    const apenasNumeros = /^\d+$/.test(q)

    const filtrados = catalogo.filter((p) =>
      apenasNumeros ? String(p.id).startsWith(q) : p.name.includes(q)
    )

    filtrados.sort((a, b) => {
      if (apenasNumeros) return a.id - b.id
      const aStarts = a.name.startsWith(q) ? 0 : 1
      const bStarts = b.name.startsWith(q) ? 0 : 1
      return aStarts - bStarts || a.id - b.id
    })

    return filtrados.slice(0, 7)
  }, [busca, catalogo])

  const pokeIdFinal = useMemo(() => {
    if (selecionado) return selecionado.id
    const num = Number(busca.trim())
    if (num >= 1 && num <= 251) return num
    const exato = catalogo.find((p) => p.name === busca.trim().toLowerCase())
    return exato ? exato.id : ''
  }, [selecionado, busca, catalogo])

  async function handleAction(formData) {
    if (!pokeIdFinal) return
    setEnviando(true)
    try {
      await adicionarPokemon(formData)
      setBusca('')
      setSelecionado(null)
      setApelido('')
      setNivel(5)
      setAberto(false)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form
      action={handleAction}
      className="rounded-2xl border border-white/80 bg-white/85 p-6 shadow-md shadow-slate-900/5 backdrop-blur-md"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Capturar / Adicionar à Equipa
          </span>
          <h2 className="text-base font-bold text-slate-900">
            Escolha um Pokémon da 1ª ou 2ª geração
          </h2>
        </div>

        {selecionado && (
          <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
            <img src={selecionado.sprite} alt={selecionado.name} className="h-6 w-6 object-contain" />
            <span className="capitalize">{selecionado.name}</span>
            <span className="text-emerald-600">#{String(selecionado.id).padStart(3, '0')}</span>
          </div>
        )}
      </div>

      <input type="hidden" name="poke_id" value={pokeIdFinal} />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        {/* Campo de busca com autocompletar */}
        <div className="relative sm:col-span-5">
          <input
            type="text"
            value={busca}
            onFocus={() => setAberto(true)}
            onChange={(e) => {
              setBusca(e.target.value)
              setSelecionado(null)
              setAberto(true)
            }}
            placeholder="Nome ou nº (ex.: cyndaquil, 25)..."
            autoComplete="off"
            required
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-emerald-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
          />

          {aberto && sugestoes.length > 0 && !selecionado && (
            <ul className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-72 overflow-y-auto rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl">
              {sugestoes.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelecionado(p)
                      setBusca(`${p.name} (#${String(p.id).padStart(3, '0')})`)
                      setAberto(false)
                    }}
                    className="flex w-full items-center justify-between gap-2.5 px-3.5 py-2 text-left transition-colors hover:bg-emerald-50"
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={p.sprite}
                        alt={p.name}
                        className="h-9 w-9 rounded-lg bg-slate-50 object-contain"
                      />
                      <div>
                        <span className="text-sm font-bold capitalize text-slate-900">
                          {p.name}
                        </span>
                        <span className="ml-1.5 rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">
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

        {/* Apelido */}
        <div className="sm:col-span-4">
          <input
            type="text"
            name="apelido"
            value={apelido}
            onChange={(e) => setApelido(e.target.value)}
            placeholder="Apelido (opcional)"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-emerald-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
          />
        </div>

        {/* Nível */}
        <div className="sm:col-span-1">
          <input
            type="number"
            name="nivel"
            min={1}
            max={100}
            value={nivel}
            onChange={(e) => setNivel(e.target.value)}
            title="Nível (1 a 100)"
            className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2.5 text-center text-sm font-semibold text-slate-900 transition-all focus:border-emerald-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
          />
        </div>

        {/* Botão Adicionar */}
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={!pokeIdFinal || enviando}
            className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-emerald-600/20 transition-all hover:from-emerald-700 hover:to-teal-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {enviando ? 'A guardar...' : '+ Adicionar'}
          </button>
        </div>
      </div>
    </form>
  )
}