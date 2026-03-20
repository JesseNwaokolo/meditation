import AppButton from "@/components/buttons/AppButton";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { useSelectedStore } from "@/store/useSelctedStore";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ImageBackground, View } from "react-native";

const SleepStart = () => {
  const router = useRouter();
  const setSeenSleep = useSelectedStore((state) => state.setSeenSleep);

  const handleGetStarted = () => {
    setSeenSleep();
    router.replace("/(tabs)/sleep");
  };

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="light" />
      <ImageBackground
        source={require("@/assets/images/sleep-index.png")}
        style={{
          flex: 1,
          backgroundColor: "#03174D",
          paddingTop: 155,
          paddingHorizontal: 20,
          paddingBottom: 94,
        }}
      >
        <View style={{ flexGrow: 1 }}>
          <StyledTextHel
            style={{
              color: "#E6E7F2",
              fontSize: 30,
              textAlign: "center",
              marginBottom: 15,
            }}
          >
            Wecome to Sleep
          </StyledTextHel>

          <View style={{ alignItems: "center" }}>
            <StyledTextHel
              style={{
                color: "#E6E7F2",
                textAlign: "center",
                width: 317,
                fontFamily: "HelveticaNeue-Light",
                lineHeight: 25,
              }}
            >
              Explore the new king of sleep. It uses sound and vesualization to
              create perfect conditions for refreshing sleep.
            </StyledTextHel>
          </View>
        </View>

        {/* button */}

        <AppButton title="GET STARTED" onPress={handleGetStarted} />
      </ImageBackground>
    </View>
  );
};

export default SleepStart;
