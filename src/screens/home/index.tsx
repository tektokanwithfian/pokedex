import { Image } from 'expo-image'
import { StyleSheet } from 'react-native'

import ReactLogo from '@/src/assets/images/partial-react-logo.png'
import ParallaxScrollView from '@/src/components/app/view/parallax-scroll'

import Description from './components/description'
import Title from './components/title'

function Screen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={ReactLogo}
          style={styles.logo}
        />
      }>
      <Title />
      <Description />
    </ParallaxScrollView>
  )
}

export default Screen

const styles = StyleSheet.create({
  logo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
})