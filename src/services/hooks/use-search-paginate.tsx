import { useInfiniteQuery } from '@tanstack/react-query'

import { search } from '@/src/services/interface/api'
import type { Paging, Query } from '@/src/types/search'

export function useSearchPaginate<T>({
  name,
  query,
  paging,
}: {
  name: string
  query: Query
  paging: Paging
}) {
  const key = `paginate-${name}-${query?.filter}`
  return useInfiniteQuery({
    queryKey: [key],
    queryFn: async ({
      pageParam,
    }): Promise<{
      items: Array<T>
      paging?: Paging
      query?: Query
      next: number | null
    }> => {
      const params = {
        name,
        paging: { ...paging, page: pageParam },
        query,
      } as { name: string; paging: Paging; query: Query }

      const { result, error } = await search<T>(params)
      if (!result) {
        throw new Error('Error while fetching')
      }
      if (error) {
        throw error
      }

      const next = pageParam + 1

      return {
        items: result.items,
        paging: result.paging,
        query: result.query,
        next: pageParam < result.paging!.total! ? next : null,
      }
    },
    // staleTime: 1 * 60 * 1000,
    initialPageParam: 1,
    getNextPageParam: (p) => p.next,
    // enabled: !!name,
  })
}
