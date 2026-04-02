import FemaleVoices from "@/components/home/femaleVoices";
import MaleVoices from "@/components/home/maleVoices";
import {
  BackButton,
  DownloadIcon,
  FavouriteIcon,
  HeadphoneIcon,
  HeartIcon,
} from "@/components/icons";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { useRouter } from "expo-router";
import { useCallback, useRef, useState } from "react";
import {
  Dimensions,
  ImageBackground,
  LayoutChangeEvent,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";

import Animated, {
  Easing,
  SlideInLeft,
  SlideInRight,
  SlideOutLeft,
  SlideOutRight,
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const { width: deviceWidth } = Dimensions.get("window");

const CourseDetails = () => {
  const [like, setLike] = useState(false);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"male" | "female">("male");
  const maleLayout = useRef<number | null>(null);
  const femaleLayout = useRef<number | null>(null);
  const translateX = useSharedValue(0);
  const {bottom} = useSafeAreaInsets();

  const handleMaleLayout = useCallback((e: LayoutChangeEvent) => {
    maleLayout.current = e.nativeEvent.layout.width;
  }, []);

  const handleFemaleLayout = useCallback((e: LayoutChangeEvent) => {
    femaleLayout.current = e.nativeEvent.layout.width;
  }, []);

  const handleTabChange = (tab: "male" | "female") => {
    if (activeTab === tab) {
      return;
    }

    if (!maleLayout.current) return;
    if (!femaleLayout.current) return;

    setActiveTab(tab);

    if (tab === "male") {
      translateX.value = withTiming((maleLayout.current - 46) / 2, {
        duration: 300,
        easing: Easing.inOut(Easing.ease),
      });
    } else {
      translateX.value = withTiming(
        (femaleLayout?.current - 46) / 2 + 70 + maleLayout.current,
        {
          duration: 300,
          easing: Easing.inOut(Easing.ease),
        },
      );
    }

    setActiveTab(tab);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    left: translateX.value,
  }));



  return (
    <View style={{ flex: 1, backgroundColor: "white", paddingBottom : bottom  }}>
      <ScrollView>
        {/* image-section */}
      <View
        style={{
          borderBottomLeftRadius: 15,
          borderBottomRightRadius: 15,
          overflow: "hidden",
          marginBottom: 31,
        }}
      >
        <ImageBackground
          style={{
            width: deviceWidth,
            height: 289,

            overflow: "hidden",
            paddingTop: 50,
            paddingHorizontal: 20,
          }}
          source={require("@/assets/images/course-details.png")}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Pressable
              style={{ backgroundColor: "#fff", borderRadius: "100%" }}
              onPress={() => router.back()}
            >
              <BackButton />
            </Pressable>
            <View
              style={{ flexDirection: "row", gap: 15, alignItems: "center" }}
            >
              <TouchableOpacity onPress={() => setLike((prev) => !prev)}>
                <FavouriteIcon color={like ? "#FF84A2" : "none"} />
              </TouchableOpacity>
              <TouchableOpacity>
                <DownloadIcon />
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      </View>

      {/* texts */}

      <View style={{ paddingHorizontal: 20, flex : 1 }}>
        <StyledTextHel
          style={{ fontSize: 34, lineHeight: 35, marginBottom: 15 }}
        >
          Happy Morning
        </StyledTextHel>

        <StyledTextHel
          style={{
            fontSize: 14,
            lineHeight: 15,
            color: "#A1A4B2",
            marginBottom: 20,
            fontFamily: "HelveticaNeue-Medium",
            letterSpacing: 0.5,
          }}
        >
          COURSE
        </StyledTextHel>

        <StyledTextHel
          style={{
            lineHeight: 22,
            color: "#A1A4B2",
            marginBottom: 20,
            fontFamily: "HelveticaNeue-Light",
            width: 315,
          }}
        >
          Ease the mind into a restful night’s sleep with these deep, amblent
          tones.
        </StyledTextHel>

        {/* favourites and listening */}
        <View
          style={{
            flexDirection: "row",
            gap: 50,
            alignItems: "center",
            marginBottom: 43.5,
          }}
        >
          {/* number of favourites */}
          <View
            style={{ flexDirection: "row", gap: 10.5, alignItems: "center" }}
          >
            <HeartIcon />
            <StyledTextHel
              style={{
                fontSize: 14,
                lineHeight: 15,
                color: "#A1A4B2",
                fontFamily: "HelveticaNeue-Medium",
              }}
            >
              24.234 Favorites
            </StyledTextHel>
          </View>

          {/* listening */}
          <View
            style={{ flexDirection: "row", gap: 10.5, alignItems: "center" }}
          >
            <HeadphoneIcon />

            <StyledTextHel
              style={{
                fontSize: 14,
                lineHeight: 15,
                color: "#A1A4B2",
                fontFamily: "HelveticaNeue-Medium",
              }}
            >
              34.234 Listening
            </StyledTextHel>
          </View>
        </View>

        <StyledTextHel style={{ fontSize: 20, lineHeight: 21 }}>
          Pick a Narrator
        </StyledTextHel>

        {/* voices */}
        <View style={{ paddingTop: 25 }}>
          {/* voices-tabs */}
          <View
            style={{
              borderBottomWidth: 1,
              borderBottomColor: "#E4E6FD",
              marginHorizontal: -20,
              paddingHorizontal: 20,
              paddingBottom: 18,
              flexDirection: "row",
              alignItems: "center",
              gap: 70,
            }}
          >
            <Pressable
              onLayout={handleMaleLayout}
              onPress={() => handleTabChange("male")}
              hitSlop={30}
            >
              <StyledTextHel
                style={{
                  fontFamily: "HelveticaNeue-Medium",
                  color: activeTab === "male" ? "#8E97FD" : "#A1A4B2",
                }}
              >
                MALE VOICE
              </StyledTextHel>
            </Pressable>

            <Pressable
              onLayout={handleFemaleLayout}
              onPress={() => handleTabChange("female")}
              hitSlop={30}
            >
              <StyledTextHel
                style={{
                  fontFamily: "HelveticaNeue-Medium",
                  color: activeTab === "female" ? "#8E97FD" : "#A1A4B2",
                }}
              >
                FEMALE VOICE
              </StyledTextHel>
            </Pressable>
          </View>

          {/* sliding-tab */}
          <Animated.View
            style={[
              {
                width: 46,
                height: 2,
                borderTopRightRadius: 2,
                borderTopLeftRadius: 2,
                backgroundColor: "#8E97FD",
                position: "absolute",
                bottom: 1,
              },
              animatedStyle,
            ]}
          />
        </View>

        {/* audios */}
        <Animated.View
          style={{ marginTop: 15, flex : 1  }}
          key={activeTab}
          entering={
            activeTab === "male"
              ? SlideInLeft.duration(300)
              : SlideInRight.duration(300)
          }
          exiting={
            activeTab === "male"
              ? SlideOutLeft.duration(300)
              : SlideOutRight.duration(300)
          }
        >
          {activeTab === "male" ? <MaleVoices /> : <FemaleVoices />}
        </Animated.View>
      </View>
      </ScrollView>
    </View>
  );
};

export default CourseDetails;
