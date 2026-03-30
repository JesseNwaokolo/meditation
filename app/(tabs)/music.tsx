import { SafeArea } from "@/components/SafeArea";
import { Redirect } from "expo-router";
import React from "react";
import { Text } from "react-native";

const Music = () => {
  return (
   <Redirect href="/(screens)/music-stack"  />
  );
};

export default Music;
