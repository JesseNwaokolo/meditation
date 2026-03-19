import AppButton from "@/components/buttons/AppButton";
import {
  BackButton,
  CheckIcon,
  FacebookIcon,
  GoogleIcon,
} from "@/components/icons";
import TextInputField from "@/components/input/TextInputField";
import { KeyboardAvoid } from "@/components/KeyboardAvoid";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { signInFormData, signInSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { ImageBackground, Pressable, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SignIn = () => {
  const { bottom } = useSafeAreaInsets();
  const router = useRouter();
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<signInFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(signInSchema),
    mode: "onChange",
  });

  const onSubmit = (data: signInFormData) => {
    console.log(data);
    router.replace("/(tabs)/home");
  };

  return (
    <View
      style={{ flex: 1, paddingBottom: bottom + 10, backgroundColor: "#fff" }}
    >
      <KeyboardAvoid>
        <ImageBackground
          source={require("@/assets/images/sign-up-image.png")}
          style={{
            paddingTop: 50,
            paddingHorizontal: 20,
            paddingBottom: 40,
          }}
          resizeMode="cover"
        >
          <Pressable
            style={{ marginBottom: 29 }}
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

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
              <TextInputField
                placeholder="Email address"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                autoCapitalize="none"
                inputMode="email"
                icon={!!value && !errors.email && <CheckIcon />}
                ref={emailRef}
                onSubmitEditing={() => passwordRef.current?.focus()}
                submitBehavior="submit"
                returnKeyType="next"
              />
            </View>
          )}
        />

        {errors.email && (
          <StyledTextHel
            style={{
              color: "red",
              fontSize: 12,
              fontFamily: "HelVeticaNeue-Medium",
              paddingHorizontal: 20,
              marginBottom: 10,
              marginTop: -15,
            }}
          >
            {errors.email.message}
          </StyledTextHel>
        )}

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={{ paddingHorizontal: 20, marginBottom: 30 }}>
              <TextInputField
                placeholder="Password"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                variant="password"
                ref={passwordRef}
                submitBehavior="blurAndSubmit"
              />
            </View>
          )}
        />
        {errors.password && (
          <StyledTextHel
            style={{
              color: "red",
              fontSize: 12,
              fontFamily: "HelVeticaNeue-Medium",
              paddingHorizontal: 20,
              marginBottom: 10,
              marginTop: -25,
            }}
          >
            {errors.password.message}
          </StyledTextHel>
        )}

        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <AppButton title="LOG IN" onPress={handleSubmit(onSubmit)} />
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
          ALREADY HAVE AN ACCOUNT?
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
