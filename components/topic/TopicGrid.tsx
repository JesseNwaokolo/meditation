import { type Topic, TopicData } from "@/constants/topic-data";
import { useState } from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import StyledTextHel from "../texts/StyledTextHel";
import { useSelectedStore } from "@/store/useSelctedStore";

// Split items into left and right columns
function splitIntoColumns(data: Topic[]) {
  const left: Topic[] = [];
  const right: Topic[] = [];
  data.forEach((item, index) => {
    if (index % 2 === 0) left.push(item);
    else right.push(item);
  });
  return { left, right };
}

const TopicCard = ({ item, height }: { item: Topic; height: number }) => {
  const [selected, setSelected] = useState(false);
  const setSelectedItem = useSelectedStore((state) => state.setSelectedItem);

  const handleSelected = (id: string) => {
    setSelected((prev) => !prev);
    setSelectedItem(id);
  };

  return (
    <View
      style={[
        {
          borderRadius: 22,
        },
        selected && {
          borderWidth: 2.5,
          borderColor: item.backgroundColor,
          borderRadius: styles.card.borderRadius + 4,
          padding: 4,
        },
      ]}
    >
      <TouchableOpacity
        style={[styles.card, { backgroundColor: item.backgroundColor }]}
        onPress={() => handleSelected(item.id)}
      >
        <ImageBackground
          source={item.image}
          // style={{ width: "100%", height: item.imageHeight ?? 100 }}
          style={{
            width: "100%",
            height: height,
            paddingLeft: 16,
            paddingRight: 30,
            paddingBottom: 16,
            alignItems: "flex-end",
            flexDirection: "row",
          }}
          resizeMode="contain"
        >
          <StyledTextHel
            style={[
              styles.cardLabel,
              { color: item.textColor, lineHeight: 24 },
            ]}
          >
            {item.text}
          </StyledTextHel>
        </ImageBackground>
      </TouchableOpacity>
    </View>
  );
};

const TopicGrid = () => {
  const { left, right } = splitIntoColumns(TopicData);
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.grid}>
        {/* Left Column */}
        <View style={styles.column}>
          {left.map((item, index) => (
            <TopicCard
              key={item.id}
              item={item}
              height={index % 2 === 0 ? 210 : 167}
            />
          ))}
        </View>

        {/* Right Column */}
        <View style={styles.column}>
          {right.map((item, index) => (
            <TopicCard
              key={item.id}
              item={item}
              height={index % 2 === 0 ? 167 : 210}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default TopicGrid;

const styles = StyleSheet.create({
  container: { flexGrow: 1 },
  grid: { flexDirection: "row", columnGap: 24 },
  column: { flex: 1, gap: 21 },
  card: {
    borderRadius: 17,
  },
  selectedCard: {
    borderWidth: 3,
    borderColor: "#2A6EF5",
  },
  cardLabel: { fontSize: 18 },
});
