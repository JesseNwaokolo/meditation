import { SafeArea } from "@/components/SafeArea";
import React from "react";
import { Text } from "react-native";

const Profile = () => {
  return (
    <SafeArea
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 40 }}>Profile</Text>
    </SafeArea>
  );
};

export default Profile;
