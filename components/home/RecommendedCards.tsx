import React from "react";
import {
    ImageBackground,
    ImageSourcePropType,
    Pressable,
    TouchableOpacityProps,
    View
} from "react-native";
import StyledTextHel from "../texts/StyledTextHel";

interface Props extends TouchableOpacityProps {
  //   id: string;
  title: string;
  category: string;
  duration: string;
  image: ImageSourcePropType;
  index: number;
}

const RecommendedCards = ({
  title,
  category,
  duration,
  image,
  index,
}: Props) => {
  return (
    <Pressable>
      <ImageBackground
        source={image}
        style={{
          width: 162,
          height: 113,
          borderRadius: 10,
          marginBottom: 10.5,
          overflow: "hidden",
          backgroundColor: index % 2 === 0 ? "#93BFA8" : "transparent",
        }}
      />
      <StyledTextHel
        style={{
          fontSize: 18,
          color: "#3F414E",
          lineHeight: 20,
            marginBottom: 6,
        }}
      >
        {title}
      </StyledTextHel>

      <View style={{ gap: 5, flexDirection: "row", alignItems: "center" }}>
        <StyledTextHel
          style={{ fontSize: 11, color: "#A1A4B2", lineHeight: 12 }}
        >
          {category}
        </StyledTextHel>
        <View
          style={{
            width: 3,
            height: 3,
            borderRadius: 1.5,
            backgroundColor: "#A1A4B2",
          }}
        />

        <StyledTextHel
          style={{ fontSize: 11, color: "#A1A4B2", lineHeight: 12 }}
        >
          {duration}
        </StyledTextHel>
      </View>
    </Pressable>
  );
};

export default RecommendedCards;
