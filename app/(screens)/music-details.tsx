import AppButton from "@/components/buttons/AppButton";
import {
  BackButton,
  DownloadIcon,
  FavouriteIcon,
  HeadphoneIcon,
  HeartIcon,
} from "@/components/icons";
import SleepMusicItem from "@/components/sleep/SleepMusicItem";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { SleepMusicData } from "@/constants/sleep-music";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { setStatusBarStyle } from "expo-status-bar";
import { useCallback, useState } from "react";
import {
  Dimensions,
  ImageBackground,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width: deviceWidth } = Dimensions.get("window");

const MusicDetails = () => {
  const { title } = useLocalSearchParams();

  const router = useRouter();
  const { bottom } = useSafeAreaInsets();
  const [like, setLike] = useState(false);


   useFocusEffect(
      useCallback(() => {
        setStatusBarStyle("light");
  
        return () => {
          setStatusBarStyle("dark");
        };
      }, []),
    );

  return (
    <View
      style={{ flex: 1, backgroundColor: "#03174C", paddingBottom: bottom }}
    >
      {/* main */}
      <ScrollView
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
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
            source={require("@/assets/images/music-details.png")}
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
        <View style={{ paddingHorizontal: 20 }}>
          <StyledTextHel
            style={{
              fontSize: 34,
              lineHeight: 35,
              marginBottom: 15,
              color: "#E6E7F2",
            }}
          >
            {title}
          </StyledTextHel>
          {/* duration-details */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              marginBottom: 20,
            }}
          >
            <StyledTextHel
              style={{
                fontSize: 14,
                color: "#98a1bd",
                fontFamily: "HelveticaNeue-Medium",
              }}
            >
              45 MIN
            </StyledTextHel>

            <View
              style={{
                width: 3,
                height: 3,
                borderRadius: 1.5,
                backgroundColor: "#98a1bd",
              }}
            />

            <StyledTextHel
              style={{
                fontSize: 14,
                color: "#98a1bd",
                fontFamily: "HelveticaNeue-Medium",
              }}
            >
              SLEEP MUSIC
            </StyledTextHel>
          </View>

          <StyledTextHel
            style={{
              lineHeight: 22,
              color: "#98A1BD",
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
              paddingBottom: 43.5,
              borderBottomWidth: 1,
              borderBottomColor: "#98A1BD",
            }}
          >
            {/* number of favourites */}
            <View
              style={{ flexDirection: "row", gap: 10.5, alignItems: "center" }}
            >
              <HeartIcon color="#E6E7F2" />
              <StyledTextHel
                style={{
                  fontSize: 14,
                  lineHeight: 15,
                  color: "#E6E7F2",
                  fontFamily: "HelveticaNeue-Medium",
                }}
              >
                24,234 Favorites
              </StyledTextHel>
            </View>

            {/* listening */}
            <View
              style={{ flexDirection: "row", gap: 10.5, alignItems: "center" }}
            >
              <HeadphoneIcon color="#E6E7F2" />

              <StyledTextHel
                style={{
                  fontSize: 14,
                  lineHeight: 15,
                  color: "#E6E7F2",
                  fontFamily: "HelveticaNeue-Medium",
                }}
              >
                34.234 Listening
              </StyledTextHel>
            </View>
          </View>

          {/* related */}
          <View style={{ paddingVertical: 30 }}>
            <StyledTextHel
              style={{
                fontSize: 24,
                lineHeight: 26,
                color: "#E6E7F2",
                marginBottom: 20,
                fontFamily: "HelveticaNeue-Light",
              }}
            >
              Related
            </StyledTextHel>

            {/* music-grid */}
            <View
              style={{
                flexDirection: "row",
                gap: 20,
                flexWrap: "wrap",
              }}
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
            </View>
          </View>
        </View>
      </ScrollView>

      {/* bottom-button */}
      <View style={{ paddingHorizontal: 20 }}>
        <AppButton
          title="PLAY"
          onPress={() => router.push("/(screens)/play-music")}
        />
      </View>
    </View>
  );
};

export default MusicDetails;
