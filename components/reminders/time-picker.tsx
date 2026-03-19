import { useState } from "react";
import { View, StyleSheet } from "react-native";
import WheelPicker from "./wheel-picker";

const hours = Array.from({ length: 12 }, (_, i) =>
  String(i + 1).padStart(2, "0"),
);

const minutes = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, "0"),
);
const periods = ["AM", "PM"];

export default function TimePicker() {
  const [hourIndex, setHourIndex] = useState(10);
  const [minuteIndex, setMinuteIndex] = useState(29);
  const [periodIndex, setPeriodIndex] = useState(0);

  return (
    <View style={styles.row}>
      <WheelPicker
        items={hours}
        selectedIndex={hourIndex}
        onIndexChange={setHourIndex}
        // width={60}
      />
      <WheelPicker
        items={minutes}
        selectedIndex={minuteIndex}
        onIndexChange={setMinuteIndex}
        // width={60}
      />
      <WheelPicker
        items={periods}
        selectedIndex={periodIndex}
        onIndexChange={setPeriodIndex}
        width={40}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent : "center",
    gap: 45,
  },
});
