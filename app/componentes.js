import Link from 'next/link'

export function Navbar({ user }) {
  return (
    <header className="bg-red-600 text-white shadow">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="text-xl font-bold tracking-wide">
          Pokédex PWEB
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href="/" className="hover:underline">
            Início
          </Link>
          <Link href="/pokemons" className="hover:underline">
            Explorar
          </Link>
          <Link href="/buscar" className="hover:underline">
            Buscar
          </Link>
          <Link href="/meus-pokemons" className="hover:underline">
            Meus Pokémon
          </Link>
          <Link
            href={user ? '/meus-pokemons' : '/login'}
            className="bg-white text-red-600 px-3 py-1 rounded font-semibold hover:bg-gray-100"
          >
            {user ? user.email : 'Entrar'}
          </Link>
        </nav>
      </div>
    </header>
  )
}