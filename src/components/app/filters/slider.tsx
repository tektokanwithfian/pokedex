import MultiSlider from '@ptomasroos/react-native-multi-slider'
import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'

import { Colors } from '@/src/constants/theme'
import { useAggregate } from '@/src/services/hooks/use-aggregate'
import type { FilterLabel } from '@/src/types/search'

interface Props {
  field: string
  label: string
  labels: FilterLabel[]
  name: string
  step: number
  setLabels: (labels: FilterLabel[]) => void
}

function Screen({ field, labels, label, name, step, setLabels }: Props) {
  const [sliderValues, setSliderValues] = useState<number[]>([0, 100])

  const { data, isLoading } = useAggregate({
    name,
    query: {
      facet: {
        by: field,
      },
    },
  })

  useEffect(() => {
    if (!isLoading && data?.facet && data.facet.length > 0) {
      const { min, max } = data.facet[0].stats
      if (min !== undefined && max !== undefined) {
        setSliderValues([min, max])
      }
    }
  }, [data, isLoading])

  const handleValuesChange = (values: number[]) => {
    const [min, max] = values
    const newLabel = {
      default: false,
      category: 'filter',
      field,
      label: `${label}: ${min} to ${max}`,
      value: `${field}:[${min}..${max}]`,
    }
    const newLabels = labels.filter(
      (b) => b.category !== 'filter' || b.field !== field,
    )

    setLabels([...newLabels, newLabel])
  }

  if (isLoading || !data || !data.facet || data.facet.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.skeleton} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <MultiSlider
        values={sliderValues}
        sliderLength={210}
        onValuesChange={setSliderValues}
        onValuesChangeFinish={handleValuesChange}
        min={data.facet[0].stats.min}
        max={data.facet[0].stats.max}
        step={step}
        allowOverlap={false}
        snapped
        minMarkerOverlapDistance={40}
        trackStyle={styles.track}
        selectedStyle={{ backgroundColor: Colors.light.tint }}
      />
      <Text style={styles.valueText}>{`0 - ${sliderValues[1]}`}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 8,
  },
  label: {
    width: 60,
    fontSize: 14,
  },
  skeleton: {
    flex: 1,
    height: 20,
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
  },
  track: {
    height: 2,
    backgroundColor: Colors.light.tint,
    borderRadius: 10,
  },
  valueText: {
    width: 80,
    textAlign: 'center',
  },
})

export default Screen
