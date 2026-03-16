import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "HelveticaNeue-Thin": require("../assets/fonts/HelveticaNeueThin.otf"), 
    "HelveticaNeue-Light": require("../assets/fonts/HelveticaNeueLight.otf"),
    "HelveticaNeue-Regular": require("../assets/fonts/HelveticaNeueLight.otf"), //no regular font
    "HelveticaNeue-Medium": require("../assets/fonts/HelveticaNeueMedium.otf"),
    "HelveticaNeue-Bold": require("../assets/fonts/HelveticaNeueBold.otf"),
    "HelveticaNeue-Black": require("../assets/fonts/HelveticaNeueBlack.otf"),
    "HelveticaNeue-Heavy": require("../assets/fonts/HelveticaNeueHeavy.otf"),
    "AirbnbCereal-Bold": require("../assets/fonts/AirbnbCereal_W_Bd.otf"),
    "AirbnbCereal-Book": require("../assets/fonts/AirbnbCereal_W_Bk.otf"),
    "AirbnbCereal-Medium": require("../assets/fonts/AirbnbCereal_W_Md.otf"),
    "AirbnbCereal-Light": require("../assets/fonts/AirbnbCereal_W_Lt.otf"),
    "AirbnbCereal-ExtraBold": require("../assets/fonts/AirbnbCereal_W_XBd.otf"),
    "AirbnbCereal-Black": require("../assets/fonts/AirbnbCereal_W_Blk.otf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}
