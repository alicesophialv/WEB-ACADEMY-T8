import 'bootstrap/dist/css/bootstrap.min.css'

import type { Metadata } from 'next'
import BootstrapClient from './components/BootstrapClient'
import Navbar from './components/Navbar/Navbar'
import { AuthProvider } from './context/Auth/AuthProvider'
import { FavoritesProvider } from './context/Favorites/FavoritesProvider'
import { ReactQueryProvider } from './context/ReactQuery/ReactQueryProvider'

export const metadata: Metadata = {
  title: 'WA Loja'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='pt-br'>
      <body>
        <ReactQueryProvider>
          <AuthProvider>
            <FavoritesProvider>
              <Navbar />
              {children}
              <BootstrapClient />
            </FavoritesProvider>
          </AuthProvider>
        </ReactQueryProvider>
      </body>
    </html>
  )
}
