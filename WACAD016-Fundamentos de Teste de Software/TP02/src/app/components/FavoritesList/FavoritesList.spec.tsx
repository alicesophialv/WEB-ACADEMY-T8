import { calculatePriceWithDiscount } from '@/app/helpers'
import { mockProducts } from '@/app/mocks/products'
import { FavoritesContext, FavoritesProvider } from '@/app/State/FavoritesProvider'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { useState } from 'react'
import FavoritesList from './FavoritesList'

// Renderiza a FavoritesList com um contexto real (useState), já iniciado
// com os favoritos informados. Assim é possível testar a remoção de itens.
const renderWithFavorites = (initialFavorites: Product[]) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    const [favorites, setFavorites] = useState<Product[]>(initialFavorites)

    return (
      <FavoritesContext.Provider value={{ favorites, setFavorites }}>
        {children}
      </FavoritesContext.Provider>
    )
  }

  return render(<FavoritesList />, { wrapper: Wrapper })
}

const totalOf = (products: Product[]) =>
  products.reduce(
    (acc, p) => acc + calculatePriceWithDiscount(Number(p.preco), p.desconto),
    0,
  )

describe('FavoritesList', () => {
  describe('quando a lista de favoritos está vazia', () => {
    it('deve exibir o título da lista', () => {
      renderWithFavorites([])

      expect(screen.getByText('Lista de favoritos:')).toBeInTheDocument()
    })

    it('deve exibir a mensagem de lista vazia', () => {
      renderWithFavorites([])

      expect(
        screen.getByText('Sua lista de favoritos está vazia.'),
      ).toBeInTheDocument()
    })

    it('não deve renderizar a tabela nem botões de remover', () => {
      renderWithFavorites([])

      expect(screen.queryByRole('table')).not.toBeInTheDocument()
      expect(
        screen.queryByRole('button', { name: /Remover/i }),
      ).not.toBeInTheDocument()
    })

    it('deve exibir quantidade 0 e valor total 0 no rodapé', () => {
      renderWithFavorites([])

      expect(screen.getByText('Quantidade de produtos: 0')).toBeInTheDocument()
      expect(screen.getByText('Valor total: R$ 0')).toBeInTheDocument()
    })

    it('deve iniciar vazia quando usada com o FavoritesProvider padrão', () => {
      render(
        <FavoritesProvider>
          <FavoritesList />
        </FavoritesProvider>,
      )

      expect(
        screen.getByText('Sua lista de favoritos está vazia.'),
      ).toBeInTheDocument()
    })
  })

  describe('quando há produtos favoritados', () => {
    const favorites = mockProducts.slice(0, 3)

    it('não deve exibir a mensagem de lista vazia', () => {
      renderWithFavorites(favorites)

      expect(
        screen.queryByText('Sua lista de favoritos está vazia.'),
      ).not.toBeInTheDocument()
    })

    it('deve renderizar a tabela com os cabeçalhos corretos', () => {
      renderWithFavorites(favorites)

      const headers = screen.getAllByRole('columnheader')

      expect(screen.getByRole('table')).toBeInTheDocument()
      expect(headers.map((h) => h.textContent)).toEqual([
        'Produto',
        'Preço',
        'Desconto',
        'Opções',
      ])
    })

    it('deve renderizar uma linha para cada produto favoritado', () => {
      renderWithFavorites(favorites)

      // getAllByRole('row') inclui a linha do cabeçalho
      expect(screen.getAllByRole('row')).toHaveLength(favorites.length + 1)
      expect(screen.getAllByRole('button', { name: 'Remover' })).toHaveLength(
        favorites.length,
      )
    })

    it.each(mockProducts.slice(0, 3).map((p) => [p.nome, p]))(
      'deve exibir as informações do produto %s na sua linha',
      (_nome, product) => {
        renderWithFavorites(favorites)

        const row = screen.getByText(product.nome).closest('tr') as HTMLElement
        const priceWithDiscount = calculatePriceWithDiscount(
          Number(product.preco),
          product.desconto,
        ).toFixed(2)

        expect(within(row).getByText(product.descricao)).toBeInTheDocument()
        expect(within(row).getByAltText(product.fotos[0].titulo)).toBeInTheDocument()
        expect(within(row).getByText(`R$ ${priceWithDiscount}`)).toBeInTheDocument()
        expect(within(row).getByText(`${product.desconto}%`)).toBeInTheDocument()
        expect(
          within(row).getByRole('button', { name: 'Remover' }),
        ).toBeInTheDocument()
      },
    )

    it('deve exibir o preço já com desconto e com duas casas decimais', () => {
      renderWithFavorites([mockProducts[0]]) // R$ 2300 com 15% de desconto

      expect(screen.getByText('R$ 1955.00')).toBeInTheDocument()
      expect(screen.queryByText('R$ 2300')).not.toBeInTheDocument()
    })

    it('deve exibir a quantidade de produtos no rodapé', () => {
      renderWithFavorites(favorites)

      expect(
        screen.getByText(`Quantidade de produtos: ${favorites.length}`),
      ).toBeInTheDocument()
    })

    it('deve exibir o valor total somando os preços com desconto', () => {
      renderWithFavorites(favorites)

      expect(
        screen.getByText(`Valor total: R$ ${totalOf(favorites)}`),
      ).toBeInTheDocument()
    })
  })

  describe('ao remover um produto da lista', () => {
    it('deve remover apenas o produto clicado', async () => {
      const favorites = mockProducts.slice(0, 3)
      renderWithFavorites(favorites)

      const row = screen.getByText('Smartphone').closest('tr') as HTMLElement
      await userEvent.click(within(row).getByRole('button', { name: 'Remover' }))

      expect(screen.queryByText('Smartphone')).not.toBeInTheDocument()
      expect(screen.getByText('Notebook')).toBeInTheDocument()
      expect(screen.getByText('Câmera')).toBeInTheDocument()
    })

    it('deve atualizar a quantidade e o valor total no rodapé', async () => {
      const favorites = mockProducts.slice(0, 3)
      renderWithFavorites(favorites)

      const row = screen.getByText('Notebook').closest('tr') as HTMLElement
      await userEvent.click(within(row).getByRole('button', { name: 'Remover' }))

      const remaining = favorites.filter((p) => p.nome !== 'Notebook')

      expect(screen.getByText('Quantidade de produtos: 2')).toBeInTheDocument()
      expect(
        screen.getByText(`Valor total: R$ ${totalOf(remaining)}`),
      ).toBeInTheDocument()
    })

    it('deve exibir a mensagem de lista vazia ao remover o último produto', async () => {
      renderWithFavorites([mockProducts[0]])

      await userEvent.click(screen.getByRole('button', { name: 'Remover' }))

      expect(
        screen.getByText('Sua lista de favoritos está vazia.'),
      ).toBeInTheDocument()
      expect(screen.queryByRole('table')).not.toBeInTheDocument()
      expect(screen.getByText('Quantidade de produtos: 0')).toBeInTheDocument()
      expect(screen.getByText('Valor total: R$ 0')).toBeInTheDocument()
    })
  })

  describe('layout e estilos', () => {
    it('deve renderizar o card com as classes do Bootstrap', () => {
      const { container } = renderWithFavorites([])

      expect(container.firstChild).toHaveClass(
        'card',
        'mb-4',
        'border-0',
        'shadow-sm',
        'rounded-4',
      )
    })

    it('deve exibir o título em negrito', () => {
      renderWithFavorites([])

      expect(screen.getByText('Lista de favoritos:')).toHaveClass(
        'card-title',
        'fw-bold',
      )
    })

    it('deve renderizar a tabela responsiva e sem bordas', () => {
      renderWithFavorites([mockProducts[0]])

      const table = screen.getByRole('table')

      expect(table).toHaveClass('table', 'table-borderless', 'align-middle')
      expect(table.parentElement).toHaveClass('table-responsive')
    })

    it('deve exibir o botão de remover no estilo outline vermelho e pequeno', () => {
      renderWithFavorites([mockProducts[0]])

      expect(screen.getByRole('button', { name: 'Remover' })).toHaveClass(
        'btn',
        'btn-outline-danger',
        'btn-sm',
      )
    })

    it('deve exibir os textos do rodapé em cinza (text-muted)', () => {
      renderWithFavorites([])

      expect(screen.getByText('Quantidade de produtos: 0')).toHaveClass(
        'text-muted',
      )
      expect(screen.getByText('Valor total: R$ 0')).toHaveClass('text-muted')
      expect(
        screen.getByText('Quantidade de produtos: 0').parentElement,
      ).toHaveClass('card-footer')
    })
  })
})
