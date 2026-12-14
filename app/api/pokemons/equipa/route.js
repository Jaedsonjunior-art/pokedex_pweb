import { createClient } from '@/lib/supabase/server'

export async function GET(request) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return Response.json(
      {
        ok: true,
        autenticado: false,
        mensagem: 'API Pokédex PWEB online. Faça login para consultar a sua equipa.',
      },
      { status: 200 }
    )
  }

  const busca = request.nextUrl.searchParams.get('q')?.trim().toLowerCase() || ''

  let query = supabase
    .from('meus_pokemons')
    .select('id, poke_id, nome, apelido, nivel, sprite, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (busca) {
    query = query.or(`nome.ilike.%${busca}%,apelido.ilike.%${busca}%`)
  }

  const { data, error } = await query

  if (error) {
    return Response.json({ ok: false, erro: error.message }, { status: 500 })
  }

  return Response.json({
    ok: true,
    autenticado: true,
    treinador: user.email,
    total: data.length,
    pokemons: data,
  })
}