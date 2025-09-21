import { useQuery } from '@tanstack/react-query'

import { signedurl } from '../interface/api'

export function useImage({
  key,
}: {
  key: string
}) {
  return useQuery({
    queryKey: [key],
    queryFn: async () => {
      const { result, error } = await signedurl({ key })

      if (error) {
        throw new Error('Error while fetching signed URL')
      }

      return result
    },
    staleTime: 1 * 60 * 1000,
  })
}
