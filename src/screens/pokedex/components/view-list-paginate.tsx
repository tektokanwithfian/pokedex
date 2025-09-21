import { FlashList } from '@shopify/flash-list'
import { debounce } from 'lodash'
import React, { useMemo } from 'react'
import { ActivityIndicator, RefreshControl, StyleSheet, View } from 'react-native'

import Card from '@/src/components/app/card/pokemon'
import { Colors } from '@/src/constants/theme'
import { useSearchPaginate } from '@/src/services/hooks/use-search-paginate'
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
    isLoading,
  } = useSearchPaginate<Pokemon>(params)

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

  if (isLoading) {
    return (
      <View style={styles.grid}>
        {Array.from({ length: 6 }).map((_, index) => (
          <View key={index} style={styles.skeletonCard} />
        ))}
      </View>
    )
  }

  return (
    <View style={styles.grid}>
      <FlashList
        style={{ flex: 1, zIndex: 5 }}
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
          <Card item={item} />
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
  skeletonCard: {
    height: 220,
    borderRadius: 12,
    backgroundColor: '#e0e0e0',
  },
})

export default Screen
