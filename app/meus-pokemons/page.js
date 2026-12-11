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
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold">Meus Pokémon</h1>
          <p className="text-sm text-slate-600">Sessão ativa: {user.email}</p>
        </div>

        <form action={terminarSessao}>
          <button
            type="submit"
            className="bg-slate-800 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-900"
          >
            Sair
          </button>
        </form>
      </div>

      <form
        action={adicionarPokemon}
        className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm grid grid-cols-1 sm:grid-cols-4 gap-3"
      >
        <input
          type="number"
          name="poke_id"
          min="1"
          max="1025"
          required
          placeholder="Nº Pokédex (ex.: 25)"
          className="border border-slate-300 rounded-lg px-3 py-2"
        />
        <input
          type="text"
          name="apelido"
          placeholder="Apelido (opcional)"
          className="border border-slate-300 rounded-lg px-3 py-2"
        />
        <input
          type="number"
          name="nivel"
          min="1"
          max="100"
          defaultValue="1"
          className="border border-slate-300 rounded-lg px-3 py-2"
        />
        <button
          type="submit"
          className="bg-emerald-600 text-white rounded-lg px-4 py-2 font-medium hover:bg-emerald-700"
        >
          Adicionar
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(pokemons || []).map((item) => (
          <div
            key={item.id}
            className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3"
          >
            <div className="flex items-center gap-4">
              {item.sprite && (
                <img src={item.sprite} alt={item.nome} className="w-16 h-16 object-contain" />
              )}
              <div>
                <h2 className="font-bold capitalize text-lg">
                  {item.apelido || item.nome}{' '}
                  <span className="text-sm font-normal text-slate-500">
                    ({item.nome} #{item.poke_id})
                  </span>
                </h2>
                <p className="text-sm text-slate-600">Nível: {item.nivel}</p>
              </div>
            </div>

            <form action={atualizarPokemon} className="flex flex-wrap gap-2">
              <input type="hidden" name="id" value={item.id} />
              <input
                type="text"
                name="apelido"
                defaultValue={item.apelido || ''}
                placeholder="Novo apelido"
                className="flex-1 min-w-32 border border-slate-300 rounded px-2 py-1 text-sm"
              />
              <input
                type="number"
                name="nivel"
                min="1"
                max="100"
                defaultValue={item.nivel}
                className="w-20 border border-slate-300 rounded px-2 py-1 text-sm"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-3 py-1 rounded text-sm font-medium hover:bg-blue-700"
              >
                Guardar
              </button>
            </form>

            <form action={removerPokemon}>
              <input type="hidden" name="id" value={item.id} />
              <button
                type="submit"
                className="text-sm text-red-600 font-medium hover:underline"
              >
                Remover da equipa
              </button>
            </form>
          </div>
        ))}
      </div>
    </section>
  )
}