import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { courses } from "@/data/courses";
import { getNextLesson, useProgress } from "@/lib/progress";

export default function HomeScreen() {
  const { completedIds, hydrated } = useProgress();
  const next = getNextLesson(completedIds);
  const total = courses.flatMap((path) => path.lessons).length;
  const percent = hydrated ? Math.round((completedIds.length / total) * 100) : 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F9FC" }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30, direction: "rtl" }}>
        <View style={{ paddingTop: 12, paddingBottom: 20 }}>
          <Text style={{ color: "#8A96A3", fontSize: 15, fontWeight: "700", textAlign: "right" }}>
            صباح الخير 👋
          </Text>
          <Text style={{ color: "#17233B", fontSize: 30, fontWeight: "800", marginTop: 4, textAlign: "right" }}>
            واصل رحلة Swift
          </Text>
        </View>

        <View style={{ backgroundColor: "#17233B", borderRadius: 24, padding: 22, marginBottom: 16 }}>
          <View style={{ flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" }}>
            <View style={{ flex: 1, alignItems: "flex-end" }}>
              <Text style={{ color: "#AFC0D8", fontSize: 13, fontWeight: "700" }}>تقدمك العام</Text>
              <Text style={{ color: "white", fontSize: 32, fontWeight: "800", marginTop: 4 }}>{percent}%</Text>
            </View>
            <View style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: "#263650", alignItems: "center", justifyContent: "center" }}>
              <Ionicons name="flame" size={30} color="#FBBF24" />
            </View>
          </View>
          <View style={{ height: 7, backgroundColor: "#33455F", borderRadius: 4, marginTop: 18, overflow: "hidden" }}>
            <View style={{ width: `${percent}%`, height: "100%", backgroundColor: "#4E86F7", borderRadius: 4 }} />
          </View>
          <Text style={{ color: "#CED7E5", fontSize: 13, marginTop: 10, textAlign: "right" }}>
            أكملت {completedIds.length} من {total} درسًا
          </Text>
        </View>

        <Text style={{ color: "#17233B", fontSize: 20, fontWeight: "800", marginBottom: 10, textAlign: "right" }}>
          درس اليوم
        </Text>
        <Pressable
          onPress={() => router.push(`/lesson/${next.id}`)}
          style={({ pressed }) => ({
            backgroundColor: "white",
            borderRadius: 22,
            padding: 18,
            marginBottom: 24,
            opacity: pressed ? 0.85 : 1,
            borderWidth: 1,
            borderColor: "#EDF1F6",
          })}
        >
          <View style={{ flexDirection: "row-reverse", alignItems: "center" }}>
            <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: "#EAF1FF", alignItems: "center", justifyContent: "center" }}>
              <Text style={{ color: "#2A6EF1", fontSize: 18, fontWeight: "800" }}>{next.number}</Text>
            </View>
            <View style={{ flex: 1, paddingHorizontal: 14, alignItems: "flex-end" }}>
              <Text style={{ color: "#17233B", fontSize: 18, fontWeight: "800", textAlign: "right" }}>{next.title}</Text>
              <Text style={{ color: "#7D8998", fontSize: 13, marginTop: 5, textAlign: "right" }}>{next.summary}</Text>
            </View>
          </View>
          <View style={{ height: 1, backgroundColor: "#EDF1F6", marginVertical: 16 }} />
          <View style={{ flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" }}>
            <View style={{ flexDirection: "row-reverse", alignItems: "center" }}>
              <Ionicons name="time-outline" size={17} color="#8A96A3" />
              <Text style={{ color: "#8A96A3", fontSize: 13, marginRight: 6 }}>{next.duration} دقائق</Text>
            </View>
            <View style={{ flexDirection: "row-reverse", alignItems: "center" }}>
              <Text style={{ color: "#2A6EF1", fontSize: 15, fontWeight: "800", marginLeft: 6 }}>ابدأ الدرس</Text>
              <Ionicons name="arrow-back" size={18} color="#2A6EF1" />
            </View>
          </View>
        </Pressable>

        <Text style={{ color: "#17233B", fontSize: 20, fontWeight: "800", marginBottom: 10, textAlign: "right" }}>
          مسارات التعلم
        </Text>
        {courses.map((path) => {
          const done = path.lessons.filter((lesson) => completedIds.includes(lesson.id)).length;
          return (
            <Pressable
              key={path.id}
              onPress={() => router.push("/(tabs)/paths")}
              style={{ backgroundColor: "white", borderRadius: 18, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: "#EDF1F6" }}
            >
              <View style={{ flexDirection: "row-reverse", alignItems: "center" }}>
                <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: `${path.color}18`, alignItems: "center", justifyContent: "center" }}>
                  <Ionicons name="layers-outline" size={23} color={path.color} />
                </View>
                <View style={{ flex: 1, paddingHorizontal: 12, alignItems: "flex-end" }}>
                  <Text style={{ color: "#17233B", fontSize: 16, fontWeight: "800" }}>{path.title}</Text>
                  <Text style={{ color: "#8A96A3", fontSize: 13, marginTop: 3 }}>{done}/{path.lessons.length} دروس</Text>
                </View>
                <Ionicons name="chevron-back" size={20} color="#AAB3BF" />
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
