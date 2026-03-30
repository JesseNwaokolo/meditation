import { useCallback, useRef } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import StyledTextHel from "../texts/StyledTextHel";

interface WheeelPickerProps {
  items: string[];
  selectedIndex: number;
  onIndexChange: (index: number) => void;
  width?: number;
}

export const ITEM_HEIGHT = 40;
const VISIBLE_ITEMS = 5;
const PICKER_HEIGHT = ITEM_HEIGHT * VISIBLE_ITEMS;

const WheelPicker = ({
  items,
  selectedIndex,
  onIndexChange,
  width = 27,
}: WheeelPickerProps) => {
  const padCount = Math.floor(VISIBLE_ITEMS / 2);
  const scrollRef = useRef<ScrollView>(null);

  const handleMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const y = e.nativeEvent.contentOffset.y;
      const index = Math.round(y / ITEM_HEIGHT);
      onIndexChange(index);
    },
    [onIndexChange],
  );

  const paddedItems = [
    ...Array(padCount).fill(""),
    ...items,
    ...Array(padCount).fill(""),
  ];

  return (
    <View style={{ width, height: PICKER_HEIGHT }}>
      {/* The two horizontal lines that mark the selected item */}
      {/* <View
        style={{
          position: "absolute",
          top: ITEM_HEIGHT * 2, // 2 items from the top = center
          left: 0,
          right: 0,
          height: ITEM_HEIGHT,
          borderTopWidth: 1,
          borderBottomWidth: 1,
          borderColor: "#c8c8c8",
          zIndex: 1,
        }}
      /> */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ overflow: "hidden" }}
        ref={scrollRef}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        onMomentumScrollEnd={handleMomentumScrollEnd}
        contentOffset={{ x: 0, y: selectedIndex * ITEM_HEIGHT }}
        scrollEventThrottle={16}
        nestedScrollEnabled={true}
      >
        {paddedItems.map((item, index) => {
          const actualIndex = index - padCount;
          const isSelected = selectedIndex === actualIndex;

          return (
            <View key={index} style={{ height: ITEM_HEIGHT }}>
              <StyledTextHel
                style={{
                  color: isSelected ? "#263238" : "#A1A4B2",
                  fontSize: 24,
                }}
              >
                {item}
              </StyledTextHel>
            </View>

            
          );
        })}
      </ScrollView>
    </View>
  );
};

export default WheelPicker;
