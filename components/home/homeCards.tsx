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


  const router = useRouter()

  return (
    <View
      style={{
        padding: 15,
        justifyContent: "space-between",
        backgroundColor: backgrondColor,
        flex: 1,
        borderRadius: 10,
        height: 210,
        overflow: "hidden",
      }}
    >
      <View style={{ width: 20, height: 20 }} />
      <View>
        <StyledTextHel style={{ fontSize: 18, color: textColor,lineHeight : 20 }}>
          {title}
        </StyledTextHel>
        <StyledTextHel style={{ fontSize: 11, color: textColor , fontFamily : "HelveticaNeue-Light", letterSpacing : 0.6}}>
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
        <CardButton startButtonType={startButtonType} onPress={id === "1" ? (()=>router.push("/(screens)/course-details")) : (() => router.push("/(tabs)/home"))} />
      </View>
      <ImageBackground
        style={{
          position: "absolute",
          width: id === "2" ? "100%" : 120,
          height: id === "2" ? "100%" : 105,
          right: id === "2" ? 0 : -20,
          top: 0,
        }}
        source={image}
        resizeMode="cover"
      />
    </View>
  );
};

export default HomeCardItem;

const CardButton = ({ startButtonType, onPress }: { startButtonType: string, onPress? : () => void}) => {
  switch (startButtonType) {
    case "white-bg":
      return (
        <TouchableOpacity
          style={{
            backgroundColor: "#EBEAEC",
            width: 70,
            height: 35,
            borderRadius: 25,
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={onPress}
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
        </TouchableOpacity>
      );

    case "black-bg":
      return (
        <TouchableOpacity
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
        </TouchableOpacity>
      );
  }
};
