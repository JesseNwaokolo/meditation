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
import { Checkbox } from "expo-checkbox";
import { useRouter } from "expo-router";
import { useRef } from "react";
import { ImageBackground, Pressable, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "@/store/useAuthStore";
import { signUpFormData, signUpSchema } from "@/schemas/auth";

const SignUp = () => {
  const { bottom } = useSafeAreaInsets();
  const setUser = useAuthStore((state) => state.setUser);
  const router = useRouter();
  const emailRef = useRef<TextInput>(null);
  const nameRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<signUpFormData>({
    defaultValues: {
      email: "",
      name: "",
      password: "",
      privacy: false,
    },
    resolver: zodResolver(signUpSchema),
    mode: "onChange",
  });

  const onSubmit = (data: signUpFormData) => {
    console.log(data);
    setUser(data.name);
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

        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
              <TextInputField
                placeholder="Name"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                autoCapitalize="words"
                inputMode="email"
                icon={!!value && !errors.name && <CheckIcon />}
                ref={nameRef}
                onSubmitEditing={() => emailRef.current?.focus()}
                submitBehavior="submit"
                returnKeyType="next"
              />
            </View>
          )}
        />

        {errors.name && (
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
            {errors.name.message}
          </StyledTextHel>
        )}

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

          <Controller
            control={control}
            name="privacy"
            render={({ field: { onChange, value } }) => (
              <Checkbox
                value={value}
                onValueChange={onChange}
                color={value ? "#8E97FD" : "#A1A4B2"}
              />
            )}
          />
        </View>
        {errors.privacy && (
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
            {errors.privacy.message}
          </StyledTextHel>
        )}

        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <AppButton title="GET STARTED" onPress={handleSubmit(onSubmit)} />
        </View>
      </KeyboardAvoid>
    </View>
  );
};

export default SignUp;
