import { TextInput, TextInputProps, View } from "react-native";

interface TextInputFieldProps extends TextInputProps {
  icon?: React.ReactNode;
  variant ? : "password"
}

const TextInputField = ({ icon, ...props }: TextInputFieldProps) => {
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
};

export default TextInputField;
