import {
  StyleProp,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from "react-native";

interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  children?: React.ReactNode;
  textStyle?: StyleProp<TextStyle>;
  style?: StyleProp<ViewStyle>;
  icon?: React.ReactNode;
  variant?: "primary" | "secondary" | "primary-icon" | "outline-icon";
}

const AppButton = ({
  title,
  children,
  textStyle,
  style,
  icon,
  variant = "primary",
  ...props
}: AppButtonProps) => {
  switch (variant) {
    case "primary":
      return (
        <TouchableOpacity
          style={[
            {
              backgroundColor: "#8E97FD",
              width: "100%",
              height: 63,
              borderRadius: 38,
              justifyContent: "center",
              alignItems: "center",
            },
            style,
          ]}
          {...props}
        >
          {children ? (
            children
          ) : (
            <Text
              style={[
                {
                  color: "#F6F1FB",
                  fontFamily: "HelveticaNeue-Medium",
                  fontSize: 14,
                  letterSpacing: 0.7,
                },
                textStyle,
              ]}
            >
              {title}
            </Text>
          )}
        </TouchableOpacity>
      );

    case "primary-icon":
      return (
        <TouchableOpacity
          style={[
            {
              backgroundColor: "#8E97FD",
              width: "100%",
              height: 63,
              borderRadius: 38,
              justifyContent: "center",
              alignItems: "center",
              paddingHorizontal : 24
            },
            style,
          ]}
          {...props}
        >
          {children ? (
            children
          ) : (
            <View
              style={{ flexDirection: "row", alignItems: "center", width : "100%" }}
            >
              {icon}

              <Text
                style={[
                  {
                    flex : 1,
                    textAlign : "center",
                    color: "#F6F1FB",
                    fontFamily: "HelveticaNeue-Medium",
                    fontSize: 14,
                    letterSpacing: 0.7,
                  },
                  textStyle,
                ]}
              >
                {title}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      );

      case "outline-icon":
  return (
    <TouchableOpacity
      style={[
        {
          backgroundColor: "white",
          width: "100%",
          height: 63,
          borderRadius: 38,
          justifyContent: "center",
          alignItems: "center",
          borderWidth: 1,
          borderColor: "#EBEAEC",
          paddingHorizontal: 24,
        },
        style,
      ]}
      {...props}
    >
      {children ? (
        children
      ) : (
        <View style={{ flexDirection: "row", alignItems: "center", width: "100%" }}>
          {/* Icon pinned left */}
          <View style={{ width: 24, alignItems: "center" }}>
            {icon}
          </View>

          {/* Text takes remaining space and centers itself */}
          <Text
            style={[
              {
                flex: 1,
                textAlign: "center",
                color: "#3F414E",
                fontFamily: "HelveticaNeue-Medium",
                fontSize: 14,
                letterSpacing: 0.7,
              },
              textStyle,
            ]}
          >
            {title}
          </Text>

          {/* Balancing spacer so text is truly centered */}
          <View style={{ width: 24 }} />
        </View>
      )}
    </TouchableOpacity>
  );
  }
};

export default AppButton;
