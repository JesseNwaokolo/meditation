import {
  Dimensions,
  ImageBackground,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { meditateCategories } from "@/constants/meditate-categories";
import { useSelectedStore } from "@/store/useSelctedStore";
import { Redirect, useFocusEffect, useRouter } from "expo-router";
import { setStatusBarStyle } from "expo-status-bar";
import { useCallback, useState } from "react";
import SleepCategoryItem from "@/components/sleep/SleepCategoryItem";
import StyledTextAirbnb from "@/components/texts/StyledTextAirbnb";
import { SleepMusicData } from "@/constants/sleep-music";
import SleepMusicItem from "@/components/sleep/SleepMusicItem";

const { width: deviceWidth, height: deviceHeight } = Dimensions.get("window");

const SleepHome = () => {
  const seenSleep = useSelectedStore((state) => state.seenSleep);
  const [activeCategory, setActiveCategory] = useState("1");
  const router = useRouter();
  
  useFocusEffect(
    useCallback(() => {
      setStatusBarStyle("light");

      return () => {
        setStatusBarStyle("dark");
      };
    }, []),
  );

  if (!seenSleep) {
    return <Redirect href={"/(screens)/sleep-start"} />;
  }

  return (
    <ImageBackground
      style={{
        paddingTop: 66,
        backgroundColor: "#03174C",
        height: deviceHeight,
        width: deviceWidth,
      }}
      source={require("@/assets/images/sleep-bg.png")}
      resizeMode="cover"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* texts */}
        <View style={{ paddingHorizontal: 20, alignItems: "center" }}>
          <StyledTextHel style={{ fontSize: 28, color: "#E6E7F2" }}>
            Sleep Stories
          </StyledTextHel>
          <StyledTextHel
            style={{
              color: "#EBEAEC",
              width: 276,
              textAlign: "center",
              lineHeight: 20,
              fontFamily: "HelveticaNeue-Light",
            }}
          >
            Soothing bedtime stories to help you fall into a deep and natural
            sleep
          </StyledTextHel>
        </View>

        {/* categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop: 34,
            gap: 20,
            paddingHorizontal: 20,
            marginBottom: 30,
          }}
        >
          {meditateCategories.map((category) => {
            return (
              <SleepCategoryItem
                key={category.id}
                category={category}
                onPress={() => setActiveCategory(category.id)}
                activeCategory={activeCategory}
              />
            );
          })}
        </ScrollView>

        {/* ocean-moon */}
        <ImageBackground
          source={require("@/assets/images/sleep-ocean-moon-bg.png")}
          style={{
            height: 233,
            width: deviceWidth - 40,
            justifyContent: "center",
            alignItems: "center",
            marginHorizontal: "auto",
            borderRadius: 10,
            overflow: "hidden",
            marginBottom: 20,
          }}
          resizeMode="contain"
        >
          <StyledTextAirbnb
            style={{
              color: "#FFE7BF",
              fontSize: 36,
              lineHeight: 38,
              marginBottom: 5,
            }}
          >
            The Ocean Moon
          </StyledTextAirbnb>

          <StyledTextHel
            style={{
              color: "#F9F9FF",
              width: 209,
              textAlign: "center",
              lineHeight: 20,
              fontFamily: "HelveticaNeue-Light",
              marginBottom: 21,
            }}
          >
            Non-stop 8- hour mixes of our most popular sleep audio
          </StyledTextHel>

          <TouchableOpacity
            style={{
              backgroundColor: "#EBEAEC",
              width: 70,
              height: 35,
              borderRadius: 25,
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() => router.push("/(screens)/all-music")}
          >
            <StyledTextHel
              style={{
                color: "#3F414E",
                fontFamily: "HelveticaNeue-Medium",
                fontSize: 12,
                letterSpacing: 0.6,
              }}
            >
              START
            </StyledTextHel>
          </TouchableOpacity>
        </ImageBackground>

        {/* music-grid */}
        <View
          style={{
            paddingHorizontal: 20,
            paddingBottom: 30,
            flexDirection: "row",
            gap: 20,
            flexWrap: "wrap",
            flex: 1,
          }}
        >
          {SleepMusicData.map((item, index) => (
            <Pressable
              key={index}
              style={{
                width: (deviceWidth - 40 - 20) / 2,
              }}
              onPress={() =>
                router.push({
                  pathname: "/(screens)/music-details",
                  params: {
                    title: item.title,
                  },
                })
              }
            >
              <SleepMusicItem item={item} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default SleepHome;
