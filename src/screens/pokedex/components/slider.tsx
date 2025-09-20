import React, { useState } from 'react'
import { Animated, StyleSheet } from 'react-native'

import { FilterMenu } from '@/src/components/filter-menu'
import type { FilterLabel, Params } from '@/src/types/search'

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
  setLabels,
  setParams,
  toggle,
}: Props) {
  const slideAnim = useState(new Animated.Value(300))[0]

  const handleApply = () => {
    setLabels(labels)
    setParams({
      ...params,
      query: {
        ...params.query,
        filter: labels
          .filter((b) => b.category === 'filter')
          .map((f) => f.value)
          .join(' && '),
      },
    })
    toggle()
  }

  const handleClear = () => {
    setLabels(
      labels.filter(
        (b) =>
          b.category !== 'filter' ||
        (b.category === 'filter' && b.default === true),
      ),
    )
    /* eslint-disable */
    const { filter: f, ...query } = params.query
    /* eslint-enable */
    setParams({ ...params, query })
    toggle()
  }

  return (
    <Animated.View
      style={[
        styles.menu, {
          transform: [{ translateY: slideAnim }],
        },
      ]}>
      <FilterMenu
        onApply={handleApply}
        onClear={handleClear}
      />
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  menu: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 2,
  },
})

export default Screen