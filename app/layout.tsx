import '../src/styles/globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Next + shadcn Boilerplate',
  description: 'Starter template for Next.js + shadcn/ui + Tailwind',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="min-h-screen bg-slate-50">
          {children}
        </main>
      </body>
    </html>
  )
}
