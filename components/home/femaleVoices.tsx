import React from 'react'
import { ScrollView } from 'react-native'
import VoiceItem from './VoiceItem'

const FemaleVoices = () => {
  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 20, }}
      showsVerticalScrollIndicator={false}
    >
      <VoiceItem title="Focused Attention" duration="10 MIN" color="white" bgColor="pink" />
      <VoiceItem title="Body Scan" duration="5 MIN" />
      <VoiceItem title="Making Hapiness" duration="3 MIN" />
      <VoiceItem title="Focused Attention" duration="10 MIN" />
      <VoiceItem title="Focused Attention" duration="10 MIN" />
      <VoiceItem title="Focused Attention" duration="10 MIN" />
      <VoiceItem title="Focused Attention" duration="10 MIN" />
    </ScrollView>
  )
}

export default FemaleVoices