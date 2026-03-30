import { Text } from "react-native";

import { SafeArea } from "@/components/SafeArea";
import { useSelectedStore } from "@/store/useSelctedStore";
import { Redirect, useFocusEffect,  } from "expo-router";
import { setStatusBarStyle } from "expo-status-bar";
import { useCallback } from "react";

const SleepHome = () => {
  const seenSleep = useSelectedStore((state) => state.seenSleep);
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
    <SafeArea style={{ backgroundColor: "#03174D" }}>
      <Text style={{ color: "white" }}>SleepHome</Text>
    </SafeArea>
  );
};

export default SleepHome;
