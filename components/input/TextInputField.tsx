import { Pressable, TextInput, TextInputProps, View } from "react-native";
import { EyeIcon } from "../icons";
import { useState } from "react";

interface TextInputFieldProps extends TextInputProps {
  icon?: React.ReactNode;
  variant?: "password";
  ref?: any;
}

const TextInputField = ({ icon, variant,ref, ...props }: TextInputFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);
  switch (variant) {
    case "password":
      return (
        <View
          style={{
            borderWidth: 0.15,
            borderColor: "#A1A4B2",
            borderRadius: 15,
            width: "100%",
            height: 63,
            paddingLeft: 20,
            paddingRight: 45,
            backgroundColor: "#F2F3F7",
          }}
          
        >
          <TextInput
            style={{
              height: "100%",
              verticalAlign: "middle",
              fontFamily: "HelVeticaNeue-Light",
              letterSpacing: 0.8,
            }}
            placeholderTextColor={"#A1A4B2"}
            // secureTextEntry={!showPassword}
            // secureTextEntry={!showPassword}
            ref={ref}
            {...props}
          />

          <Pressable
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              right: 20,
              justifyContent: "center",
            }}
            onPress={() => setShowPassword((prev) => !prev)}
            hitSlop={20}
          >
            <EyeIcon />
          </Pressable>
        </View>
      );

    default:
      return (
        <View
          style={{
            borderWidth: 0.15,
            borderColor: "#A1A4B2",
            borderRadius: 15,
            width: "100%",
            height: 63,
            paddingLeft: 20,
            paddingRight: 45,
            backgroundColor: "#F2F3F7",
          }}
        >
          <TextInput
            style={{
              height: "100%",
              verticalAlign: "middle",
              fontFamily: "HelVeticaNeue-Light",
              letterSpacing: 0.8,
            }}
            placeholderTextColor={"#A1A4B2"}
            ref={ref}
            {...props}
          />

          <View
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              right: 20,
              justifyContent: "center",
            }}
          >
            {icon}
          </View>
        </View>
      );
  }
};

export default TextInputField;
