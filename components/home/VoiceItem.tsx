import React from "react";
import { Pressable, View } from "react-native";
import { Play2Icon } from "../icons";
import StyledTextHel from "../texts/StyledTextHel";
import { useRouter } from "expo-router";

interface VoiceItemProps {
  title: string;
  duration: string;
  color?: string;
  bgColor?: string;
}

const VoiceItem = ({ title, duration, color, bgColor }: VoiceItemProps) => {
  const router = useRouter();
  return (
    <Pressable
      style={{
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: "#ADB8D9",
      }}
      onPress={()=>router.push("/(screens)/music-stack")}
    >
      <Play2Icon color={color} bgColor={bgColor} />

      <View style={{ gap: 6 }}>
        <StyledTextHel style={{ fontFamily: "HelveticaNeue-Medium" }}>
          {title}
        </StyledTextHel>

        <StyledTextHel
          style={{
            fontFamily: "HelveticaNeue-Medium",
            fontSize: 11,
            color: "#A1A4B2",
          }}
        >
          {duration}
        </StyledTextHel>
      </View>
    </Pressable>
  );
};

export default VoiceItem;
