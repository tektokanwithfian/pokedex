import { ListFilter } from 'lucide-react-native'
import React from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'

import type { FilterLabel, Params } from '@/src/types/search'

import Search from './view-search'
import Sort from './view-sort'

const orders = [
  { value: 'createdAt:desc', label: 'Newest first' },
  { value: 'createdAt:asc', label: 'Oldest first' },
  { value: 'name:asc', label: 'Name (A-Z)' },
  { value: 'name:desc', label: 'Name (Z-A)' },
  { value: 'attack:desc', label: 'Attack (High to Low)' },
  { value: 'attack:asc', label: 'Attack (Low to High)' },
  { value: 'defense:desc', label: 'Defense (High to Low)' },
  { value: 'defense:asc', label: 'Defense (Low to High)' },
  { value: 'hp:desc', label: 'HP (High to Low)' },
  { value: 'hp:asc', label: 'HP (Low to High)' },
]

interface Props {
  labels: FilterLabel[]
  params: Params
  setLabels: (labels: FilterLabel[]) => void
  setParams: (params: Params) => void
  toggle: () => void
}

function Screen({
  labels,
  params,
  setParams,
  setLabels,
  toggle,
}: Props) {
  // if (isLoading) {
  //   return <ThemedText>Loading...</ThemedText>
  // }

  // if (error) {
  //   return <ThemedText>Error: {error.message}</ThemedText>
  // }

  return (
    <View style={styles.search}>
      <Search
        params={params}
        setParams={setParams}
      />
      <Sort
        labels={labels}
        orders={orders}
        params={params}
        setLabels={setLabels}
        setParams={setParams}
      />
      <TouchableOpacity
        style={styles.iconButton}
        onPress={toggle}
      >
        <ListFilter size={20} color="#333333" />
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  iconButton: {
    padding: 8,
  },
})

export default Screen