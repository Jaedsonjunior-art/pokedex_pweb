import Link from 'next/link'

export function Navbar({ user }) {
  return (
    <header className="sticky top-0 z-40 border-b border-red-700/40 bg-gradient-to-r from-red-600 via-red-600 to-rose-600 text-white shadow-md shadow-red-950/10">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight transition-opacity hover:opacity-95 sm:text-xl"
        >
          <span className="inline-block h-3.5 w-3.5 rounded-full border-2 border-white bg-sky-300 shadow-inner" />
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