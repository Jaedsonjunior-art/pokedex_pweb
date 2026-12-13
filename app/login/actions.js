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
    return { erro: 'Variáveis de ambiente do Supabase ausentes no servidor.' }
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

  try {
    if (modo === 'cadastro') {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) {
        return { erro: `${error.message}${error.cause ? ` (${String(error.cause)})` : ''}` }
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        return { erro: `${error.message}${error.cause ? ` (${String(error.cause)})` : ''}` }
      }
    }
  } catch (err) {
    return { erro: `Falha de rede: ${err?.message || err} ${err?.cause ? `(${err.cause})` : ''}` }
  }

  revalidatePath('/', 'layout')
  redirect('/meus-pokemons')
}