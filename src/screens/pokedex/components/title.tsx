import React from 'react'
import { StyleSheet, View } from 'react-native'

import { ThemedText } from '@/src/components/app/theme/text'
import { Fonts } from '@/src/constants/theme'

function Screen() {
  return (
    <View style={styles.title}>
      <ThemedText
        type="title"
        style={{
          fontFamily: Fonts.rounded,
        }}>
        Pokedex
      </ThemedText>
    </View>
  )
}

const styles = StyleSheet.create({
  title: {
  },
})

export default Screen