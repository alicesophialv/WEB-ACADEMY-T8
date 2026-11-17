import 'bootstrap/dist/css/bootstrap.min.css'
import type { Metadata } from 'next'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Navbar } from './components/Navbar/Navbar'
import { BootstrapClient } from './components/clients/BootstrapClient'
import { ReactQueryClientProvider } from './components/clients/ReactQueryClient'

export const metadata: Metadata = {
  title: 'WA Loja',
  description: 'Loja virtual feita no Web Academy',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='pt-br'>
      <body>
        <ReactQueryClientProvider>
          <Navbar />
          {children}
          <BootstrapClient />
          <ToastContainer />
        </ReactQueryClientProvider>
      </body>
    </html>
  )
}
