'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function HomePage() {
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setCarregando(false)
    }, 950)

    return () => clearTimeout(timer)
  }, [])

  if (carregando) {
    return (
      <div className="flex min-h-[68vh] flex-col items-center justify-center rounded-3xl border border-white/80 bg-white/80 px-6 py-16 text-center shadow-lg backdrop-blur-md">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-red-200 border-t-red-600" />
          <div className="flex h-16 w-16 flex-col overflow-hidden rounded-full border-2 border-slate-800 bg-white shadow-inner">
            <div className="h-1/2 w-full bg-red-600" />
            <div className="h-1/2 w-full bg-white" />
            <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-800 bg-white" />
          </div>
        </div>

        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.22em] text-red-600">
          Inicializando Sistema
        </p>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900">
          Pokédex PWEB
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Sincronizando dados da 1ª e 2ª geração...
        </p>

        <div className="mt-5 h-2 w-56 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-full animate-pulse rounded-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-400" />
        </div>
      </div>
    )
  }

  return (
    <section className="flex min-h-[68vh] flex-col justify-center space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-white/85 bg-white/88 p-8 shadow-xl shadow-slate-900/5 backdrop-blur-md sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
          <span className="h-2 w-2 rounded-full bg-red-600" />
          Kanto & Johto • 251 Pokémon
        </div>

        <h1 className="mt-4 max-w-2xl text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Bem-vindo à <span className="text-red-600">Pokédex PWEB</span>
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
          Explore os Pokémon da 1ª e 2ª geração com rolagem contínua, consulte status, evoluções e
          golpes, pesquise em tempo real e monte a sua equipa personalizada.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/pokemons"
            className="rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-red-600/25 transition-all hover:from-red-700 hover:to-rose-700 active:scale-[0.99]"
          >
            Explorar Pokédex →
          </Link>

          <Link
            href="/buscar"
            className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 shadow-sm transition-colors hover:bg-slate-50"
          >
            Buscar por nome ou nº
          </Link>

          <Link
            href="/meus-pokemons"
            className="rounded-xl border border-emerald-200 bg-emerald-50/80 px-5 py-3 text-sm font-bold text-emerald-800 transition-colors hover:bg-emerald-100"
          >
            Meus Pokémon
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/80 bg-white/85 p-5 shadow-sm backdrop-blur-md">
          <p className="text-xs font-bold uppercase tracking-wider text-red-600">01 • Explorar</p>
          <h2 className="mt-1 text-base font-extrabold text-slate-900">Lista com Rolagem Infinita</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Navegue de #001 a #251 filtrando por geração com carregamento automático ao rolar.
          </p>
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/85 p-5 shadow-sm backdrop-blur-md">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-600">02 • Ficha Técnica</p>
          <h2 className="mt-1 text-base font-extrabold text-slate-900">Status, Evoluções e Golpes</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Abra qualquer Pokémon para ver estatísticas base, linha evolutiva e movimentos.
          </p>
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/85 p-5 shadow-sm backdrop-blur-md">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">03 • Equipa</p>
          <h2 className="mt-1 text-base font-extrabold text-slate-900">Gestão na Nuvem</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Capture Pokémon, defina apelidos e níveis e sincronize tudo na sua conta.
          </p>
        </div>
      </div>
    </section>
  )
}