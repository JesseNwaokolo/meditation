import {
  SafeAreaView,
  SafeAreaViewProps,
} from "react-native-safe-area-context";

interface SafeAreaProps extends SafeAreaViewProps {
  children: React.ReactNode;
}

export const SafeArea = ({ children, style, ...props }: SafeAreaProps) => {
  return (
    <SafeAreaView
      style={[
        { flex: 1, paddingHorizontal: 20, backgroundColor: "white" },
        style,
      ]}
      {...props}
    >
      {children}
    </SafeAreaView>
  );
};
