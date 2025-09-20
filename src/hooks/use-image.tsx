import { useQuery } from '@tanstack/react-query'

import { getSignedUrl } from '../interface/api'

export function useImage({
  key,
}: {
  key: string
}) {
  return useQuery({
    queryKey: [key],
    queryFn: async () => {
      const { result, error } = await getSignedUrl(key)

      if (error) {
        throw new Error('Error while fetching signed URL')
      }

      return result
    },
    staleTime: 1 * 60 * 1000,
  })
}
