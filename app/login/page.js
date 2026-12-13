'use client'

import { useActionState, useState } from 'react'
import { autenticarUsuario } from './actions'

export default function LoginPage() {
  const [modoCadastro, setModoCadastro] = useState(false)
  const [state, formAction, isPending] = useActionState(autenticarUsuario, { erro: '' })

  return (
    <section className="max-w-md mx-auto mt-8 bg-white border border-slate-200 rounded-2xl p-8 shadow-md space-y-6">
      <div className="space-y-1 text-center">
        <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-700 bg-red-100 rounded-full">
          Área do Treinador
        </span>
        <h1 className="text-2xl font-bold text-slate-900">
          {modoCadastro ? 'Criar conta' : 'Entrar na Pokédex'}
        </h1>
        <p className="text-sm text-slate-500">
          {modoCadastro
            ? 'Registe-se para guardar e gerir a sua equipa Pokémon'
            : 'Aceda à sua conta para gerir os seus Pokémon favoritos'}
        </p>
      </div>

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="modo" value={modoCadastro ? 'cadastro' : 'login'} />

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
          <input
            type="email"
            name="email"
            required
            placeholder="treinador@exemplo.com"
            className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Palavra-passe</label>
          <input
            type="password"
            name="password"
            required
            minLength={6}
            placeholder="Mínimo 6 caracteres"
            className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
        </div>

        {state?.erro && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {state.erro}
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-red-600 text-white py-2.5 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 cursor-pointer"
        >
          {isPending ? 'A processar...' : modoCadastro ? 'Criar conta' : 'Entrar'}
        </button>
      </form>

      <div className="pt-2 border-t border-slate-100 text-center">
        <button
          type="button"
          onClick={() => setModoCadastro(!modoCadastro)}
          className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors cursor-pointer"
        >
          {modoCadastro ? 'Já tem conta? Iniciar sessão' : 'Ainda não tem conta? Criar conta'}
        </button>
      </div>
    </section>
  )
}