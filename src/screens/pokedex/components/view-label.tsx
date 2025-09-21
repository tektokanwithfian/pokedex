import { X } from 'lucide-react-native'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

import type { FilterLabel, Params } from '@/src/types/search'

interface Props {
  labels: FilterLabel[]
  params: Params
  setLabels: (labels: FilterLabel[]) => void
  setParams: (params: Params) => void
}

function Component({ labels, params, setLabels, setParams }: Props) {
  if (labels.length === 0) {
    return null
  }

  const handleRemove = (badge: FilterLabel) => {
    const newLabels = labels.filter((f) => badge.value !== f.value)
    setLabels(newLabels)

    const newParams = {
      ...params,
      query: {
        ...params.query,
        filter: newLabels
          .filter((b) => b.category === 'filter')
          .map((f) => f.value)
          .join(' && '),
      },
    }
    setParams(newParams)
  }

  return (
    <View style={styles.container}>
      {labels.map((badge, index) => (
        <View key={index} style={styles.badge}>
          <Text style={styles.badgeText}>{badge.label}</Text>
          {badge.category === 'filter' && !badge.default && (
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => handleRemove(badge)}
            >
              <X color="#FFFFFF" size={12} />
            </TouchableOpacity>
          )}
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#4A4A4A',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  closeButton: {
    marginLeft: 8,
    padding: 2,
  },
})

export default Component
