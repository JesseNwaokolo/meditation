import { router } from "expo-router";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function WelcomeToSleep() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Sleep</Text>
      <Text style={styles.subtitle}>
        Explore the new king of sleep...
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.replace("/(tabs)/sleep/sleep-home")}  // ← go to actual screen
      >
        <Text style={styles.buttonText}>GET STARTED</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a4e",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  subtitle: {
    color: "#aaa",
    textAlign: "center",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#8E97FD",
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 32,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});