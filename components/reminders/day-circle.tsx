import { useState } from "react";
import { Pressable, PressableProps } from "react-native";
import StyledTextHel from "../texts/StyledTextHel";

interface DayCircleProps extends PressableProps {
  day: string;
}

const DayCircle = ({ day, ...props }: DayCircleProps) => {
  const [selected, setSelected] = useState(false);
  return (
    <Pressable
      style={{
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#A1A4B2",
        backgroundColor: selected ? "#3F414E" : "transparent",
      }}
      onPress={() => setSelected((prev) => !prev)}
      {...props}
    >
      <StyledTextHel
        style={{
          fontFamily: "HelveticaNeue-Medium",
          fontSize: 14,
          color: selected ? "#FEFFFE" : "#A1A4B2",
        }}
      >
        {day}
      </StyledTextHel>
    </Pressable>
  );
};

export default DayCircle;
