'use client'

import { useActionState, useState } from 'react'
import { autenticarUsuario } from './actions'

export default function LoginPage() {
  const [modoCadastro, setModoCadastro] = useState(false)
  const [state, formAction, isPending] = useActionState(autenticarUsuario, { erro: '' })

  return (
    <section className="mx-auto mt-10 w-full max-w-md px-4 sm:px-0">
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-lg shadow-slate-900/5">
        <div className="h-1.5 w-full bg-gradient-to-r from-red-600 via-red-500 to-rose-500" />

        <div className="space-y-6 p-6 sm:p-8">
          <div className="space-y-2 text-center">
            <span className="inline-flex items-center rounded-full border border-red-200/80 bg-red-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-red-700">
              Área do Treinador
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {modoCadastro ? 'Criar conta' : 'Entrar na Pokédex'}
            </h1>
            <p className="text-sm leading-relaxed text-slate-500">
              {modoCadastro
                ? 'Registe-se para guardar e gerir a sua equipa Pokémon'
                : 'Aceda à sua conta para gerir os seus Pokémon favoritos'}
            </p>
          </div>

          <form action={formAction} className="space-y-4">
            <input type="hidden" name="modo" value={modoCadastro ? 'cadastro' : 'login'} />

            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="treinador@exemplo.com"
                className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:bg-white focus:border-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                Palavra-passe
              </label>
              <input
                id="password"
                type="password"
                name="password"
                autoComplete={modoCadastro ? 'new-password' : 'current-password'}
                required
                minLength={6}
                placeholder="Mínimo 6 caracteres"
                className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:bg-white focus:border-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
              />
            </div>

            {state?.erro && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-3 text-xs sm:text-sm leading-relaxed text-red-800 break-words"
              >
                {state.erro}
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              aria-busy={isPending}
              className="mt-1 w-full cursor-pointer rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-red-600/20 transition-all hover:bg-red-700 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? 'A processar...' : modoCadastro ? 'Criar conta' : 'Entrar'}
            </button>
          </form>

          <div className="border-t border-slate-100 pt-4 text-center">
            <button
              type="button"
              onClick={() => setModoCadastro((prev) => !prev)}
              className="cursor-pointer rounded-lg px-2 py-1 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
            >
              {modoCadastro ? 'Já tem conta? Iniciar sessão' : 'Ainda não tem conta? Criar conta'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}