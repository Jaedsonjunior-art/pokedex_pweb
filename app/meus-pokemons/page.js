import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { atualizarPokemon, removerPokemon, sairConta } from './actions'
import { FormCapturar } from './FormCapturar'

export default async function MeusPokemonsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: pokemons } = await supabase
    .from('meus_pokemons')
    .select('*')
    .order('created_at', { ascending: false })

  const lista = pokemons || []

  return (
    <section className="space-y-6">
      {/* Cabeçalho do Treinador */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/85 p-6 shadow-md shadow-slate-900/5 backdrop-blur-md">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Equipa do Treinador
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
              {lista.length} {lista.length === 1 ? 'capturado' : 'capturados'}
            </span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Meus Pokémon</h1>
          <p className="text-sm text-slate-500">
            Sessão ativa: <span className="font-medium text-slate-700">{user.email}</span>
          </p>
        </div>

        <form action={sairConta}>
          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
          >
            Sair
          </button>
        </form>
      </div>

      {/* Formulário de captura com autocompletar */}
      <FormCapturar />

      {/* Lista de Pokémon capturados */}
      {lista.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-10 text-center backdrop-blur-md">
          <p className="text-base font-bold text-slate-800">A sua equipa ainda está vazia</p>
          <p className="mt-1 text-sm text-slate-500">
            Pesquise um Pokémon acima pelo nome ou número para adicionar o seu primeiro parceiro.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((p) => {
            const atualizarComId = atualizarPokemon.bind(null, p.id)
            const removerComId = removerPokemon.bind(null, p.id)

            return (
              <div
                key={p.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/90 bg-white/90 p-5 shadow-md shadow-slate-900/5 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-red-300 hover:shadow-lg"
              >
                {/* Topo do card */}
                <div className="flex items-start justify-between gap-3">
                  <Link
                    href={`/pokemons/${p.poke_id}`}
                    className="flex items-center gap-3.5"
                    title="Ver ficha completa na Pokédex"
                  >
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-50 to-red-50/60 ring-1 ring-slate-200/80 transition-transform group-hover:scale-105">
                      <img
                        src={
                          p.sprite ||
                          `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.poke_id}.png`
                        }
                        alt={p.nome}
                        className="h-18 w-18 object-contain"
                      />
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                          #{String(p.poke_id).padStart(3, '0')}
                        </span>
                        <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-bold text-red-700">
                          Nível {p.nivel}
                        </span>
                      </div>

                      <h3 className="mt-1 text-lg font-extrabold capitalize text-slate-900 transition-colors group-hover:text-red-600">
                        {p.apelido || p.nome}
                      </h3>

                      <p className="text-xs font-medium capitalize text-slate-500">
                        {p.nome} • Ver ficha →
                      </p>
                    </div>
                  </Link>
                </div>

                {/* Editar apelido e nível */}
                <form
                  action={atualizarComId}
                  className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4"
                >
                  <input
                    type="text"
                    name="apelido"
                    defaultValue={p.apelido || ''}
                    placeholder="Novo apelido"
                    className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-1.5 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
                  />
                  <input
                    type="number"
                    name="nivel"
                    min={1}
                    max={100}
                    defaultValue={p.nivel}
                    title="Nível"
                    className="w-16 rounded-xl border border-slate-200 bg-slate-50/80 px-2 py-1.5 text-center text-xs font-bold text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-blue-700"
                  >
                    Guardar
                  </button>
                </form>

                {/* Remover da equipa */}
                <form action={removerComId} className="mt-2.5">
                  <button
                    type="submit"
                    className="w-full rounded-xl border border-red-200/80 bg-red-50/70 py-1.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-600 hover:text-white"
                  >
                    Remover da equipa
                  </button>
                </form>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}