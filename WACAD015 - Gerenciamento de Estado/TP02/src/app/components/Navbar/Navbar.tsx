'use client'

import { useAuthContext } from '@/app/context/Auth/useAuthContext'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const ROUTES_WITHOUT_NAVBAR = ['/login', '/register']

export default function Navbar() {
  const pathname = usePathname()
  const { email, logout } = useAuthContext()

  if (ROUTES_WITHOUT_NAVBAR.includes(pathname)) return null

  return (
    <nav className='navbar navbar-expand-md bg-body border-bottom sticky-top'>
      <div className='container-fluid'>
        <a className='navbar-brand fw-bold' href='/'>
          Loja WA
        </a>
        <button
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#navbarCollapse'
          aria-controls='navbarCollapse'
          aria-expanded='false'
          aria-label='Abrir menu'
        >
          <span className='navbar-toggler-icon'></span>
        </button>
        <div className='collapse navbar-collapse' id='navbarCollapse'>
          <ul className='navbar-nav me-auto mb-2 mb-md-0 '>
            <li className='nav-item'>
              <Link className='nav-link' href='/'>
                Início
              </Link>
            </li>
            <li className='nav-item'>
              <Link className='nav-link' href='/favorites'>
                Lista de Favoritos
              </Link>
            </li>
          </ul>

          <div className='d-flex align-items-center gap-3'>
            {email ? (
              <>
                <span className='text-body-secondary'>Olá, {email}!</span>
                <Link
                  className='btn btn-primary rounded-3'
                  href='/login'
                  onClick={logout}
                >
                  Sair
                </Link>
              </>
            ) : (
              <Link className='btn btn-primary rounded-3' href='/login'>
                Entrar
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
