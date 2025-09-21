import { POKEMON } from '@/src/constants/pokemon'
import type { Paging, Params, Query } from '@/src/types/search'

export async function get<T>(params: Params): Promise<{
  result?: {
    items: Array<T>
    paging?: Paging
    query?: Query
  }
  error?: Error
}> {
  const { paging, query } = params
  const { page = 1, limit = 10 } = paging
  const start = (page - 1) * limit
  const end = start + limit
  const paginatedItems = POKEMON.slice(start, end)

  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        result: {
          items: paginatedItems as unknown as Array<T>,
          paging: {
            ...paging,
            count: POKEMON.length,
            total: Math.ceil(POKEMON.length / paging.limit!),
          },
          query,
        },
      })
    }, 500)
  })
}

export async function getSignedUrl(key: string): Promise<{ result?: string; error?: Error }> {
  return new Promise(resolve => {
    setTimeout(() => {
      // Pretend we got a signed URL, but just return the original key/URL
      resolve({ result: key })
    }, 200)
  })
}
