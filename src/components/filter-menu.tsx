import Slider from '@react-native-community/slider'
import React, { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

import { Colors } from '../constants/theme'
import { ThemedText } from './app/theme/text'

type FilterMenuProps = {
  onApply: (filters: { hp: number; attack: number; defense: number }) => void
  onClear: () => void
}

export function FilterMenu({ onApply, onClear }: FilterMenuProps) {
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
      <ThemedText type="subtitle">Filters</ThemedText>
      <View style={styles.sliderContainer}>
        <Text style={styles.label}>HP</Text>
        <Slider
          style={styles.slider}
          minimumValue={1}
          maximumValue={100}
          step={1}
          value={hp}
          onValueChange={setHp}
        />
        <Text>{hp}</Text>
      </View>
      <View style={styles.sliderContainer}>
        <Text style={styles.label}>Attack</Text>
        <Slider
          style={styles.slider}
          minimumValue={1}
          maximumValue={100}
          step={1}
          value={attack}
          onValueChange={setAttack}
        />
        <Text>{attack}</Text>
      </View>
      <View style={styles.sliderContainer}>
        <Text style={styles.label}>Defense</Text>
        <Slider
          style={styles.slider}
          minimumValue={1}
          maximumValue={100}
          step={1}
          value={defense}
          onValueChange={setDefense}
        />
        <Text>{defense}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleClear}>
          <ThemedText>Clear</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.applyButton]} onPress={handleApply}>
          <ThemedText style={styles.applyButtonText}>Apply</ThemedText>
        </TouchableOpacity>
      </View>
    </View>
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
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 8,
  },
  label: {
    width: 60,
  },
  slider: {
    flex: 1,
  },
  buttonContainer: {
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
  applyButtonText: {
    color: 'white',
  },
})
