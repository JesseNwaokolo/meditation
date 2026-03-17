import AppButton from "@/components/buttons/AppButton";
import { BackButton, FacebookIcon, GoogleIcon } from "@/components/icons";
import TextInputField from "@/components/input/TextInputField";
import { KeyboardAvoid } from "@/components/KeyboardAvoid";

import StyledTextHel from "@/components/texts/StyledTextHel";
import { Checkbox } from "expo-checkbox";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ImageBackground, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SignUp = () => {
  const [checked, setChecked] = useState(false);
  const { top, bottom } = useSafeAreaInsets();
  const router = useRouter();

  const handleGetStarted = () => {
    router.dismissAll();
    router.replace("/(auth)/welcome");
  };
  return (
    <View
      style={{ flex: 1, paddingBottom: bottom + 10, backgroundColor: "#fff" }}
    >
      <KeyboardAvoid>
        <ImageBackground
          source={require("@/assets/images/sign-up-image.png")}
          style={{
            paddingTop: top + 50,
            paddingHorizontal: 20,
            marginBottom: 40,
          }}
          resizeMode="cover"
        >
          <Pressable
            style={{ marginBottom: 47 }}
            onPress={() => {
              router.back();
            }}
          >
            <BackButton />
          </Pressable>

          <StyledTextHel
            style={{ fontSize: 28, textAlign: "center", marginBottom: 33 }}
          >
            Create your account
          </StyledTextHel>

          <AppButton
            title="CONTINUE WITH FACEBOOK"
            style={{ backgroundColor: "#7583CA", marginBottom: 20 }}
            icon={<FacebookIcon />}
            variant="primary-icon"
          />
          <AppButton
            title="CONTINUE WITH GOOGLE"
            icon={<GoogleIcon />}
            variant="outline-icon"
          />
        </ImageBackground>

        <StyledTextHel
          style={{
            color: "#A1A4B2",
            textAlign: "center",
            fontSize: 14,
            letterSpacing: 0.7,
            marginBottom: 40,
          }}
        >
          OR LOG IN WITH EMAIL
        </StyledTextHel>

        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <TextInputField placeholder="Name" />
        </View>

        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <TextInputField placeholder="Email address" />
        </View>

        <View style={{ paddingHorizontal: 20, marginBottom: 25 }}>
          <TextInputField placeholder="Password" />
        </View>

        <View
          style={{
            paddingHorizontal: 20,
            marginBottom: 32,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <StyledTextHel
            style={{
              fontFamily: "HelVeticaNeue-Medium",
              fontSize: 14,
              letterSpacing: 0.7,
            }}
          >
            i have read the{" "}
            <StyledTextHel
              style={{
                color: "#8E97FD",
                fontFamily: "HelVeticaNeue-Medium",
                fontSize: 14,
                letterSpacing: 0.7,
              }}
            >
              Privacy Policy
            </StyledTextHel>
          </StyledTextHel>

          <Checkbox
            value={checked}
            onValueChange={setChecked}
            color={checked ? "#8E97FD" : "#A1A4B2"}
          />
        </View>

        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <AppButton title="GET STARTED" onPress={handleGetStarted} />
        </View>
      </KeyboardAvoid>
    </View>
  );
};

export default SignUp;
