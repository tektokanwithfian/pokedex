import React, { useState } from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'

import { ThemedText } from '@/src/components/app/theme/text'
import { Colors } from '@/src/constants/theme'

type Props = {
  onApply: (filters: { hp: number; attack: number; defense: number }) => void
  onClear: () => void
}

function Screen({ onApply, onClear }: Props) {
  const [hp, setHp] = useState(50)
  const [attack, setAttack] = useState(50)
  const [defense, setDefense] = useState(50)

  const handleApply = () => {
    onApply({ hp, attack, defense })
  }

  const handleClear = () => {
    setHp(50)
    setAttack(50)
    setDefense(50)
    onClear()
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={handleClear}
      >
        <ThemedText>Clear</ThemedText>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button, styles.applyButton]}
        onPress={handleApply}
      >
        <ThemedText style={styles.applyText}>Apply</ThemedText>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
    marginTop: 16,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
  },
  applyButton: {
    backgroundColor: Colors.light.tint,
  },
  applyText: {
    color: 'white',
  },
})

export default Screen