import { Ionicons } from "@expo/vector-icons";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { allLessons, courses } from "@/data/courses";
import { useProgress } from "@/lib/progress";

export default function ProgressScreen() {
  const { completedIds, resetProgress } = useProgress();
  const percent = allLessons.length ? Math.round((completedIds.length / allLessons.length) * 100) : 0;

  const confirmReset = () => {
    Alert.alert("إعادة ضبط التقدم؟", "سيتم حذف حالة إكمال الدروس من هذا الجهاز.", [
      { text: "إلغاء", style: "cancel" },
      { text: "إعادة الضبط", style: "destructive", onPress: resetProgress },
    ]);
  };

  const achievements = [
    { title: "أول خطوة", detail: "أكمل درسًا واحدًا", icon: "flag-outline" as const, unlocked: completedIds.length >= 1 },
    { title: "راكب الدروس", detail: "أكمل 3 دروس", icon: "rocket-outline" as const, unlocked: completedIds.length >= 3 },
    { title: "مطور Swift", detail: "أكمل كل الدروس", icon: "trophy-outline" as const, unlocked: completedIds.length === allLessons.length },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F9FC" }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30, direction: "rtl" }}>
        <Text style={{ color: "#17233B", fontSize: 30, fontWeight: "800", paddingVertical: 18, textAlign: "right" }}>
          تقدمي
        </Text>

        <View style={{ backgroundColor: "white", borderRadius: 22, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: "#EDF1F6" }}>
          <Text style={{ color: "#17233B", fontSize: 18, fontWeight: "800", textAlign: "right" }}>الإحصائيات</Text>
          <View style={{ flexDirection: "row-reverse", marginTop: 16 }}>
            <View style={{ flex: 1, alignItems: "flex-end" }}>
              <Text style={{ color: "#2A6EF1", fontSize: 28, fontWeight: "800" }}>{completedIds.length}</Text>
              <Text style={{ color: "#8A96A3", fontSize: 13, marginTop: 3 }}>درس مكتمل</Text>
            </View>
            <View style={{ width: 1, backgroundColor: "#EDF1F6", marginHorizontal: 12 }} />
            <View style={{ flex: 1, alignItems: "flex-end" }}>
              <Text style={{ color: "#10A37F", fontSize: 28, fontWeight: "800" }}>{percent}%</Text>
              <Text style={{ color: "#8A96A3", fontSize: 13, marginTop: 3 }}>نسبة الإنجاز</Text>
            </View>
            <View style={{ width: 1, backgroundColor: "#EDF1F6", marginHorizontal: 12 }} />
            <View style={{ flex: 1, alignItems: "flex-end" }}>
              <Text style={{ color: "#F59E0B", fontSize: 28, fontWeight: "800" }}>{courses.length}</Text>
              <Text style={{ color: "#8A96A3", fontSize: 13, marginTop: 3 }}>مسارات</Text>
            </View>
          </View>
        </View>

        <Text style={{ color: "#17233B", fontSize: 20, fontWeight: "800", marginBottom: 10, textAlign: "right" }}>
          الإنجازات
        </Text>
        {achievements.map((achievement) => (
          <View
            key={achievement.title}
            style={{ backgroundColor: "white", borderRadius: 18, padding: 16, marginBottom: 10, flexDirection: "row-reverse", alignItems: "center", opacity: achievement.unlocked ? 1 : 0.55, borderWidth: 1, borderColor: "#EDF1F6" }}
          >
            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: achievement.unlocked ? "#FFF1CF" : "#F1F3F6", alignItems: "center", justifyContent: "center" }}>
              <Ionicons name={achievement.icon} size={25} color={achievement.unlocked ? "#F59E0B" : "#9AA4B0"} />
            </View>
            <View style={{ flex: 1, paddingHorizontal: 12, alignItems: "flex-end" }}>
              <Text style={{ color: "#17233B", fontSize: 16, fontWeight: "800" }}>{achievement.title}</Text>
              <Text style={{ color: "#8A96A3", fontSize: 13, marginTop: 3 }}>{achievement.detail}</Text>
            </View>
            {achievement.unlocked && <Ionicons name="checkmark-circle" size={22} color="#10A37F" />}
          </View>
        ))}

        <Pressable
          onPress={confirmReset}
          style={({ pressed }) => ({
            marginTop: 12,
            height: 52,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: "#F0C8C8",
            alignItems: "center",
            justifyContent: "center",
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Text style={{ color: "#D85D5D", fontSize: 15, fontWeight: "800" }}>إعادة ضبط التقدم</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
