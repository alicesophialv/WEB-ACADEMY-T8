'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Register() {
  const router = useRouter()

  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [confirmEmail, setConfirmEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    console.log({ name, email, confirmEmail, password })
    router.push('/')
  }

  return (
    <main>
      <div className='container-fluid d-flex min-vh-100'>
        <div className='row min-vw-100 g-0'>
          <div className='col-12 col-md-4 bg-body-tertiary d-flex flex-column justify-content-center align-items-center p-5'>
            <h2 className='fw-bold mb-2 text-center'>Bem vindo à WA Loja!</h2>
            <p className='text-body-secondary text-center mb-0'>
              Cadastre-se para comprar na WA Loja.
            </p>
          </div>

          <div className='col-12 col-md-8 d-flex justify-content-center align-items-center p-4'>
            <div
              className='card border-0 shadow-sm rounded-4 w-100'
              style={{ maxWidth: 460 }}
            >
              <div className='card-body p-4 p-md-5'>
                <h4 className='card-title fw-bold mb-4'>Criar conta</h4>

                <form onSubmit={handleSubmit}>
                  <div className='mb-3'>
                    <label htmlFor='name' className='form-label'>
                      Nome
                    </label>
                    <input
                      type='text'
                      className='form-control form-control-lg'
                      id='name'
                      aria-describedby='name'
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                    />
                  </div>

                  <div className='mb-3'>
                    <label htmlFor='email' className='form-label'>
                      Email
                    </label>
                    <input
                      type='email'
                      className='form-control form-control-lg'
                      id='email'
                      aria-describedby='email'
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                    />
                  </div>

                  <div className='mb-3'>
                    <label htmlFor='confirmEmail' className='form-label'>
                      Confirmar email
                    </label>
                    <input
                      type='email'
                      className='form-control form-control-lg'
                      id='confirmEmail'
                      aria-describedby='confirmEmail'
                      required
                      value={confirmEmail}
                      onChange={(event) => setConfirmEmail(event.target.value)}
                    />
                  </div>

                  <div className='mb-3'>
                    <label htmlFor='password' className='form-label'>
                      Senha
                    </label>
                    <input
                      type='password'
                      className='form-control form-control-lg'
                      id='password'
                      required
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                    />
                  </div>

                  <div className='d-grid col-12'>
                    <button
                      type='submit'
                      className='btn btn-primary btn-lg rounded-3'
                    >
                      Confirmar cadastro
                    </button>
                  </div>

                  <div className='text-center mt-3'>
                    <Link href='/login' className='btn btn-link'>
                      já possuo cadastro
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
