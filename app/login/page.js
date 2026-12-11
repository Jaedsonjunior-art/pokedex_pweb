'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [modoCadastro, setModoCadastro] = useState(false)
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setCarregando(true)
    setErro('')
    setMensagem('')

    const supabase = createClient()

    if (modoCadastro) {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) {
        setErro(error.message)
      } else {
        setMensagem('Conta criada com sucesso. A redirecionar...')
        router.refresh()
        router.push('/meus-pokemons')
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setErro(error.message)
      } else {
        router.refresh()
        router.push('/meus-pokemons')
      }
    }

    setCarregando(false)
  }

  return (
    <section className="max-w-md mx-auto bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
      <h1 className="text-2xl font-bold">
        {modoCadastro ? 'Criar conta' : 'Entrar'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-slate-700">E-mail</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Palavra-passe</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full border border-slate-300 rounded-lg px-3 py-2"
          />
        </div>

        {erro && <p className="text-sm text-red-600">{erro}</p>}
        {mensagem && <p className="text-sm text-emerald-700">{mensagem}</p>}

        <button
          type="submit"
          disabled={carregando}
          className="w-full bg-red-600 text-white py-2 rounded-lg font-medium hover:bg-red-700 disabled:opacity-50"
        >
          {carregando ? 'A processar...' : modoCadastro ? 'Registar' : 'Entrar'}
        </button>
      </form>

      <button
        type="button"
        onClick={() => {
          setModoCadastro(!modoCadastro)
          setErro('')
          setMensagem('')
        }}
        className="text-sm text-slate-600 hover:underline"
      >
        {modoCadastro ? 'Já tem conta? Entrar' : 'Ainda não tem conta? Criar conta'}
      </button>
    </section>
  )
}