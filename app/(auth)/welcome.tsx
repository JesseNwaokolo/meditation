import AppButton from "@/components/buttons/AppButton";
import { WhiteWaterDrop } from "@/components/icons";
import StyledTextAirbnb from "@/components/texts/StyledTextAirbnb";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Dimensions, ImageBackground, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { height: deviceHeight, width: deviceWidth } = Dimensions.get("window");
const Welcome = () => {
  const { top, bottom } = useSafeAreaInsets();
  const user = useAuthStore((state) => state.user);
  const router = useRouter();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#8E97FD",
        justifyContent: "flex-end",
      }}
    >
      <StatusBar style="light" />
      <View
        style={{
          position: "absolute",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row",
          gap: 10,
          top: top + 55,
          right: 0,
          left: 0,
        }}
      >
        <StyledTextAirbnb style={{ letterSpacing: 2.4, color: "white" }}>
          Silent
        </StyledTextAirbnb>
        <WhiteWaterDrop />
        <StyledTextAirbnb style={{ letterSpacing: 2.4, color: "white" }}>
          Moon
        </StyledTextAirbnb>
      </View>

      <View
        style={{
          position: "absolute",
          justifyContent: "center",
          alignItems: "center",
          top: top + 134,
          right: 0,
          left: 0,
        }}
      >
        <StyledTextHel
          style={{
            letterSpacing: 0.3,
            color: "#FFECCC",
            fontFamily: "HelveticaNeue-Medium",
            fontSize: 30,
          }}
        >
          Hi {user?.slice(0,1).toUpperCase()}{user?.slice(1)}, Welcome
        </StyledTextHel>
        <StyledTextHel
          style={{
            letterSpacing: 0.3,
            color: "#FFECCC",
            fontFamily: "HelveticaNeue-Thin",
            fontSize: 30,
          }}
        >
          to Silent Moon
        </StyledTextHel>
      </View>

      <View
        style={{
          position: "absolute",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row",
          gap: 10,
          top: top + 149 + 83,
          right: 0,
          left: 0,
        }}
      >
        <StyledTextHel
          style={{
            color: "#EBEAEC",
            fontFamily: "HelveticaNeue-Light",
            maxWidth: 317,
            textAlign: "center",
            lineHeight: 24,
          }}
        >
          Explore the app, Find some peace of mind to prepare for meditation.
        </StyledTextHel>
      </View>

      <View
        style={{
          position: "absolute",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "row",
          bottom: bottom + 80,
          right: 20,
          left: 20,
          zIndex: 20,
        }}
      >
        <AppButton
          title="GET STARTED"
          style={{ backgroundColor: "#EBEAEC" }}
          textStyle={{ color: "#3F414E" }}
          onPress={() => router.replace("/(auth)/topic")}
        />
      </View>

      <ImageBackground
        source={require("@/assets/images/welcome-image.png")}
        style={{ height: deviceHeight * (7 / 10), width: deviceWidth }}
        resizeMode="contain"
      ></ImageBackground>
    </View>
  );
};

export default Welcome;
