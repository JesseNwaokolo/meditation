import { HomeCard } from "@/constants/home-card-data";
import { View, ImageBackground, TouchableOpacity } from "react-native";
import StyledTextHel from "../texts/StyledTextHel";
import { useRouter } from "expo-router";

interface Props extends HomeCard {
  link?: string;
}

const HomeCardItem = ({
  title,
  description,
  textColor,
  startButtonType,
  duration,
  durationColor,
  backgrondColor,
  image,
  id,
}: Props) => {
  const router = useRouter();

  return (
    <View
      style={{
        padding: 15,
        justifyContent: "flex-end",
        backgroundColor: backgrondColor,
        flex: 1,
        borderRadius: 10,
        height: 210,
        gap: 30,
        overflow: "hidden",
      }}
    >
      {/* <View style={{ width: 20, height: 20 }} /> */}
      <View>
        <StyledTextHel
          style={{ fontSize: 18, color: textColor, lineHeight: 20 }}
        >
          {title}
        </StyledTextHel>
        <StyledTextHel
          style={{
            fontSize: 11,
            color: textColor,
            fontFamily: "HelveticaNeue-Light",
            letterSpacing: 0.6,
          }}
        >
          {description}
        </StyledTextHel>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <StyledTextHel style={{ fontSize: 11, color: durationColor }}>
          {duration}
        </StyledTextHel>
        <TouchableOpacity
          hitSlop={20}
          onPress={() => router.push("/(screens)/course-details")}
        >
          <CardButton startButtonType={startButtonType} />
        </TouchableOpacity>
      </View>
      <ImageBackground
        style={{
          position: "absolute",
          width: id === "2" ? "100%" : 120,
          height: id === "2" ? "100%" : 105,
          right: 0,
          top: 0,
          pointerEvents: "none",
          
        }}
        source={image}
        resizeMode="cover"
       
      />
    </View>
  );
};

export default HomeCardItem;

const CardButton = ({ startButtonType }: { startButtonType: string }) => {
  switch (startButtonType) {
    case "white-bg":
      return (
        <View
          style={{
            backgroundColor: "#EBEAEC",
            width: 70,
            height: 35,
            borderRadius: 25,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <StyledTextHel
            style={{
              fontSize: 12,
              color: "#3F414E",
              fontFamily: "HelveticaNeue-Medium",
            }}
          >
            START
          </StyledTextHel>
        </View>
      );

    case "black-bg":
      return (
        <View
          style={{
            backgroundColor: "#3F414E",
            width: 70,
            height: 35,
            borderRadius: 25,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <StyledTextHel
            style={{
              fontSize: 12,
              color: "#FEFFFE",
              fontFamily: "HelveticaNeue-Medium",
            }}
          >
            START
          </StyledTextHel>
        </View>
      );
  }
};
