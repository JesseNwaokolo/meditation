import { Dimensions, ImageBackground, ScrollView, View } from "react-native";

import StyledTextHel from "@/components/texts/StyledTextHel";
import { meditateCategories } from "@/constants/meditate-categories";
import { useSelectedStore } from "@/store/useSelctedStore";
import { Redirect, useFocusEffect } from "expo-router";
import { setStatusBarStyle } from "expo-status-bar";
import { useCallback, useState } from "react";
import SleepCategoryItem from "@/components/sleep/SleepCategoryItem";

const { width: deviceWidth, height: deviceHeight } = Dimensions.get("window");

const SleepHome = () => {
  const seenSleep = useSelectedStore((state) => state.seenSleep);
  const [activeCategory, setActiveCategory] = useState("1");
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
      <ScrollView showsVerticalScrollIndicator={false}>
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
      </ScrollView>
    </ImageBackground>
  );
};

export default SleepHome;
