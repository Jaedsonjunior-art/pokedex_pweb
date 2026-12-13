'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function autenticarUsuario(prevState, formData) {
  const email = String(formData.get('email') || '').trim()
  const password = String(formData.get('password') || '')
  const modo = String(formData.get('modo') || 'login')

  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim()
  const supabaseKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim()

  if (!supabaseUrl || !supabaseKey) {
    return { erro: 'Variáveis de ambiente ausentes no servidor.' }
  }

  // Teste direto de ligação ao Supabase para revelar qualquer erro oculto
  try {
    const ping = await fetch(`${supabaseUrl}/auth/v1/health`, {
      headers: { apikey: supabaseKey },
      cache: 'no-store',
    })
    if (!ping.ok) {
      return { erro: `Supabase health respondeu HTTP ${ping.status}` }
    }
  } catch (e) {
    const detalhe = e?.cause ? `${e.cause.code || ''} ${e.cause.message || e.cause}` : e?.message
    return { erro: `Erro de ligação ao Supabase (${supabaseUrl}): ${detalhe}` }
  }

  const cookieStore = await cookies()
  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        } catch {}
      },
    },
  })

  if (modo === 'cadastro') {
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      return { erro: error.message }
    }
  } else {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      return { erro: error.message }
    }
  }

  revalidatePath('/', 'layout')
  redirect('/meus-pokemons')
}