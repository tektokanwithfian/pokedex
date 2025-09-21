import { CircleDot } from 'lucide-react-native'
import React, { useEffect, useState } from 'react'
import { Animated, StyleSheet, View } from 'react-native'

import { Colors } from '@/src/constants/theme'
import type { FilterLabel, Params } from '@/src/types/search'

import Label from './components/view-label'
import List from './components/view-list'
import Option from './components/view-option/view'
import Slider from './components/view-slider/view'
import Title from './components/view-title'

function Screen() {
  const [loaded, setLoaded] = useState(false)
  const [labels, setLabels] = useState<FilterLabel[]>([])
  const [params, setParams] = useState<Params>({} as Params)
  const [open, setOpen] = useState(false)

  const slideAnim = useState(new Animated.Value(300))[0]

  useEffect(() => {
    setLabels([])
    setParams({
      name: 'pokemon',
      paging: { limit: 12, page: 1 },
      query: {
        order: 'createdAt:desc',
      },
    })
    setLoaded(true)
  }, [])

  const toggle = () => {
    if (open) {
      Animated
        .timing(slideAnim, {
          toValue: 300,
          duration: 300,
          useNativeDriver: true,
        })
        .start(() => setOpen(false))
    } else {
      setOpen(true)
      Animated
        .timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        })
        .start()
    }
  }

  if (!loaded) {
    return null
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.header, { backgroundColor: Colors.light.tint }]}>
        <CircleDot
          size={310}
          color="#333333"
          style={styles.headerImage}
        />
      </View>
      <View style={{ padding: 16, flex: 1, backgroundColor: 'white' }}>
        <Title />
        <Option
          labels={labels}
          params={params}
          setLabels={setLabels}
          setParams={setParams}
          toggle={toggle}
        />
        <Label
          labels={labels}
          params={params}
          setLabels={setLabels}
          setParams={setParams}
        />
        <List params={params} />
      </View>
      {open && (
        <Slider
          labels={labels}
          params={params}
          slideAnim={slideAnim}
          setLabels={setLabels}
          setParams={setParams}
          toggle={toggle}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 240,
    paddingHorizontal: 24,
    paddingBottom: 24,
    overflow: 'hidden',
  },
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
})

export default Screen
