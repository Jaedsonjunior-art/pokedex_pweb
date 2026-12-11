'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function adicionarPokemon(formData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const pokeId = Number(formData.get('poke_id'))
  const apelido = String(formData.get('apelido') || '').trim()
  const nivel = Number(formData.get('nivel') || 1)

  if (!pokeId) return

  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeId}`)
  if (!res.ok) return
  const apiData = await res.json()

  await supabase.from('meus_pokemons').insert({
    user_id: user.id,
    poke_id: apiData.id,
    nome: apiData.name,
    apelido: apelido || null,
    nivel: Number.isFinite(nivel) && nivel > 0 ? nivel : 1,
    sprite: apiData.sprites.front_default,
  })

  revalidatePath('/meus-pokemons')
}

export async function atualizarPokemon(formData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const id = Number(formData.get('id'))
  const apelido = String(formData.get('apelido') || '').trim()
  const nivel = Number(formData.get('nivel') || 1)

  if (!id) return

  await supabase
    .from('meus_pokemons')
    .update({
      apelido: apelido || null,
      nivel: Number.isFinite(nivel) && nivel > 0 ? nivel : 1,
    })
    .eq('id', id)
    .eq('user_id', user.id)

  revalidatePath('/meus-pokemons')
}

export async function removerPokemon(formData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const id = Number(formData.get('id'))
  if (!id) return

  await supabase
    .from('meus_pokemons')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  revalidatePath('/meus-pokemons')
}

export async function terminarSessao() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}