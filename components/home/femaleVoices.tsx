import React from 'react'
import { View } from 'react-native'
import VoiceItem from './VoiceItem'

const FemaleVoices = () => {
  return (
   <View
         style={{ paddingBottom: 20, }}
       >
      <VoiceItem title="Focused Attention" duration="10 MIN" color="white" bgColor="pink" />
      <VoiceItem title="Body Scan" duration="5 MIN" />
      <VoiceItem title="Making Hapiness" duration="3 MIN" />
      <VoiceItem title="Focused Attention" duration="10 MIN" />
      <VoiceItem title="Focused Attention" duration="10 MIN" />
      <VoiceItem title="Focused Attention" duration="10 MIN" />
      <VoiceItem title="Focused Attention" duration="10 MIN" />
    </View>
  )
}

export default FemaleVoices