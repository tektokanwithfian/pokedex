import { StyleSheet, Text, View } from 'react-native'

import { HelloWave } from '@/src/components/hello-wave'

function Screen() {
  return (
    <View style={styles.title}>
      <Text>Welcome!</Text>
      <HelloWave />
    </View>
  )
}

export default Screen

const styles = StyleSheet.create({
  title: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
})