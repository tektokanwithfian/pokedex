import { FlashList } from '@shopify/flash-list'
import { debounce } from 'lodash'
import React, { useMemo } from 'react'
import { ActivityIndicator, RefreshControl, StyleSheet, View } from 'react-native'

import { PokemonCard } from '@/src/components/app/card/pokemon'
import { Colors } from '@/src/constants/theme'
import { useFetchPaginate } from '@/src/hooks/use-fetch-paginate'
import type { Pokemon } from '@/src/types/pokemon'
import type { Params } from '@/src/types/search'

interface Props {
  params: Params
}

function Screen({ params }: Props) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
  } = useFetchPaginate<Pokemon>(params)

  const pokemons = useMemo(
    () => data?.pages.flatMap((page) => page.items) || [],
    [data],
  )

  const handleEndReached = useMemo(
    () =>
      debounce(() => {
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage()
        }
      }, 300),
    [hasNextPage, isFetchingNextPage, fetchNextPage],
  )

  console.log('pokemons :>> ', pokemons)

  return (
    <View style={styles.grid}>
      <FlashList
        data={pokemons}
        drawDistance={500}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl
            tintColor={Colors.light.tint}
            refreshing={isRefetching}
            onRefresh={refetch}
          />
        }
        renderItem={({ item }) => (
          <PokemonCard pokemon={item} />
        )}
        onEndReachedThreshold={0.4}
        onEndReached={handleEndReached}
        ListFooterComponent={
          isFetchingNextPage ? (
            <ActivityIndicator
              color={Colors.light.tint}
              size="small"
              style={{ marginBottom: 5 }}
            />
          ) : null
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'column',
    gap: 16,
  },
})

export default Screen
