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
        {/* Camada decorativa viva no plano de fundo */}
        <div
          aria-hidden="true"
          className="bg-pokedex-grid pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          {/* Auras coloridas pulsantes */}
          <div className="bg-orb-live absolute -left-24 top-12 h-96 w-96 rounded-full bg-red-500/20 blur-3xl" />
          <div className="bg-orb-live absolute -right-24 top-24 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl" />
          <div className="bg-orb-live absolute bottom-10 left-1/4 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl" />
          <div className="bg-orb-live absolute -bottom-16 right-1/3 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />

          {/* Pokébola principal no canto inferior direito */}
          <div className="bg-pokeball-watermark absolute -bottom-24 -right-24 h-80 w-80 rounded-full border-[20px] border-red-600/10 sm:h-[26rem] sm:w-[26rem] sm:border-[24px]">
            <div className="absolute inset-x-0 top-1/2 h-[20px] -translate-y-1/2 bg-red-600/10 sm:h-[24px]" />
            <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-[16px] border-red-600/10 bg-white/70 sm:h-28 sm:w-28 sm:border-[20px]" />
          </div>

          {/* Segunda Pokébola menor no canto superior esquerdo */}
          <div className="bg-pokeball-watermark-slow absolute -left-20 top-28 h-56 w-56 rounded-full border-[14px] border-sky-600/10 sm:h-72 sm:w-72 sm:border-[16px]">
            <div className="absolute inset-x-0 top-1/2 h-[14px] -translate-y-1/2 bg-sky-600/10 sm:h-[16px]" />
            <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-[12px] border-sky-600/10 bg-white/70 sm:h-20 sm:w-20 sm:border-[14px]" />
          </div>
        </div>

        <Navbar user={user} />

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>

        <footer className="border-t border-slate-200/80 bg-white/75 backdrop-blur-md py-5 text-center text-xs font-medium text-slate-600">
          Pokédex PWEB • Next.js + PokéAPI + Supabase
        </footer>
      </body>
    </html>
  )
}