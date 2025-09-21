import React from 'react'
import { Animated, StyleSheet, View } from 'react-native'

import Slider from '@/src/components/app/filters/slider'
import { ThemedText } from '@/src/components/app/theme/text'
import type { FilterLabel, Params } from '@/src/types/search'

import Actions from './view-actions'

interface Props {
  labels: FilterLabel[]
  params: Params
  slideAnim: Animated.Value
  setLabels: (labels: FilterLabel[]) => void
  setParams: (params: Params) => void
  toggle: () => void
}

function Screen({
  labels,
  params,
  slideAnim,
  setLabels,
  setParams,
  toggle,
}: Props) {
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

      <View style={styles.container}>
        <ThemedText type="subtitle">Filters</ThemedText>
        <Slider
          field="hp"
          label="HP"
          labels={labels}
          name="pokemon"
          step={1}
          setLabels={setLabels}
        />

        <Slider
          field="attack"
          label="Attack"
          labels={labels}
          name="pokemon"
          step={1}
          setLabels={setLabels}
        />

        <Slider
          field="defense"
          label="Defense"
          labels={labels}
          name="pokemon"
          step={1}
          setLabels={setLabels}
        />

        <Actions
          onApply={handleApply}
          onClear={handleClear}
        />
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  menu: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 2,
  },
})

export default Screen
