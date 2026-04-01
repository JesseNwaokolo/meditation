import { SleepMusicProps } from "@/constants/sleep-music";
import { Image, Pressable, View } from "react-native";
import StyledTextHel from "../texts/StyledTextHel";
import { useRouter } from "expo-router";

const SleepMusicItem = ({ item }: { item: SleepMusicProps }) => {

  const router = useRouter()

  return (
    <Pressable style={{flex : 1}} onPress={()=>router.push({
      pathname : "/(screens)/music-details",
      params : {
        id : item.id,
        title : item.title
      }
    })}>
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

        <View style={{
          width : 3,
          height : 3,
          borderRadius : 1.5,
          backgroundColor : "#98a1bd"
        }}/>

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
