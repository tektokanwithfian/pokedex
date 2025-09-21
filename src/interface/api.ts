import { POKEMON } from '@/src/constants/pokemon'
import type { FacetCountSchema, Paging, Params, Query } from '@/src/types/search'

export async function aggregate<T>(
  { name, query }: {
    name: string, query: Query,
  },
): Promise<{
  result: {
    facet: FacetCountSchema<Record<string, any>>[] | null
    group: { key: string[], items: T[], found?: number }[] | null
    paging: Paging
    query: Query
    items: T[]
  } | null
  error: Error | null
}> {
  console.log('aggregate', name, query)
  // we'll use name as one of the parameters to send to our real api later

  const field = query.facet?.by as keyof typeof POKEMON[0]

  if (!field || typeof POKEMON[0][field] !== 'number') {
    return {
      result: null,
      error: new Error('A valid numeric field must be provided for aggregation.'),
    }
  }

  const values = POKEMON.map(p => p[field] as number)
  const min = Math.min(...values)
  const max = Math.max(...values)

  // backend mock response
  const mockFacetResponse = {
    counts: [],
    fieldName: field,
    stats: {
      min,
      max,
      avg: values.reduce((a, b) => a + b, 0) / values.length,
      sum: values.reduce((a, b) => a + b, 0),
      total: values.length,
    },
  }

  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        result: {
          facet: [mockFacetResponse],
          group: null,
          paging: { page: 1, limit: 0, total: 0, count: 0 },
          query,
          items: [],
        },
        error: null,
      })
    }, 200)
  })
}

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
