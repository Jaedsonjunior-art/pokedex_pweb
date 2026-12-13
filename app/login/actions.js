'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function autenticarUsuario(prevState, formData) {
  const email = String(formData.get('email') || '').trim()
  const password = String(formData.get('password') || '')
  const modo = String(formData.get('modo') || 'login')

  const supabase = await createClient()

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