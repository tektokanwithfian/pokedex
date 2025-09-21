import { useQuery } from '@tanstack/react-query'

import { search } from '@/src/services/interface/api'
import type { Paging, Query } from '@/src/types/search'

export function useSearch<T>({
  name,
  query,
  paging,
}: {
  name: string
  query: Query
  paging: Paging
}) {
  const key = `fetch-${name}-${query.group}-${query.facet?.by}-${query.filter}`
  return useQuery({
    queryKey: [key],
    queryFn: async (): Promise<{
      items: Array<T>
      paging: Paging
      query: Query
    }> => {
      const params = { name, paging, query }

      const { result, error } = await search<T>(params)

      if (!result && error) {
        throw new Error(`Error while fetching: ${error.message}`)
      }

      return {
        items: result!.items,
        paging: result!.paging!,
        query: result!.query!,
      }
    },
    staleTime: 1 * 60 * 1000,
  })
}
