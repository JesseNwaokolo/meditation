import { PlayButton } from "@/components/icons";
import CategoryItem from "@/components/meditate/CategoryItem";
import MeditateAudioItem from "@/components/meditate/MeditateAudioItem";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { MeditateAudioSuggestions } from "@/constants/meditate-audio-suggestions";
import { meditateCategories } from "@/constants/meditate-categories";
import React, { useState } from "react";
import {
  Dimensions,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";

const { width: deviceWidth } = Dimensions.get("window");

const Meditate = () => {
  const [activeCategory, setActiveCategory] = useState("1");

  return (
    <View style={{ paddingTop: 66, flex: 1, backgroundColor: "white" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* texts */}
        <View style={{ paddingHorizontal: 20, alignItems: "center" }}>
          <StyledTextHel style={{ fontSize: 28 }}>Meditate</StyledTextHel>
          <StyledTextHel
            style={{
              color: "#A0A3B1",
              width: 336,
              textAlign: "center",
              lineHeight: 20,
              fontFamily: "HelveticaNeue-Light",
            }}
          >
            we can learn how to recognize when our minds are doing their normal
            everyday acrobatics.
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
              <CategoryItem
                key={category.id}
                category={category}
                onPress={() => setActiveCategory(category.id)}
                activeCategory={activeCategory}
              />
            );
          })}
        </ScrollView>

        {/* daily-calm */}
        <View
          style={{
            paddingTop: 30,
            paddingHorizontal: 20,
            alignContent: "center",
          }}
        >
          <ImageBackground
            style={{
              height: 95,
              width: deviceWidth - 40,
              paddingHorizontal: 30,
              paddingVertical: 27,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "#F1DDCF",
              borderRadius: 10,
              overflow: "hidden",
              marginBottom: 40,
            }}
            source={require("@/assets/images/meditate-daily-calm.png")}
            // resizeMode="cover"
          >
            <View style={{ gap: 10 }}>
              <StyledTextHel style={{ fontSize: 18 }}>Daily Calm</StyledTextHel>

              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
              >
                <StyledTextHel style={{ color: "#5A6175", fontSize: 11 }}>
                  APR 30
                </StyledTextHel>

                <View
                  style={{
                    width: 3,
                    height: 3,
                    borderRadius: 1.5,
                    backgroundColor: "#5A6175",
                  }}
                />

                <StyledTextHel style={{ color: "#5A6175", fontSize: 11 }}>
                  PAUSE PRACTICE
                </StyledTextHel>
              </View>
            </View>

            <TouchableOpacity>
              <PlayButton bgColor="#3F414E" color="white" />
            </TouchableOpacity>
          </ImageBackground>
        </View>

        {/* audio-suggestions */}
      
        <View
          style={{
            flexDirection: "row",
            paddingHorizontal: 20,
            paddingVertical: 20,
            gap: 20,
          }}
        >
          {/* Left column — even indices */}
          <View style={{ flex: 1, gap: 20, }}>
            {MeditateAudioSuggestions.filter((_, i) => i % 2 === 0).map(
              (suggestion) => (
                <MeditateAudioItem
                  key={suggestion.id}
                  image={suggestion.image}
                  title={suggestion.title}
                  height={suggestion.height}
                  id={suggestion.id}
                />
              ),
            )}
          </View>

          {/* Right column — odd indices */}
          <View style={{ flex: 1, gap: 20, }}>
            {MeditateAudioSuggestions.filter((_, i) => i % 2 !== 0).map(
              (suggestion) => (
                <MeditateAudioItem
                  key={suggestion.id}
                  image={suggestion.image}
                  title={suggestion.title}
                  height={suggestion.height}
                  id={suggestion.id}
                />
              ),
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Meditate;
