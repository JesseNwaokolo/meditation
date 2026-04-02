import { BackButton } from "@/components/icons";
import { SafeArea } from "@/components/SafeArea";
import SleepMusicItem from "@/components/sleep/SleepMusicItem";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { SleepMusicData } from "@/constants/sleep-music";
import { useFocusEffect, useRouter } from "expo-router";
import { setStatusBarStyle } from "expo-status-bar";
import React, { useCallback } from "react";
import { Dimensions, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width: deviceWidth } = Dimensions.get("window");

const AllMusic = () => {
  const router = useRouter();
  const { top } = useSafeAreaInsets();

   useFocusEffect(
      useCallback(() => {
        setStatusBarStyle("light");
  
        return () => {
          setStatusBarStyle("dark");
        };
      }, []),
    );


  return (
    <SafeArea style={{ backgroundColor: "#03174C", paddingTop: 50 - top }}>
      {/* header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 50,
        }}
      >
        <Pressable
          style={{ backgroundColor: "#fff", borderRadius: "100%" }}
          onPress={() => router.back()}
        >
          <BackButton />
        </Pressable>

        <StyledTextHel
          style={{
            color: "#E6E7F2",
            fontSize: 24,
          }}
        >
          Sleep Music
        </StyledTextHel>

        <View style={{ width: 55 }} />
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingBottom: 20,
          gap: 20,
          flexDirection: "row",
          flexWrap: "wrap",
        }}
        showsVerticalScrollIndicator={false}
      >
        {SleepMusicData.map((item, index) => (
          <View
            key={index}
            style={{
              width: (deviceWidth - 40 - 20) / 2,
            }}
          >
            <SleepMusicItem item={item} />
          </View>
        ))}
      </ScrollView>
    </SafeArea>
  );
};

export default AllMusic;
