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
      <body className="relative flex min-h-screen flex-col overflow-x-hidden text-slate-900">
        {/* Camada decorativa do plano de fundo */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />
          <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />

          {/* Pokébola estilizada discreta no canto inferior direito */}
          <div className="bg-pokeball-watermark absolute -bottom-24 -right-24 h-80 w-80 rounded-full border-[18px] border-slate-900/[0.04] sm:h-96 sm:w-96 sm:border-[22px]">
            <div className="absolute inset-x-0 top-1/2 h-[18px] -translate-y-1/2 bg-slate-900/[0.04] sm:h-[22px]" />
            <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-[16px] border-slate-900/[0.04] bg-slate-50/80 sm:h-28 sm:w-28 sm:border-[20px]" />
          </div>
        </div>

        <Navbar user={user} />

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>

        <footer className="border-t border-slate-200/80 bg-white/75 backdrop-blur-sm py-5 text-center text-xs text-slate-500">
          Pokédex PWEB • Next.js + PokéAPI + Supabase
        </footer>
      </body>
    </html>
  )
}