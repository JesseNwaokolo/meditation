import HomeCardItem from "@/components/home/homeCards";
import RecommendedCards from "@/components/home/RecommendedCards";
import { PlayButton, WaterDropIcon } from "@/components/icons";
import { SafeArea } from "@/components/SafeArea";
import StyledTextAirbnb from "@/components/texts/StyledTextAirbnb";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { HomeCards } from "@/constants/home-card-data";
import { HomeRecommendedData } from "@/constants/home-recommended";
import { useAuthStore } from "@/store/useAuthStore";
import React from "react";
import {
  Dimensions,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width: deviceWidth } = Dimensions.get("window");

const Home = () => {
  const { top } = useSafeAreaInsets();
  const user = useAuthStore((state) => state.user);
  return (
    <SafeArea
      style={{ paddingTop: 50 - top, paddingHorizontal: 0 }}
      edges={["top"]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row",
            gap: 10,
            marginBottom: 40,
          }}
        >
          <StyledTextAirbnb style={{ letterSpacing: 2.4 }}>
            Silent
          </StyledTextAirbnb>
          <WaterDropIcon />
          <StyledTextAirbnb style={{ letterSpacing: 2.4 }}>
            Moon
          </StyledTextAirbnb>
        </View>

        <View style={{ paddingHorizontal: 20 }}>
          <StyledTextHel
            style={{ fontSize: 28, marginBottom: 10, lineHeight: 30 }}
          >
            Good Morning, {user ?? "Afsar"}
          </StyledTextHel>
          <StyledTextHel
            style={{
              fontFamily: "HelveticaNeue-Light",
              fontSize: 20,
              color: "#A1A4B2",
              lineHeight: 22,
            }}
          >
            We Wish you have a good day
          </StyledTextHel>
        </View>

        {/* course-begins */}
        <View
          style={{
            flexDirection: "row",
            gap: 20,
            paddingTop: 30,
            paddingBottom: 20,
            paddingHorizontal: 20,
          }}
        >
          {HomeCards.map((card) => (
            <HomeCardItem
              key={card.id}
              title={card.title}
              description={card.description}
              textColor={card.textColor}
              startButtonType={card.startButtonType}
              duration={card.duration}
              durationColor={card.durationColor}
              backgrondColor={card.backgrondColor}
              image={card.image}
              id={card.id}
            />
          ))}
        </View>

        {/* daily-thought */}
        <View style={{ paddingHorizontal: 20 }}>
          <ImageBackground
            style={{
              height: 95,
              width: deviceWidth - 40,
              paddingHorizontal: 30,
              paddingVertical: 27,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "#333242",
              borderRadius: 10,
              overflow: "hidden",
              marginBottom: 40,
            }}
            source={require("@/assets/images/home-daily-thought.png")}
            // resizeMode="cover"
          >
            <View style={{ gap: 10 }}>
              <StyledTextHel style={{ fontSize: 18, color: "#fff" }}>
                Daily Thought
              </StyledTextHel>

              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
              >
                <StyledTextHel style={{ color: "#EBEAEC", fontSize: 11 }}>
                  MEDITATION
                </StyledTextHel>

                <View
                  style={{
                    width: 3,
                    height: 3,
                    borderRadius: 1.5,
                    backgroundColor: "#EBEAEC",
                  }}
                />

                <StyledTextHel style={{ color: "#EBEAEC", fontSize: 11 }}>
                  3-10 MIN
                </StyledTextHel>
              </View>
            </View>

            <TouchableOpacity>
              <PlayButton />
            </TouchableOpacity>
          </ImageBackground>
        </View>

        <StyledTextHel
          style={{ fontSize: 24, fontFamily: "HelveticaNeue-Medium", paddingHorizontal : 20 }}
        >
          Recomended for you
        </StyledTextHel>

        <ScrollView
          contentContainerStyle={{ paddingVertical: 20, gap: 20, paddingHorizontal :20 }}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
        >
          {HomeRecommendedData.map((card, index) => (
            <RecommendedCards
              key={card.id}
              title={card.title}
              category={card.category}
              duration={card.duration}
              image={card.image}
              index={index}
            />
          ))}
        </ScrollView>
      </ScrollView>
    </SafeArea>
  );
};

export default Home;
