import Link from 'next/link'
import { notFound } from 'next/navigation'

export const revalidate = 3600

const STAT_LABELS = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Velocidade',
}

function extrairIdDaUrl(url = '') {
  const partes = url.split('/').filter(Boolean)
  return partes[partes.length - 1]
}

function extrairCadeiaEvolutiva(chainNode, lista = []) {
  if (!chainNode) return lista

  const id = extrairIdDaUrl(chainNode.species?.url)
  const detalhesEvolucao = chainNode.evolution_details?.[0]

  let metodo = ''
  if (detalhesEvolucao) {
    if (detalhesEvolucao.min_level) metodo = `Nv. ${detalhesEvolucao.min_level}`
    else if (detalhesEvolucao.item?.name) metodo = `Item: ${detalhesEvolucao.item.name.replaceAll('-', ' ')}`
    else if (detalhesEvolucao.trigger?.name === 'trade') metodo = 'Troca'
    else if (detalhesEvolucao.min_happiness) metodo = 'Felicidade'
  }

  lista.push({
    id,
    name: chainNode.species?.name,
    metodo,
    sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
  })

  for (const next of chainNode.evolves_to || []) {
    extrairCadeiaEvolutiva(next, lista)
  }

  return lista
}

export default async function PokemonDetalhePage({ params }) {
  const { id } = await params
  const numId = Number(id)

  if (!Number.isInteger(numId) || numId < 1 || numId > 251) {
    notFound()
  }

  const pokeRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${numId}`, {
    next: { revalidate: 3600 },
  })
  if (!pokeRes.ok) notFound()
  const pokemon = await pokeRes.json()

  const speciesRes = await fetch(pokemon.species.url, { next: { revalidate: 3600 } })
  const speciesData = speciesRes.ok ? await speciesRes.json() : null

  let evolucoes = []
  if (speciesData?.evolution_chain?.url) {
    const evoRes = await fetch(speciesData.evolution_chain.url, { next: { revalidate: 3600 } })
    if (evoRes.ok) {
      const evoData = await evoRes.json()
      evolucoes = extrairCadeiaEvolutiva(evoData.chain).filter((e) => Number(e.id) <= 251)
    }
  }

  const golpesPorNivel = []
  const golpesPorTM = new Set()

  for (const m of pokemon.moves || []) {
    const moveName = m.move.name.replaceAll('-', ' ')

    const levelDetails = (m.version_group_details || []).filter(
      (d) => d.move_learn_method?.name === 'level-up'
    )
    if (levelDetails.length > 0) {
      const menorNivel = Math.min(...levelDetails.map((d) => d.level_learned_at))
      golpesPorNivel.push({
        nome: moveName,
        nivel: menorNivel,
      })
    }

    const temTM = (m.version_group_details || []).some(
      (d) => d.move_learn_method?.name === 'machine'
    )
    if (temTM) {
      golpesPorTM.add(moveName)
    }
  }

  golpesPorNivel.sort((a, b) => a.nivel - b.nivel || a.nome.localeCompare(b.nome))
  const listaTM = Array.from(golpesPorTM).sort((a, b) => a.localeCompare(b))

  const spritePrincipal =
    pokemon.sprites?.other?.['official-artwork']?.front_default ||
    pokemon.sprites?.front_default

  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <Link
          href="/pokemons"
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
        >
          ← Voltar à Pokédex
        </Link>
        <span className="rounded-full bg-slate-200/80 px-3 py-1 text-xs font-bold text-slate-700">
          #{String(pokemon.id).padStart(3, '0')} • {pokemon.id <= 151 ? '1ª Geração' : '2ª Geração'}
        </span>
      </div>

      {/* Cabeçalho e Status */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <img
            src={spritePrincipal}
            alt={pokemon.name}
            className="h-48 w-48 object-contain"
          />
          <h1 className="mt-2 text-3xl font-extrabold capitalize text-slate-900">
            {pokemon.name}
          </h1>

          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {pokemon.types.map((t) => (
              <span
                key={t.type.name}
                className="rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                {t.type.name}
              </span>
            ))}
          </div>

          <div className="mt-5 grid w-full grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-center text-sm">
            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">Altura</p>
              <p className="font-bold text-slate-800">{(pokemon.height / 10).toFixed(1)} m</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">Peso</p>
              <p className="font-bold text-slate-800">{(pokemon.weight / 10).toFixed(1)} kg</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-extrabold text-slate-900">Status Base</h2>
          <div className="mt-4 space-y-3.5">
            {pokemon.stats.map((s) => {
              const valor = s.base_stat
              const largura = Math.min(100, Math.round((valor / 255) * 100))
              return (
                <div key={s.stat.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-600">
                      {STAT_LABELS[s.stat.name] || s.stat.name}
                    </span>
                    <span className="text-slate-900">{valor}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-red-600"
                      style={{ width: `${largura}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Evoluções */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-extrabold text-slate-900">Linha Evolutiva</h2>
        {evolucoes.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Sem evoluções registadas.</p>
        ) : (
          <div className="mt-4 flex flex-wrap items-center gap-4">
            {evolucoes.map((evo, idx) => (
              <div key={evo.id} className="flex items-center gap-3">
                {idx > 0 && (
                  <div className="text-center text-xs font-bold text-red-600">
                    <div>→</div>
                    {evo.metodo && <div className="text-[11px] text-slate-500">{evo.metodo}</div>}
                  </div>
                )}
                <Link
                  href={`/pokemons/${evo.id}`}
                  className={`flex flex-col items-center rounded-xl border p-3 transition-all ${
                    Number(evo.id) === pokemon.id
                      ? 'border-red-500 bg-red-50/40'
                      : 'border-slate-200 hover:border-red-300'
                  }`}
                >
                  <img src={evo.sprite} alt={evo.name} className="h-16 w-16 object-contain" />
                  <span className="text-xs font-bold capitalize text-slate-800">{evo.name}</span>
                  <span className="text-[11px] text-slate-400">#{String(evo.id).padStart(3, '0')}</span>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Golpes por Nível e por TM */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-extrabold text-slate-900">
            Golpes por Nível ({golpesPorNivel.length})
          </h2>
          <div className="mt-4 max-h-96 overflow-y-auto divide-y divide-slate-100 pr-1">
            {golpesPorNivel.map((g, i) => (
              <div key={`${g.nome}-${g.nivel}-${i}`} className="flex items-center justify-between py-2 text-sm">
                <span className="font-medium capitalize text-slate-800">{g.nome}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                  Nv. {g.nivel}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-extrabold text-slate-900">
            Golpes por TM / Máquina ({listaTM.length})
          </h2>
          <div className="mt-4 flex max-h-96 flex-wrap gap-2 overflow-y-auto pr-1">
            {listaTM.length === 0 ? (
              <p className="text-sm text-slate-500">Nenhum golpe por TM listado.</p>
            ) : (
              listaTM.map((move) => (
                <span
                  key={move}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold capitalize text-slate-700"
                >
                  {move}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  )
}