import React from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'

import Card from '@/src/components/app/card/pokemon'
import { useSearch } from '@/src/services/hooks/use-search'
import type { Pokemon } from '@/src/types/pokemon'
import type { Params } from '@/src/types/search'

interface Props {
  params: Params
}

function Screen({ params }: Props) {
  const { data, isLoading } = useSearch<Pokemon>(params)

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
    <ScrollView>
      <View style={styles.grid}>
        {data?.items.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </View>
    </ScrollView>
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
