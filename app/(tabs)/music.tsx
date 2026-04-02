import { SafeArea } from "@/components/SafeArea";
import { Text } from "react-native";

const Music = () => {
  return (
    <SafeArea
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 40 }}>Music</Text>
    </SafeArea>
  );
};

export default Music;
