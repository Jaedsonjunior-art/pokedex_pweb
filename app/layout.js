import './globals.css'
import { Navbar } from './componentes'
import { createClient } from '@/lib/supabase/server'

export const metadata = {
  title: 'Pokédex PWEB',
  description: 'Projeto de Programação Web com Next.js e Supabase',
}

export default async function RootLayout({ children }) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <html lang="pt">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar user={user} />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>
        <footer className="border-t border-slate-200/80 bg-white/70 py-5 text-center text-xs text-slate-500">
          Pokédex PWEB • Next.js + PokéAPI + Supabase
        </footer>
      </body>
    </html>
  )
}