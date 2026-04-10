import { useCallback, useRef } from "react";
import {
  Animated,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  View,
} from "react-native";
import StyledTextHel from "../texts/StyledTextHel";

interface WheelPickerProps {
  items: string[];
  selectedIndex: number;
  onIndexChange: (index: number) => void;
  width?: number;
  infinite?: boolean;
}

export const ITEM_HEIGHT = 44;
const VISIBLE_ITEMS = 5;
const PICKER_HEIGHT = ITEM_HEIGHT * VISIBLE_ITEMS;
const CURVE_ANGLE = 22;
const PERSPECTIVE = 350;


const TARGET_ITEM_COUNT = 300;

const WheelPicker = ({
  items,
  selectedIndex,
  onIndexChange,
  width = 60,
  infinite = false,
}: WheelPickerProps) => {
  const padCount = Math.floor(VISIBLE_ITEMS / 2);
  const scrollRef = useRef<any>(null);

  const repeatCount = infinite
    ? Math.max(5, Math.ceil(TARGET_ITEM_COUNT / items.length))
    : 1;

  const middleOffset = Math.floor(repeatCount / 2) * items.length;

  const displayItems = infinite
    ? Array.from({ length: repeatCount }, () => items).flat()
    : items;

  
  const initialScrollY = (middleOffset + selectedIndex) * ITEM_HEIGHT;

  const scrollY = useRef(new Animated.Value(initialScrollY)).current;
 

  const handleMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const y = e.nativeEvent.contentOffset.y;
      const rawIndex = Math.round(y / ITEM_HEIGHT);

      if (infinite) {
        const itemIndex = ((rawIndex % items.length) + items.length) % items.length;

        const resetY = (middleOffset + itemIndex) * ITEM_HEIGHT;
        scrollRef.current?.scrollTo({ y: resetY, animated: false });
        scrollY.setValue(resetY);
     
        onIndexChange(itemIndex);
      } else {
        const index = Math.max(0, Math.min(rawIndex, items.length - 1));
        onIndexChange(index);
      }
    },
    [onIndexChange, items.length, infinite, middleOffset, scrollY],
  );

  const paddedItems = [
    ...Array(padCount).fill(""),
    ...displayItems,
    ...Array(padCount).fill(""),
  ];

  return (
    <View style={{ width, height: PICKER_HEIGHT, overflow: "hidden" }}>
      <Animated.ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        onMomentumScrollEnd={handleMomentumScrollEnd}
        contentOffset={{ x: 0, y: initialScrollY }}
        scrollEventThrottle={16}
        nestedScrollEnabled
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true },
        )}
      >
        {paddedItems.map((item, index) => {
          const displayIdx = index - padCount; 
          const isEmpty = displayIdx < 0 || displayIdx >= displayItems.length;

     
          const actualItemIndex = infinite
            ? ((displayIdx % items.length) + items.length) % items.length
            : displayIdx;

          const isSelected = selectedIndex === actualItemIndex;

          const itemCenter = displayIdx * ITEM_HEIGHT;

          //
          const inputRange = [
            itemCenter - ITEM_HEIGHT * 2,
            itemCenter - ITEM_HEIGHT,
            itemCenter,
            itemCenter + ITEM_HEIGHT,
            itemCenter + ITEM_HEIGHT * 2,
          ];

          const rotateX = scrollY.interpolate({
            inputRange,
            outputRange: [
              `${CURVE_ANGLE * 2}deg`,
              `${CURVE_ANGLE}deg`,
              "0deg",
              `${-CURVE_ANGLE}deg`,
              `${-CURVE_ANGLE * 2}deg`,
            ],
            extrapolate: "clamp",
          });

          const opacity = scrollY.interpolate({
            inputRange,
            outputRange: [0.08, 0.35, 1, 0.35, 0.08],
            extrapolate: "clamp",
          });

          const scale = scrollY.interpolate({
            inputRange,
            outputRange: [0.72, 0.86, 1, 0.86, 0.72],
            extrapolate: "clamp",
          });

          return (
            <Pressable
              key={index}
              disabled={isEmpty}
              onPress={() => {
                if (isEmpty) return;
                const targetY = infinite
                  ? (middleOffset + actualItemIndex) * ITEM_HEIGHT
                  : displayIdx * ITEM_HEIGHT;
                scrollRef.current?.scrollTo({ y: targetY, animated: true });
                onIndexChange(actualItemIndex);
              }}
            >
              <Animated.View
                style={{
                  height: ITEM_HEIGHT,
                  justifyContent: "center",
                  alignItems: "center",
                  opacity,
                  transform: [
                    { perspective: PERSPECTIVE },
                    { rotateX },
                    { scale },
                  ],
                }}
              >
                <StyledTextHel
                  style={{
                    color: isSelected ? "#1a1f36" : "#9ca3af",
                    fontSize: 24,
                    fontWeight: isSelected ? "700" : "400",
                  }}
                >
                  {item}
                </StyledTextHel>
              </Animated.View>
            </Pressable>
          );
        })}
      </Animated.ScrollView>
    </View>
  );
};

export default WheelPicker;