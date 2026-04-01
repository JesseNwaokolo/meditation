import SleepMusicItem from '@/components/sleep/SleepMusicItem'
import { SleepMusicData } from '@/constants/sleep-music'
import React from 'react'
import { FlatList, View } from 'react-native'

const AllMusic = () => {
  return (
   <View style={{ paddingHorizontal: 20 }}>
          <FlatList
            data={SleepMusicData}
            renderItem={({ item }) => <SleepMusicItem item={item} />}
            keyExtractor={(item) => item.id}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={{
              gap: 20,
              marginBottom: 20,
            }}
          />
        </View>
  )
}

export default AllMusic