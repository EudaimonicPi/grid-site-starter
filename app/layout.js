import './globals.css'

export const metadata = {
  title: 'Your Grid Site',
  description: 'A personalized site built from a reusable grid template.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
