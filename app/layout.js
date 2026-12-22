import './globals.css'
import { Amatic_SC } from 'next/font/google'

const amatic = Amatic_SC({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-amatic',
})

export const metadata = {
  title: 'Your Grid Site',
  description: 'Your Personalized FG Website.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={amatic.variable}>{children}</body>
    </html>
  )
}
