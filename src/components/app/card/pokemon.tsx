import { Image } from 'expo-image'
import { StyleSheet, Text, View } from 'react-native'

import { ThemedText } from '@/src/components/app/theme/text'
import { useImage } from '@/src/hooks/use-image'
import type { Pokemon } from '@/src/types/pokemon'

export function PokemonCard({ pokemon }: { pokemon: Pokemon }) {
  const { data: signedUrl, isLoading, error } = useImage({ key: pokemon.imageUrl })

  if (isLoading) {
    return <ThemedText>Loading image...</ThemedText>
  }

  if (error) {
    return <ThemedText>Error loading image</ThemedText>
  }

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: signedUrl }}
        style={styles.image}
        cachePolicy="memory-disk"
      />
      <ThemedText type="subtitle">{pokemon.name}</ThemedText>
      <View style={styles.attributes}>
        <Text>HP: {pokemon.hp}</Text>
        <Text>ATK: {pokemon.attack}</Text>
        <Text>DEF: {pokemon.defense}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    padding: 24,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    zIndex: 10,
  },
  image: {
    width: 150,
    height: 150,
  },
  attributes: {
    flexDirection: 'row',
    gap: 16,
  },
})
