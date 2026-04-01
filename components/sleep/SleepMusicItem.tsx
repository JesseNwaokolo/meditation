import { SleepMusicProps } from "@/constants/sleep-music";
import { Image, Pressable, View } from "react-native";
import StyledTextHel from "../texts/StyledTextHel";

const SleepMusicItem = ({ item }: { item: SleepMusicProps }) => {
  return (
    <Pressable style={{flex : 1}}>
      <Image
        source={item.image}
        style={{
          width: "100%",
          height: 122,
          borderRadius: 10,
          overflow: "hidden",
          marginBottom: 11,
        }}
      />

      <StyledTextHel style={{ fontSize: 18, color: "#E6E7F2", lineHeight: 20 }}>
        {item.title}
      </StyledTextHel>

      <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
        <StyledTextHel
          style={{
            fontSize: 11,
            color: "#98a1bd",
            fontFamily: "HelveticaNeue-Medium",
          }}
        >
          {item.duration}
        </StyledTextHel>

        <View />

        <StyledTextHel
          style={{
            fontSize: 11,
            color: "#98a1bd",
            fontFamily: "HelveticaNeue-Medium",
          }}
        >
          {item.category}
        </StyledTextHel>
      </View>
    </Pressable>
  );
};

export default SleepMusicItem;
