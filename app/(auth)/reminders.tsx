import AppButton from "@/components/buttons/AppButton";
import DayCircle from "@/components/reminders/day-circle";
import TimePicker from "@/components/reminders/time-picker";
import { ITEM_HEIGHT } from "@/components/reminders/wheel-picker";
import { SafeArea } from "@/components/SafeArea";
import StyledTextHel from "@/components/texts/StyledTextHel";
import { useRouter } from "expo-router";
import { useRef } from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Reminders = () => {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const pageScrollRef = useRef<ScrollView>(null);
  return (
    <SafeArea style={{ paddingHorizontal: 0 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 82 - top, paddingBottom: 20 }}
        ref={pageScrollRef}
      >
        <StyledTextHel
          style={{
            width: 259,
            fontSize: 24,
            lineHeight: 32,
            marginBottom: 15,
            paddingHorizontal: 20,
          }}
        >
          What time would you like to meditate?
        </StyledTextHel>

        <StyledTextHel
          style={{
            width: 317,
            fontFamily: "HelveticaNeue-Light",
            lineHeight: 26,
            color: "#A1A4B2",
            marginBottom: 40,
            paddingHorizontal: 20,
          }}
        >
          Any time you can choose but We recommend first thing in the morning.
        </StyledTextHel>

        <View
          style={{
            marginBottom: 40,
            marginHorizontal: 7.5,
          }}
          onTouchStart={() =>
            pageScrollRef.current?.setNativeProps({ scrollEnabled: false })
          }
          onTouchEnd={() =>
            pageScrollRef.current?.setNativeProps({ scrollEnabled: true })
          }
          onTouchCancel={() =>
            pageScrollRef.current?.setNativeProps({ scrollEnabled: true })
          }
        >
          <View
            style={{
              backgroundColor: "#F5F5F9",
              padding: 10,
              borderRadius: 20,
            }}
          >
            <View
              style={{
                position: "absolute",
                top: ITEM_HEIGHT * 2 + 10,
                left: 0,
                right: 0,
                height: ITEM_HEIGHT,
                borderTopWidth: 0.5,
                borderBottomWidth: 0.5,
                borderColor: "#E1E1E5",
                zIndex: 1,
              }}
            />
            <TimePicker />
          </View>
        </View>

        <StyledTextHel
          style={{
            width: 259,
            fontSize: 24,
            lineHeight: 32,
            marginBottom: 15,
            paddingHorizontal: 20,
          }}
        >
          Which day would you like to meditate?
        </StyledTextHel>

        <StyledTextHel
          style={{
            width: 317,
            fontFamily: "HelveticaNeue-Light",
            lineHeight: 26,
            color: "#A1A4B2",
            marginBottom: 40,
            paddingHorizontal: 20,
          }}
        >
          Everyday is best, but we recommend picking at least five.
        </StyledTextHel>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingHorizontal: 20,
            marginBottom: 57,
          }}
        >
          <DayCircle day="SU" />
          <DayCircle day="M" />
          <DayCircle day="T" />
          <DayCircle day="W" />
          <DayCircle day="TH" />
          <DayCircle day="F" />
          <DayCircle day="S" />
        </View>

        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <AppButton
            title="SAVE"
            onPress={() => router.replace("/(tabs)/home")}
          />
        </View>

        <Pressable style={{ paddingHorizontal: 20 }}>
          <StyledTextHel
            style={{
              fontFamily: "HelveticaNeue-Medium",
              textAlign: "center",
              fontSize: 14,
            }}
          >
            NO THANKS
          </StyledTextHel>
        </Pressable>
      </ScrollView>
    </SafeArea>
  );
};

export default Reminders;
