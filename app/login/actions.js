'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function autenticarUsuario(_prevState, formData) {
  const email = String(formData.get('email') || '').trim()
  const password = String(formData.get('password') || '')
  const modo = String(formData.get('modo') || 'login')

  if (!email || !password) {
    return { erro: 'Preencha o e-mail e a palavra-passe.' }
  }

  try {
    const supabase = await createClient()

    if (modo === 'cadastro') {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) {
        return { erro: `Não foi possível criar a conta: ${error.message}` }
      }
      return {
        erro: 'Conta criada. Verifique o seu e-mail (se a confirmação estiver ativa) ou faça login.',
      }
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      return { erro: `Falha ao iniciar sessão: ${error.message}` }
    }
  } catch (err) {
    const detalhe = err?.cause?.code || err?.code || err?.message || 'Erro de ligação'
    return {
      erro: `Falha ao contactar o servidor de autenticação (${detalhe}). Verifique a URL do Supabase e a ligação à rede.`,
    }
  }

  redirect('/meus-pokemons')
}