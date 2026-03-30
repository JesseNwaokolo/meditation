import { TabIcon } from "@/constants/tab-bar-icon";
import { useAuthStore } from "@/store/useAuthStore";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Tabs } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";


const CustomTabBar = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  const { bottom } = useSafeAreaInsets();
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: state.index === 1 ? "#03174D" : "#fff",
        paddingVertical: 10,
        paddingHorizontal: 20,
        paddingBottom: bottom,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 10,
      }}
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const iconTitle = `${route.name.slice(0, 1).toUpperCase()}${route.name.slice(1)}`;
        // const title = descriptors[route.key].options.title ?? route.name;
        const title = descriptors[route.key].options.title ?? route.name;
        const Icon = TabIcon[iconTitle as keyof typeof TabIcon];

        return (
          <Pressable
            key={route.key}
            onPress={() => {
              navigation.navigate(route.name);
            }}
            style={{ gap: 5, alignItems: "center" }}
            hitSlop={30}
          >
            <View
              style={[
                {
                  width: 46,
                  height: 46,
                  borderRadius: 18,
                  justifyContent: "center",
                  alignItems: "center",
                  overflow: "hidden",
                },
                isFocused && { backgroundColor: "#8E97FD" },
              ]}
            >
              <Icon color={isFocused ? "white" : "#A0A3B1"} />
            </View>
            <Text
              style={[
                {
                  fontSize: 14,
                  color: "#A0A3B1",
                  fontFamily: "HelveticaNeue-Medium",
                },
                isFocused && { color: "#8E97FD" },
              ]}
            >
              {title}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const TabLayout = () => {
  const user = useAuthStore((state) => state.user);
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
        }}
      />
      <Tabs.Screen
        name="sleep"
        options={{
          title: "Sleep",
        }}
      />
      <Tabs.Screen name="meditate" options={{ title: "Meditate" }} />
      <Tabs.Screen name="music" options={{ title: "Music" }} />
      <Tabs.Screen name="profile" options={{ title: `${user?.slice(0,7)}` || "Profile" }} />
    </Tabs>
  );
};

export default TabLayout;
