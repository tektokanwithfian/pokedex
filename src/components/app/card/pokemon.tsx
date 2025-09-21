import { Image } from 'expo-image'
import { StyleSheet, Text, View } from 'react-native'

import { ThemedText } from '@/src/components/app/theme/text'
import { useImage } from '@/src/services/hooks/use-image'
import type { Pokemon } from '@/src/types/pokemon'

function Card(
  { item }:
  { item: Pokemon },
) {
  console.log('card item :>> ', item)
  const { data: signedUrl, isLoading, error } = useImage({ key: item.imageUrl })

  return (
    <View style={styles.card}>
      {isLoading && (
        <ThemedText style={styles.image}>
          Loading image...
        </ThemedText>
      )}
      {error && (
        <ThemedText style={styles.image}>
          Error loading image
        </ThemedText>
      )}
      <Image
        source={{ uri: signedUrl }}
        style={styles.image}
        cachePolicy="memory-disk"
      />
      <ThemedText type="subtitle">{item.name}</ThemedText>
      <View style={styles.attributes}>
        <Text>HP: {item.hp}</Text>
        <Text>ATK: {item.attack}</Text>
        <Text>DEF: {item.defense}</Text>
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

export default Card