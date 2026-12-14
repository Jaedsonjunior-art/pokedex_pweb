import Link from 'next/link'

export function Navbar({ user }) {
  return (
    <header className="sticky top-0 z-40 border-b border-red-800/40 bg-gradient-to-r from-red-700 via-red-600 to-rose-600 text-white shadow-lg shadow-red-950/15">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-lg font-extrabold tracking-tight transition-opacity hover:opacity-95 sm:text-xl"
        >
          {/* Lente azul + 3 LEDs clássicos da Pokédex */}
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-sky-400 shadow-md shadow-sky-900/30">
              <span className="h-1.5 w-1.5 -translate-x-0.5 -translate-y-0.5 rounded-full bg-white/90" />
            </span>
            <span className="h-2.5 w-2.5 rounded-full border border-white/70 bg-rose-300" />
            <span className="h-2.5 w-2.5 rounded-full border border-white/70 bg-amber-300" />
            <span className="h-2.5 w-2.5 rounded-full border border-white/70 bg-emerald-300" />
          </span>

          <span>Pokédex PWEB</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-1.5 text-sm font-medium sm:gap-2">
          <Link
            href="/"
            className="rounded-lg px-3 py-1.5 text-white/95 transition-colors hover:bg-white/15 hover:text-white"
          >
            Início
          </Link>
          <Link
            href="/pokemons"
            className="rounded-lg px-3 py-1.5 text-white/95 transition-colors hover:bg-white/15 hover:text-white"
          >
            Explorar
          </Link>
          <Link
            href="/buscar"
            className="rounded-lg px-3 py-1.5 text-white/95 transition-colors hover:bg-white/15 hover:text-white"
          >
            Buscar
          </Link>
          <Link
            href="/meus-pokemons"
            className="rounded-lg px-3 py-1.5 text-white/95 transition-colors hover:bg-white/15 hover:text-white"
          >
            Meus Pokémon
          </Link>
          <Link
            href={user ? '/meus-pokemons' : '/login'}
            className="ml-1 max-w-44 truncate rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-red-600 shadow-sm transition-all hover:bg-red-50 active:scale-[0.98] sm:text-sm"
            title={user ? user.email : 'Entrar'}
          >
            {user ? user.email : 'Entrar'}
          </Link>
        </nav>
      </div>
    </header>
  )
}