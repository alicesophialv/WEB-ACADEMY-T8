import { Product } from '../types/product'

// mesmo formato da resposta da api do ranek (ranekapi.origamid.dev)
export const mockProducts: Product[] = [
  {
    id: 'notebook-3',
    fotos: [
      {
        titulo: 'notebook-4',
        src: 'https://ranekapi.origamid.dev/wp-content/uploads/2019/03/notebook-2.jpg',
      },
      {
        titulo: 'smartwatch-3',
        src: 'https://ranekapi.origamid.dev/wp-content/uploads/2019/03/smartwatch-2.jpg',
      },
    ],
    nome: 'Notebook',
    preco: '2300',
    descricao:
      'Gostaria de enfatizar que o início da atividade geral de formação de atitudes pode nos levar a considerar.',
    vendido: 'false',
    usuario_id: 'lobo@origamid.com',
  },
  {
    id: 'smartphone-2',
    fotos: [
      {
        titulo: 'smartphone-3',
        src: 'https://ranekapi.origamid.dev/wp-content/uploads/2019/03/smartphone-2.jpg',
      },
      {
        titulo: 'tablet-3',
        src: 'https://ranekapi.origamid.dev/wp-content/uploads/2019/03/tablet-2.jpg',
      },
    ],
    nome: 'Smartphone',
    preco: '2399',
    descricao:
      'Gostaria de enfatizar que o início da atividade geral de formação de atitudes pode nos levar a considerar.',
    vendido: 'false',
    usuario_id: 'lobo@origamid.com',
  },
  {
    id: 'camera',
    fotos: [
      {
        titulo: 'camera-2',
        src: 'https://ranekapi.origamid.dev/wp-content/uploads/2019/03/camera.jpg',
      },
    ],
    nome: 'Câmera',
    preco: '2199',
    descricao:
      'Gostaria de enfatizar que o início da atividade geral de formação de atitudes pode nos levar a considerar.',
    vendido: 'false',
    usuario_id: 'lobo@origamid.com',
  },
  {
    id: 'smartwatch',
    fotos: [
      {
        titulo: 'smartwatch-2',
        src: 'https://ranekapi.origamid.dev/wp-content/uploads/2019/03/smartwatch-1.jpg',
      },
    ],
    nome: 'Smartwatch',
    preco: '1199',
    descricao:
      'Caros amigos, o comprometimento entre as equipes ainda não demonstrou convincentemente.',
    vendido: 'false',
    usuario_id: 'lobo@origamid.com',
  },
  {
    id: 'notebook-2',
    fotos: [
      {
        titulo: 'notebook-3',
        src: 'https://ranekapi.origamid.dev/wp-content/uploads/2019/03/notebook-1.jpg',
      },
    ],
    nome: 'Notebook',
    preco: '4999',
    descricao:
      'Caros amigos, o comprometimento entre as equipes ainda não demonstrou convincentemente.',
    vendido: 'false',
    usuario_id: 'lobo@origamid.com',
  },
  {
    id: 'tablet',
    fotos: [
      {
        titulo: 'tablet-2',
        src: 'https://ranekapi.origamid.dev/wp-content/uploads/2019/03/tablet-1.jpg',
      },
    ],
    nome: 'Tablet',
    preco: '1899',
    descricao:
      'Gostaria de enfatizar que o início da atividade geral de formação de atitudes pode nos levar a considerar.',
    vendido: 'false',
    usuario_id: 'lobo@origamid.com',
  },
]
