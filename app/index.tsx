import AppButton from "@/components/buttons/AppButton";
import { WaterDropIcon } from "@/components/icons";
import StyledTextAirbnb from "@/components/texts/StyledTextAirbnb";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { Redirect, useRouter } from "expo-router";
import { Dimensions, ImageBackground, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function Index() {
  const { top } = useSafeAreaInsets();
  const router = useRouter()

  // return (<Redirect href="/(auth)/sign-in" />)

  return (
    <View style={{ backgroundColor: "white", flex: 1 }}>
      <ImageBackground
        source={require("@/assets/images/index-image.png")}
        style={{
          height: 504,
          width: width,
          paddingTop: top + 50,
          marginBottom: 20,
        }}
        resizeMode="cover"
      >
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row",
            gap: 10,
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
      </ImageBackground>

      {/* we are  */}
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 62,
        }}
      >
        <StyledTextHel style={{ fontSize: 30 }}>
          We are what we do
        </StyledTextHel>
        <StyledTextHel
          style={{
            color: "#A1A4B2",
            maxWidth: 298,
            textAlign: "center",
            fontFamily: "HelveticaNeue-Light",
            lineHeight: 27,
          }}
        >
          Thousand of people are usign silent moon for smalls meditation
        </StyledTextHel>
      </View>

      {/* button */}
      <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
        <AppButton title="SIGN UP"   onPress={()=>router.push("/(auth)/sign-up")} />
      </View>

      {/* already have an account */}
      <Pressable
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 4,
        }}
        onPress={()=>router.push("/(auth)/sign-in")}
      >
        <StyledTextHel
          style={{ fontFamily: "HelveticaNeue-Medium", color: "#A1A4B2" }}
        >
          Already have an account?
        </StyledTextHel>
        <StyledTextHel
          style={{ color: "#8E97FD", fontFamily: "HelveticaNeue-Medium" }}
        >
          LOG IN
        </StyledTextHel>
      </Pressable>
    </View>
  );
}
