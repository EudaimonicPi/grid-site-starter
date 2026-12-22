import './globals.css'
import { Amatic_SC } from 'next/font/google'
import { Open_Sans } from 'next/font/google'
import { Shantell_Sans } from 'next/font/google'

const amatic = Amatic_SC({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-amatic',
})

const shantell = Shantell_Sans({
  subsets: ['latin'],
  variable: '--font-shantell',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
})

export const metadata = {
  title: 'Your Grid Site',
  description: 'Your Personalized FG Website.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${amatic.variable} ${shantell.variable} ${openSans.variable}`}>{children}</body>
    </html>
  )
}
