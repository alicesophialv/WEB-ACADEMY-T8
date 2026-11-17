'use client'

import { useMutation } from '@tanstack/react-query'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { addFavorite } from '../../services/favorites'
import { Product } from '../../types/product'

interface ProductCardProps {
  product: Product
  addToCart: (product: Product) => void
}

export function ProductCard({ product, addToCart }: ProductCardProps) {
  const router = useRouter()
  const foto = product.fotos[0]

  const { mutate: favoriteProduct, isPending } = useMutation({
    mutationFn: addFavorite,
    onSuccess: () => {
      toast.success('Produto favoritado.')
    },
    onError: () => {
      toast.error('Não foi possível favoritar o produto.')
    },
  })

  const viewProductDetails = (productName: string) => {
    router.push(`/product/${productName}`)
  }

  return (
    <div className='col'>
      <div className='card h-100 border-0 shadow-sm rounded-4 overflow-hidden'>
        <Image
          src={foto ? foto.src : '/placeholder.png'}
          className='card-img-top object-fit-cover'
          alt={foto ? foto.titulo : 'imagem placeholder'}
          width={300}
          height={350}
          role='button'
          onClick={() => viewProductDetails(product.id)}
        />
        <div className='card-body d-flex flex-column p-3'>
          <h6 className='card-title fw-semibold mb-1'>{product.nome}</h6>
          <p className='fs-5 fw-bold mb-3 text-primary'>R$ {product.preco}</p>
          <button
            className='btn btn-primary d-block w-100 mt-auto rounded-3'
            type='button'
            onClick={() => addToCart(product)}
          >
            Adicionar no carrinho
          </button>
          <button
            className='btn btn-link link-dark text-decoration-none btn-sm mt-1'
            type='button'
            disabled={isPending}
            onClick={() => favoriteProduct(product)}
          >
            {isPending ? 'Favoritando...' : 'Favoritar'}
          </button>
        </div>
      </div>
    </div>
  )
}
