import { Text, TextProps } from "react-native";
import React from "react";

interface StyledTextProps extends TextProps {
  children: React.ReactNode;
}

const StyledTextHel = ({ children, style }: StyledTextProps) => {
  return (
    <Text
      style={[
        { fontFamily: "HelveticaNeue-Bold", color: "#3F414E", fontSize: 16 },
        style,
      ]}
    >
      {children}
    </Text>
  );
};

export default StyledTextHel;
