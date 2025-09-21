import { useQuery } from '@tanstack/react-query'

import { aggregate } from '@/src/services/interface/api'
import type { Query } from '@/src/types/search'

export function useAggregate<T>({
  name,
  query,
}: {
  name: string
  query: Query
}) {
  const key = `aggregate-${name}-${query.facet?.by}`
  return useQuery({
    queryKey: [key],
    queryFn: async () => {
      const { result, error } = await aggregate<T>({ name, query })

      if (error) {
        throw new Error(`Error while fetching aggregates: ${error.message}`)
      }

      return result
    },
    staleTime: 60 * 60 * 1000,
    enabled: !!query.facet?.by,
  })
}
