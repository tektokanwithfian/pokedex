import React from 'react'
import { StyleSheet, TextInput } from 'react-native'

import type { Params } from '@/src/types/search'

interface Props {
  params: Params
  setParams: (params: Params) => void
}

function Screen({ params, setParams }: Props) {
  return (
    <TextInput
      style={styles.searchInput}
      placeholder="Search Pokemon..."
      value={params.query.keyword || ''}
      onChangeText={
        (keyword) => {
          setParams({
            ...params,
            query: {
              ...params.query,
              keyword,
              field: 'name,hp,attack,defense',
            },
          })
        }
      }
    />
  )
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderColor: '#e0e0e0',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  iconButton: {
    padding: 8,
  },
  dropdown: {
    position: 'absolute',
    top: 50,
    right: 0,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 1,
  },
  filterMenu: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 2,
  },
  dropdownItem: {
    padding: 8,
  },
  grid: {
    flexDirection: 'column',
    gap: 16,
  },
})

export default Screen