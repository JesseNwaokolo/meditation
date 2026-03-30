import { CancelIcon, DownloadIcon, FavouriteIcon } from "@/components/icons";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ImageBackground,
  Pressable,
  TouchableOpacity,
  View,
} from "react-native";

const MusicStack = () => {
  const [like, setLike] = useState(false);
  const router = useRouter();
  return (
    <ImageBackground
      source={require("@/assets/images/music.png")}
      style={{
        flex: 1,
        backgroundColor: "#FAF7F2",
        paddingTop: 50,
        paddingHorizontal: 20,
        paddingBottom: 166,
      }}
    >
      {/* top-icons */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Pressable
          style={{ backgroundColor: "#fff", borderRadius: "100%" }}
          onPress={() => router.back()}
        >
          <CancelIcon />
        </Pressable>
        <View style={{ flexDirection: "row", gap: 15, alignItems: "center" }}>
          <TouchableOpacity onPress={() => setLike((prev) => !prev)}>
            <FavouriteIcon
              color={like ? "#FF84A2" : "none"}
              bgColor="#B6B8BF"
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <DownloadIcon bgColor="#B6B8BF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* song-details */}
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        {/* song-name */}
        <View style={{marginBottom : 70}}>
          <StyledTextHel style={{ fontSize: 34, textAlign: "center" }}>
            Focus Attention
          </StyledTextHel>

          <StyledTextHel
            style={{
              textAlign: "center",
              color: "#A0A3B1",
              letterSpacing: 0.7,
              fontFamily: "HelveticaNeue-Light",
            }}
          >
            7 DAYS OF CALM
          </StyledTextHel>
        </View>


        {/* song-controls */}
        <View>
            
        </View>
      </View>
    </ImageBackground>
  );
};

export default MusicStack;
