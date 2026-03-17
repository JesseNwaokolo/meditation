import { View, Text, ImageBackground, FlatList } from "react-native";
import React from "react";
import { SafeArea } from "@/components/SafeArea";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import TopicGrid from "@/components/topic/TopicGrid";

const Topic = () => {
  const { top } = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, paddingTop: 76 + top, backgroundColor: "white" }}>
      <ImageBackground
        style={{ flex: 1, paddingHorizontal: 20 }}
        source={require("@/assets/images/topic-image.png")}
      >
        <View style={{ marginBottom: 10 }}>
          <StyledTextHel style={{ fontSize: 28, lineHeight: 42 }}>
            What Brings you{" "}
          </StyledTextHel>
          <StyledTextHel
            style={{
              fontSize: 28,
              lineHeight: 42,
              fontFamily: "HelveticaNeue-Light",
            }}
          >
            to Silent Moon?{" "}
          </StyledTextHel>
        </View>

        <StyledTextHel
          style={{
            color: "#A1A4B2",
            fontFamily: "HelveticaNeue-Light",
            fontSize: 20,
            marginBottom: 31,
          }}
        >
          choose a topic to focuse on:
        </StyledTextHel>


        <TopicGrid />
      </ImageBackground>
    </View>
  );
};

export default Topic;
