import AppButton from "@/components/buttons/AppButton";
import { BackButton, FacebookIcon, GoogleIcon } from "@/components/icons";
import TextInputField from "@/components/input/TextInputField";
import { KeyboardAvoid } from "@/components/KeyboardAvoid";

import StyledTextHel from "@/components/texts/StyledTextHel";
import { useRouter } from "expo-router";
import React from "react";
import { ImageBackground, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SignIn = () => {
  const { top , bottom} = useSafeAreaInsets();
  const router = useRouter();
  return (
    <View style={{flex : 1, paddingBottom : bottom + 10, backgroundColor: "#fff"}}>
      <KeyboardAvoid
      >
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
            Welcome Back!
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
          <TextInputField placeholder="Email address" />
        </View>

        <View style={{ paddingHorizontal: 20, marginBottom: 30 }}>
          <TextInputField placeholder="Password" />
        </View>

        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <AppButton title="LOG IN" />
        </View>

        <StyledTextHel
          style={{
            fontFamily: "HelVeticaNeue-Medium",
            fontSize: 14,
            letterSpacing: 0.7,
            textAlign: "center",
            color: "#3F414E",
          }}
        >
          Forgot Password?
        </StyledTextHel>
      </KeyboardAvoid>

      {/* already have an account */}
      <Pressable
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 4,
        }}
        onPress={() => router.push("/(auth)/sign-up")}
      >
        <StyledTextHel
          style={{ fontFamily: "HelveticaNeue-Medium", color: "#A1A4B2" }}
        >
          Already have an account?
        </StyledTextHel>
        <StyledTextHel
          style={{ color: "#8E97FD", fontFamily: "HelveticaNeue-Medium" }}
        >
          SIGN UP
        </StyledTextHel>
      </Pressable>
    </View>
  );
};

export default SignIn;
