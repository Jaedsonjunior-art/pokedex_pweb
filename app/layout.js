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
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar user={user} />
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  )
}