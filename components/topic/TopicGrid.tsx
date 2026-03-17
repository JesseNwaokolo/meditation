// components/TopicGrid.tsx
import React from "react";
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");
const COLUMN_GAP = 12;
const PADDING = 16;
const CARD_WIDTH = (width - PADDING * 2 - COLUMN_GAP) / 2;

// Heights alternate: left col starts tall, right col starts short
const TALL = 180;
const SHORT = 140;

type Topic = {
  id: string;
  label: string;
  color: string;
  image: any; // require('./assets/...')
};

const topics: Topic[] = [
  {
    id: "1",
    label: "Reduce Stress",
    color: "#7B8CDE",
    image: require("@/assets/images/welcome-image.png"),
  },
  {
    id: "2",
    label: "Improve Performance",
    color: "#E8735A",
    image: require("@/assets/images/welcome-image.png"),
  },
  {
    id: "3",
    label: "Increase Happiness",
    color: "#E8A87C",
    image: require("@/assets/images/welcome-image.png"),
  },
  {
    id: "4",
    label: "Reduce Anxiety",
    color: "#F5C842",
    image: require("@/assets/images/welcome-image.png"),
  },
  {
    id: "5",
    label: "Personal Growth",
    color: "#5BAD8F",
    image: require("@/assets/images/welcome-image.png"),
  },
  {
    id: "6",
    label: "Better Sleep",
    color: "#2C3E6B",
    image: require("@/assets/images/welcome-image.png"),
  },
];

// Split into two columns
const leftCol = topics.filter((_, i) => i % 2 === 0); // indices 0,2,4
const rightCol = topics.filter((_, i) => i % 2 !== 0); // indices 1,3,5

function TopicCard({ topic, height }: { topic: Topic; height: number }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[styles.card, { backgroundColor: topic.color, height }]}
    >
      <Image
        source={topic.image}
        style={styles.cardImage}
        resizeMode="contain"
      />
      <Text style={styles.cardLabel}>{topic.label}</Text>
    </TouchableOpacity>
  );
}

export default function TopicGrid() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>
        What Brings you{"\n"}
        <Text style={styles.headingLight}>to Silent Moon?</Text>
      </Text>
      <Text style={styles.subheading}>choose a topic to focus on:</Text>

      <View style={styles.grid}>
        {/* Left column — starts TALL */}
        <View style={styles.column}>
          {leftCol.map((topic, i) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              height={i % 2 === 0 ? TALL : SHORT}
            />
          ))}
        </View>

        {/* Right column — starts SHORT (offset) */}
        <View style={styles.column}>
          {rightCol.map((topic, i) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              height={i % 2 === 0 ? SHORT : TALL}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: PADDING,
    paddingBottom: 32,
  },
  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: 4,
  },
  headingLight: {
    fontWeight: "400",
  },
  subheading: {
    fontSize: 14,
    color: "#8888aa",
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    gap: COLUMN_GAP,
  },
  column: {
    flex: 1,
    gap: COLUMN_GAP,
  },
  card: {
    borderRadius: 16,
    overflow: "hidden",
    justifyContent: "flex-end",
    padding: 12,
  },
  cardImage: {
    position: "absolute",
    top: 10,
    right: 8,
    width: "80%",
    height: "70%",
    alignSelf: "center",
  },
  cardLabel: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 20,
  },
});
