'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

export function ListaInfinita({ pokemons, batchSize = 24 }) {
  const [visiveisCount, setVisiveisCount] = useState(batchSize)
  const sentinelaRef = useRef(null)

  useEffect(() => {
    setVisiveisCount(batchSize)
  }, [pokemons, batchSize])

  useEffect(() => {
    const alvo = sentinelaRef.current
    if (!alvo) return
    if (visiveisCount >= pokemons.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entrada = entries[0]
        if (entrada?.isIntersecting) {
          setVisiveisCount((prev) => Math.min(pokemons.length, prev + batchSize))
        }
      },
      { rootMargin: '180px' }
    )

    observer.observe(alvo)
    return () => observer.disconnect()
  }, [visiveisCount, pokemons.length, batchSize])

  const visiveis = pokemons.slice(0, visiveisCount)
  const temMais = visiveisCount < pokemons.length

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
        <span>
          Exibindo <strong className="text-slate-900">{visiveis.length}</strong> de{' '}
          <strong className="text-slate-900">{pokemons.length}</strong> Pokémon
        </span>
        {temMais && <span className="text-red-600">Role para carregar mais</span>}
      </div>

      {/* Área da lista com rolagem contínua */}
      <div className="max-h-[72vh] overflow-y-auto rounded-2xl border border-white/80 bg-white/55 p-3 shadow-inner backdrop-blur-sm sm:p-4">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {visiveis.map((p) => (
            <Link
              key={p.id}
              href={`/pokemons/${p.id}`}
              className="group relative flex flex-col items-center rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-red-300 hover:shadow-md"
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

        <div ref={sentinelaRef} className="mt-6 flex items-center justify-center py-4">
          {temMais ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 shadow-sm">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-red-200 border-t-red-600" />
              Carregando mais Pokémon...
            </div>
          ) : (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-700">
              Todos os {pokemons.length} Pokémon desta seleção foram carregados
            </span>
          )}
        </div>
      </div>
    </div>
  )
}