import StyledTextHel from "@/components/texts/StyledTextHel";
import TopicGrid from "@/components/topic/TopicGrid";
import { useSelectedStore } from "@/store/useSelctedStore";
import { useRouter } from "expo-router";
import React from "react";
import { ImageBackground, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Topic = () => {
  const { top, bottom } = useSafeAreaInsets();
  const selectedItems = useSelectedStore((state) => state.selectedItems);
  const router = useRouter();
  return (
    <View
      style={{
        flex: 1,
        paddingTop: 76 + top,
        backgroundColor: "white",
        paddingBottom: bottom,
      }}
    >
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

        {/* choose topic */}
        <TopicGrid />
      </ImageBackground>
      <View style={{ position: "absolute", top: top + 20, right: 20 }}>
        {selectedItems && selectedItems?.length > 0 ? (
          <Pressable
            style={{
              backgroundColor: "#8E97FD",
              paddingVertical: 8,
              paddingHorizontal: 14,
              borderRadius: 12,
            }}
            onPress={() => router.replace("/(auth)/reminders")}
          >
            <StyledTextHel style={{ color: "white" }}>Next</StyledTextHel>
          </Pressable>
        ) : (
          ""
        )}
      </View>
    </View>
  );
};

export default Topic;
