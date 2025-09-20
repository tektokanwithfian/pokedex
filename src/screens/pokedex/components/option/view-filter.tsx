import { ListFilter } from 'lucide-react-native'
import React, { useState } from 'react'
import { Animated, StyleSheet, TouchableOpacity } from 'react-native'

function Screen() {
  const [isOpen, seOpen] = useState(false)
  const [filters, setFilters] = useState({ hp: 50, attack: 50, defense: 50 })
  const menu = useState(new Animated.Value(300))[0]

  const toggleMenu = () => {
    if (isOpen) {
      Animated.timing(menu, {
        toValue: 300,
        duration: 300,
        useNativeDriver: true,
      }).start(() => seOpen(false))
    } else {
      seOpen(true)
      Animated.timing(menu, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start()
    }
  }

  return (
    <TouchableOpacity
      style={styles.iconButton}
      onPress={toggleMenu}
    >
      <ListFilter size={20} color="#333333" />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  iconButton: {
    padding: 8,
  },
})

export default Screen