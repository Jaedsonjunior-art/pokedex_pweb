import { NextResponse } from 'next/server'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const limit = Number(searchParams.get('limit') || 24)
  const safeLimit = Number.isFinite(limit) ? Math.min(Math.max(limit, 1), 100) : 24

  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${safeLimit}`)
  if (!res.ok) {
    return NextResponse.json({ error: 'Falha ao obter dados da PokéAPI.' }, { status: 502 })
  }

  const data = await res.json()
  const pokemons = data.results.map((item) => {
    const id = item.url.split('/').filter(Boolean).pop()
    return {
      id: Number(id),
      nome: item.name,
      sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    }
  })

  return NextResponse.json({ total: pokemons.length, pokemons })
}