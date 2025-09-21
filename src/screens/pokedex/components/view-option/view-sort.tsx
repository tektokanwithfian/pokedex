import { ArrowDownUp } from 'lucide-react-native'
import React, { useState } from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'

import { ThemedText } from '@/src/components/app/theme/text'
import type { FilterLabel, Order, Params } from '@/src/types/search'

interface Props {
  labels: FilterLabel[]
  orders: Order[]
  params: Params
  setLabels: (labels: FilterLabel[]) => void
  setParams: (params: Params) => void
}

function Screen({
  labels,
  orders,
  params,
  setLabels,
  setParams,
}: Props) {
  const [isDropped, setIsDropped] = useState(false)

  const handleSort = (value: string) => {
    const newBadge = {
      default: false,
      category: 'order',
      field: 'order',
      label: `${orders.find((o) => o.value === value)?.label}`,
      value,
    }
    const newBadges = labels.filter((b) => b.category !== 'order')

    setLabels([newBadge, ...newBadges])
    setParams({
      ...params,
      query: { ...params.query, order: value },
    })
  }

  return (
    <>
      <TouchableOpacity
        style={styles.iconButton}
        onPress={() => setIsDropped(!isDropped)}
      >
        <ArrowDownUp size={20} color="#333333" />
      </TouchableOpacity>
      {isDropped && (
        <View style={styles.dropdown}>
          {
            orders.map((o) => (
              <TouchableOpacity
                key={o.value}
                style={styles.dropdownItem}
                onPress={() => handleSort(o.value)}
              >
                <ThemedText>{o.label}</ThemedText>
              </TouchableOpacity>
            ))
          }
        </View>
      )}
    </>
  )
}

const styles = StyleSheet.create({
  iconButton: {
    padding: 8,
  },
  dropdown: {
    position: 'absolute',
    top: 50,
    right: 0,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 1,
  },
  dropdownItem: {
    padding: 8,
  },
})

export default Screen