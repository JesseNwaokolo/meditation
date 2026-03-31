// import { MeditateAudioSuggestionProp } from "@/constants/meditate-audio-suggestions";
// import { ImageBackground, View } from "react-native";
// import StyledTextHel from "../texts/StyledTextHel";

// const MeditateAudioItem = ({
//   image,
//   title,
//   height,
// }: MeditateAudioSuggestionProp) => {
//   return (
//     <View>
//       <ImageBackground source={image} style={{ height, }}>
//         <StyledTextHel>{title}</StyledTextHel>
//       </ImageBackground>
//     </View>
//   );
// };

// export default MeditateAudioItem;

import { ImageBackground, Text, View, StyleSheet, Pressable } from "react-native";

type Props = {
  id: string;
  image: any;
  title: string;
  height: number;
};

const MeditateAudioItem = ({ image, title, height, id }: Props) => {
  return (
    <Pressable style={{ height, borderRadius: 16, overflow: "hidden" }}>
      <ImageBackground
        source={image}
        style={styles.bg}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <Text style={styles.title}>{title}</Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 12,
    // optional gradient feel
    backgroundColor: "transparent",
  },
  title: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default MeditateAudioItem;