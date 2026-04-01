import { MeditateCategory } from "@/constants/meditate-categories";
import { Pressable, View } from "react-native";
import StyledTextHel from "../texts/StyledTextHel";

const SleepCategoryItem = ({
  category,
  onPress,
  activeCategory,
}: {
  category: MeditateCategory;
  onPress: () => void;
  activeCategory: string;
}) => {
  const Icon = category.icon;
  return (
    <Pressable onPress={onPress} style={{ gap: 10, alignItems: "center", }}>
      <View
        style={[
          {
            width: 65,
            height: 65,
            borderRadius: 25,
            backgroundColor: "#A0A3B1",
            overflow: "hidden",
            justifyContent: "center",
            alignItems: "center",
          },
          activeCategory === category.id && { backgroundColor: "#8E97FD" },
        ]}
      >
        <Icon />
      </View>

      <StyledTextHel
        style={[
          {
            fontFamily: "HelveticaNeue-Medium",
            color: "#98A1BD",
          },
          activeCategory === category.id && { color: "#E6E7F2" },
        ]}
      >
        {category.name}
      </StyledTextHel>
    </Pressable>
  );
};

export default SleepCategoryItem;
