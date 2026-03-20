import { Text } from "react-native";

import { SafeArea } from "@/components/SafeArea";
import { useSelectedStore } from "@/store/useSelctedStore";
import { Redirect } from "expo-router";
import { StatusBar } from "expo-status-bar";

const SleepHome = () => {
  const seenSleep = useSelectedStore((state) => state.seenSleep);


  if (!seenSleep) {
    return <Redirect href={"/(screens)/sleep-start"}  />;
  }

  return (
    <SafeArea style={{ backgroundColor: "#03174D" }}>
      <StatusBar style="light" />
      <Text style={{ color: "white" }}>SleepHome</Text>
    </SafeArea>
  );
};

export default SleepHome;
