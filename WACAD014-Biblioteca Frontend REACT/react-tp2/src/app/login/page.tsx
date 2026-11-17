'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { LoginFormData } from '../types/forms'

export default function Login() {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>()

  const onSubmit = (data: LoginFormData) => {
    console.log(data)
    router.push('/')
  }

  return (
    <main>
      <div className='container-fluid d-flex min-vh-100'>
        <div className='row min-vw-100 g-0'>
          <div className='col-12 col-md-4 bg-body-tertiary d-flex flex-column justify-content-center align-items-center p-5'>
            <h2 className='fw-bold mb-2 text-center'>Bem vindo à WA Loja!</h2>
            <p className='text-body-secondary text-center mb-0'>
              Que bom ter você de volta.
            </p>
          </div>

          <div className='col-12 col-md-8 d-flex justify-content-center align-items-center p-4'>
            <div
              className='card border-0 shadow-sm rounded-4 w-100'
              style={{ maxWidth: 420 }}
            >
              <div className='card-body p-4 p-md-5'>
                <h4 className='card-title fw-bold mb-4'>Entrar</h4>

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <div className='mb-3'>
                    <label htmlFor='email' className='form-label'>
                      Email
                    </label>
                    <input
                      type='email'
                      className='form-control form-control-lg'
                      id='email'
                      aria-describedby='email'
                      {...register('email', { required: 'O email é obrigatório' })}
                    />
                    {errors.email && (
                      <span className='text-danger small'>{errors.email.message}</span>
                    )}
                  </div>

                  <div className='mb-3'>
                    <label htmlFor='password' className='form-label'>
                      Senha
                    </label>
                    <input
                      type='password'
                      className='form-control form-control-lg'
                      id='password'
                      {...register('password', {
                        required: 'A senha é obrigatória',
                        minLength: {
                          value: 6,
                          message: 'A senha deve ter no mínimo 6 caracteres',
                        },
                      })}
                    />
                    {errors.password && (
                      <span className='text-danger small'>{errors.password.message}</span>
                    )}
                  </div>

                  <div className='d-grid col-12'>
                    <button
                      type='submit'
                      className='btn btn-primary btn-lg rounded-3'
                    >
                      Entrar
                    </button>
                  </div>

                  <div className='text-center mt-3'>
                    <Link href='/register' className='btn btn-link'>
                      não tenho cadastro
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
