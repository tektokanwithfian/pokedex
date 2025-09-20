import { Image } from 'expo-image'
import { StyleSheet, Text, View } from 'react-native'

import PartialReactLogo from '@/assets/images/partial-react-logo.png'
import ParallaxScrollView from '@/src/components/app/view/parallax-scroll'
import { HelloWave } from '@/src/components/hello-wave'

function Screen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={PartialReactLogo}
          style={styles.reactLogo}
        />
      }>
      <View style={styles.titleContainer}>
        <Text>Welcome!</Text>
        <HelloWave />
      </View>
      <View>
        <Text>
          Hello world.
        </Text>
      </View>
    </ParallaxScrollView>
  )
}

export default Screen

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
})