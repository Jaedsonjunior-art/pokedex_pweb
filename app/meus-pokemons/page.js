import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import {
  adicionarPokemon,
  atualizarPokemon,
  removerPokemon,
  terminarSessao,
} from './actions'

export default async function MeusPokemonsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: pokemons } = await supabase
    .from('meus_pokemons')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
        <div>
          <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Equipa do Treinador
          </span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
            Meus Pokémon
          </h1>
          <p className="text-sm text-slate-500">Sessão ativa: {user.email}</p>
        </div>

        <form action={terminarSessao}>
          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Sair
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
          Capturar / Adicionar à Equipa
        </h2>
        <form
          action={adicionarPokemon}
          className="grid grid-cols-1 gap-3 sm:grid-cols-4"
        >
          <input
            type="number"
            name="poke_id"
            min="1"
            max="1025"
            required
            placeholder="Nº Pokédex (ex.: 25)"
            className="rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
          />
          <input
            type="text"
            name="apelido"
            placeholder="Apelido (opcional)"
            className="rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
          />
          <input
            type="number"
            name="nivel"
            min="1"
            max="100"
            defaultValue="1"
            className="rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30"
          />
          <button
            type="submit"
            className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-all hover:bg-emerald-700 active:scale-[0.99]"
          >
            Adicionar
          </button>
        </form>
      </div>

      {(!pokemons || pokemons.length === 0) ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-700">
            A sua equipa ainda está vazia
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Use o formulário acima para adicionar o seu primeiro Pokémon pelo número da Pokédex.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {pokemons.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                {item.sprite && (
                  <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-slate-50">
                    <img src={item.sprite} alt={item.nome} className="h-16 w-16 object-contain" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate text-lg font-extrabold capitalize text-slate-900">
                      {item.apelido || item.nome}
                    </h2>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                      Nível {item.nivel}
                    </span>
                  </div>
                  <p className="text-xs font-medium capitalize text-slate-500">
                    {item.nome} • #{String(item.poke_id).padStart(3, '0')}
                  </p>
                </div>
              </div>

              <form
                action={atualizarPokemon}
                className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3"
              >
                <input type="hidden" name="id" value={item.id} />
                <input
                  type="text"
                  name="apelido"
                  defaultValue={item.apelido || ''}
                  placeholder="Novo apelido"
                  className="min-w-32 flex-1 rounded-lg border border-slate-300 bg-slate-50/60 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
                <input
                  type="number"
                  name="nivel"
                  min="1"
                  max="100"
                  defaultValue={item.nivel}
                  className="w-20 rounded-lg border border-slate-300 bg-slate-50/60 px-2.5 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Guardar
                </button>
              </form>

              <form action={removerPokemon} className="flex justify-end">
                <input type="hidden" name="id" value={item.id} />
                <button
                  type="submit"
                  className="rounded-lg px-2 py-1 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 hover:text-red-700"
                >
                  Remover da equipa
                </button>
              </form>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}