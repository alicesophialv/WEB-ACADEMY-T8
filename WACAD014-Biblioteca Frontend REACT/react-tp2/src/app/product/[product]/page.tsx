'use client'

import { useQuery } from '@tanstack/react-query'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { getProductDetails } from '../../services/products'

export default function ProductDetail() {
  const { product: productName } = useParams<{ product: string }>()

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', productName],
    queryFn: () => getProductDetails(productName),
  })

  return (
    <main>
      <div className='container p-5'>
        <Link className='btn btn-link text-decoration-none px-0 mb-3' href='/'>
          &larr; Voltar para produtos
        </Link>

        {isLoading && (
          <div className='d-flex align-items-center gap-2'>
            <div className='spinner-border spinner-border-sm text-primary' role='status'></div>
            <span>Carregando produto...</span>
          </div>
        )}

        {isError && <div className='alert alert-danger'>Erro ao carregar o produto.</div>}

        {product && (
          <div className='card border-0 shadow-sm rounded-4 overflow-hidden'>
            <div className='row g-0'>
              <div className='col-md-5'>
                <Image
                  src={product.fotos[0] ? product.fotos[0].src : '/placeholder.png'}
                  className='img-fluid w-100 h-100 object-fit-cover'
                  alt={product.fotos[0] ? product.fotos[0].titulo : 'imagem placeholder'}
                  width={500}
                  height={500}
                />
              </div>
              <div className='col-md-7'>
                <div className='card-body p-4 d-flex flex-column h-100'>
                  <h3 className='card-title fw-semibold'>{product.nome}</h3>
                  <p className='fs-4 fw-bold text-primary'>R$ {product.preco}</p>
                  <p className='card-text text-secondary'>{product.descricao}</p>
                  <p className='card-text'>
                    <small className='text-body-secondary'>Vendido por: {product.usuario_id}</small>
                  </p>
                  <span
                    className={`badge align-self-start mt-auto ${
                      product.vendido === 'true' ? 'text-bg-secondary' : 'text-bg-success'
                    }`}
                  >
                    {product.vendido === 'true' ? 'Vendido' : 'Disponível'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
