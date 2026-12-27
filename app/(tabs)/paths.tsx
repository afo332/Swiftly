import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { courses } from "@/data/courses";
import { useProgress } from "@/lib/progress";

export default function PathsScreen() {
  const { completedIds } = useProgress();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F9FC" }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30, direction: "rtl" }}>
        <Text style={{ color: "#17233B", fontSize: 30, fontWeight: "800", paddingVertical: 18, textAlign: "right" }}>
          المسارات
        </Text>
        {courses.map((path, pathIndex) => {
          const done = path.lessons.filter((lesson) => completedIds.includes(lesson.id)).length;
          const percent = Math.round((done / path.lessons.length) * 100);
          return (
            <View key={path.id} style={{ backgroundColor: "white", borderRadius: 22, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: "#EDF1F6" }}>
              <View style={{ flexDirection: "row-reverse", alignItems: "center" }}>
                <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: `${path.color}18`, alignItems: "center", justifyContent: "center" }}>
                  <Text style={{ color: path.color, fontSize: 17, fontWeight: "800" }}>{pathIndex + 1}</Text>
                </View>
                <View style={{ flex: 1, paddingHorizontal: 12, alignItems: "flex-end" }}>
                  <Text style={{ color: "#17233B", fontSize: 18, fontWeight: "800" }}>{path.title}</Text>
                  <Text style={{ color: "#8A96A3", fontSize: 13, marginTop: 3 }}>{path.subtitle}</Text>
                </View>
                <Text style={{ color: path.color, fontSize: 14, fontWeight: "800" }}>{percent}%</Text>
              </View>
              <View style={{ height: 6, backgroundColor: "#EDF1F6", borderRadius: 3, marginVertical: 14, overflow: "hidden" }}>
                <View style={{ width: `${percent}%`, height: "100%", backgroundColor: path.color, borderRadius: 3 }} />
              </View>
              {path.lessons.map((lesson) => {
                const completed = completedIds.includes(lesson.id);
                return (
                  <Pressable
                    key={lesson.id}
                    onPress={() => router.push(`/lesson/${lesson.id}`)}
                    style={({ pressed }) => ({
                      flexDirection: "row-reverse",
                      alignItems: "center",
                      paddingVertical: 12,
                      opacity: pressed ? 0.65 : 1,
                      borderTopWidth: 1,
                      borderTopColor: "#F1F3F6",
                    })}
                  >
                    <View style={{
                      width: 30,
                      height: 30,
                      borderRadius: 15,
                      backgroundColor: completed ? "#DCF5EA" : "#F2F4F7",
                      alignItems: "center",
                      justifyContent: "center",
                    }}>
                      <Ionicons name={completed ? "checkmark" : "book-outline"} size={16} color={completed ? "#10A37F" : "#8A96A3"} />
                    </View>
                    <View style={{ flex: 1, paddingHorizontal: 10, alignItems: "flex-end" }}>
                      <Text style={{ color: "#26344D", fontSize: 15, fontWeight: "700" }}>{lesson.title}</Text>
                      <Text style={{ color: "#98A2AF", fontSize: 12, marginTop: 2 }}>{lesson.duration} دقائق</Text>
                    </View>
                    <Ionicons name="chevron-back" size={17} color="#BBC2CB" />
                  </Pressable>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
