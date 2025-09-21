import { Tabs } from 'expo-router'
import { CircleDot, Home } from 'lucide-react-native'
import React from 'react'

import { HapticTab } from '@/src/components/haptic-tab'
import { Colors } from '@/src/constants/theme'
import { useColorScheme } from '@/src/services/hooks/use-color-scheme'

function Layout() {
  const colorScheme = useColorScheme()

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="pokedex"
        options={{
          title: 'Pokedex',
          tabBarIcon: ({ color }) => <CircleDot size={28} color={color} />,
        }}
      />
    </Tabs>
  )
}

export default Layout