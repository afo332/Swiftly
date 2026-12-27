import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2A6EF1",
        tabBarInactiveTintColor: "#8A96A3",
        tabBarStyle: {
          height: 78,
          paddingTop: 8,
          paddingBottom: 10,
          borderTopColor: "#E8EDF3",
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: "700", writingDirection: "rtl" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "تعلم",
          tabBarIcon: ({ color, size }) => <Ionicons name="book-outline" size={size} color={typeof color === "string" ? color : "#8A96A3"} />,
        }}
      />
      <Tabs.Screen
        name="paths"
        options={{
          title: "المسارات",
          tabBarIcon: ({ color, size }) => <Ionicons name="grid-outline" size={size} color={typeof color === "string" ? color : "#8A96A3"} />,
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: "التقدم",
          tabBarIcon: ({ color, size }) => <Ionicons name="stats-chart-outline" size={size} color={typeof color === "string" ? color : "#8A96A3"} />,
        }}
      />
    </Tabs>
  );
}
