export interface ProductPhoto {
  titulo: string
  src: string
}

export interface Product {
  id: string
  fotos: ProductPhoto[]
  nome: string
  preco: string
  descricao: string
  vendido: string
  usuario_id: string
}
