import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";

interface KeyboardAvoidProps {
  children: React.ReactNode;
}

export const KeyboardAvoid = ({ children,  }: KeyboardAvoidProps) => {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={0}
    >
      <ScrollView
        contentContainerStyle={{ flex: 1, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
