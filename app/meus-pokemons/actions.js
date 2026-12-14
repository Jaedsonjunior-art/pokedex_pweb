'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function adicionarPokemon(formData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const pokeId = Number(formData.get('poke_id'))
  const apelido = String(formData.get('apelido') || '').trim()
  const nivel = Math.min(100, Math.max(1, Number(formData.get('nivel')) || 1))

  if (!pokeId || pokeId < 1 || pokeId > 251) {
    return
  }

  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeId}`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) return
  const data = await res.json()

  await supabase.from('meus_pokemons').insert({
    user_id: user.id,
    poke_id: data.id,
    nome: data.name,
    apelido: apelido || null,
    nivel,
    sprite:
      data.sprites?.front_default ||
      `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data.id}.png`,
  })

  revalidatePath('/meus-pokemons')
}

export async function atualizarPokemon(id, formData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user || !id) return

  const apelido = String(formData.get('apelido') || '').trim()
  const nivel = Math.min(100, Math.max(1, Number(formData.get('nivel')) || 1))

  await supabase
    .from('meus_pokemons')
    .update({
      apelido: apelido || null,
      nivel,
    })
    .eq('id', id)
    .eq('user_id', user.id)

  revalidatePath('/meus-pokemons')
}

export async function removerPokemon(id) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user || !id) return

  await supabase
    .from('meus_pokemons')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  revalidatePath('/meus-pokemons')
}

export async function sairConta() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/login')
}