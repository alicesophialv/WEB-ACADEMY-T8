import axios from 'axios'

export const productsApi = axios.create({
  baseURL: 'https://ranekapi.origamid.dev/json/api',
})

export const favoriteApi = axios.create({
  baseURL: 'https://favoritos-json-server-XXxx.vercel.app',
})
