import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

interface KeyboardAvoidProps {
  children: React.ReactNode;
}

export const KeyboardAvoid = ({ children }: KeyboardAvoidProps) => {
  return (
    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      // extraScrollHeight={20}
      enableOnAndroid
    >
      {children}
    </KeyboardAwareScrollView>
  );
};