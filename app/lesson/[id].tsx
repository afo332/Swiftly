import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { allLessons } from "@/data/courses";
import { useProgress } from "@/lib/progress";

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = useMemo(() => allLessons.find((item) => item.id === id) ?? allLessons[0], [id]);
  const { completedIds, completeLesson } = useProgress();
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const completed = completedIds.includes(lesson.id);

  const finishLesson = async () => {
    await completeLesson(lesson.id);
    setFinished(true);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F9FC" }} edges={["top"]}>
      <View style={{ height: 56, paddingHorizontal: 16, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" }}>
        <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: "white" }}>
          <Ionicons name="chevron-forward" size={23} color="#17233B" />
        </Pressable>
        <Text style={{ color: "#8A96A3", fontSize: 13, fontWeight: "700" }}>الدرس {lesson.number}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40, direction: "rtl" }}>
        <Text style={{ color: "#17233B", fontSize: 29, fontWeight: "800", textAlign: "right", marginTop: 6 }}>
          {lesson.title}
        </Text>
        <View style={{ flexDirection: "row-reverse", alignItems: "center", marginTop: 8, marginBottom: 20 }}>
          <Ionicons name="time-outline" size={16} color="#8A96A3" />
          <Text style={{ color: "#8A96A3", fontSize: 13, marginRight: 6 }}>{lesson.duration} دقائق</Text>
        </View>

        <View style={{ backgroundColor: "white", borderRadius: 20, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: "#EDF1F6" }}>
          {lesson.explanation.map((paragraph) => (
            <Text key={paragraph} style={{ color: "#42516A", fontSize: 16, lineHeight: 27, textAlign: "right", writingDirection: "rtl", marginBottom: 10 }}>
              {paragraph}
            </Text>
          ))}
        </View>

        <View style={{ backgroundColor: "#17233B", borderRadius: 18, padding: 18, marginBottom: 18 }}>
          <View style={{ flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <Text style={{ color: "#AFC0D8", fontSize: 12, fontWeight: "700" }}>مثال Swift</Text>
            <Ionicons name="code-slash" size={17} color="#82A8FF" />
          </View>
          <Text selectable style={{ color: "#F4F7FB", fontFamily: "Menlo", fontSize: 14, lineHeight: 23, textAlign: "left", writingDirection: "ltr" }}>
            {lesson.code}
          </Text>
        </View>

        <Text style={{ color: "#17233B", fontSize: 20, fontWeight: "800", textAlign: "right", marginBottom: 10 }}>
          اختبر فهمك
        </Text>
        <View style={{ backgroundColor: "white", borderRadius: 20, padding: 18, borderWidth: 1, borderColor: "#EDF1F6" }}>
          <Text style={{ color: "#26344D", fontSize: 16, fontWeight: "700", textAlign: "right", marginBottom: 12 }}>
            {lesson.quiz.question}
          </Text>
          {lesson.quiz.options.map((option, index) => {
            const isSelected = selected === index;
            const isCorrect = option.correct;
            let borderColor = "#EDF1F6";
            let backgroundColor = "white";
            if (isSelected) {
              borderColor = isCorrect ? "#63CFA1" : "#F0A0A0";
              backgroundColor = isCorrect ? "#F0FBF6" : "#FFF5F5";
            }
            return (
              <Pressable
                key={option.label}
                onPress={() => setSelected(index)}
                style={{ minHeight: 52, borderRadius: 14, borderWidth: 1, borderColor, backgroundColor, paddingHorizontal: 14, marginBottom: 8, flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" }}
              >
                <Text style={{ color: "#26344D", fontSize: 15, fontWeight: "700" }}>{option.label}</Text>
                {isSelected && (
                  <Ionicons name={isCorrect ? "checkmark-circle" : "close-circle"} size={21} color={isCorrect ? "#10A37F" : "#DC6868"} />
                )}
              </Pressable>
            );
          })}
        </View>

        {selected !== null && lesson.quiz.options[selected].correct && (
          <Pressable
            onPress={finishLesson}
            style={({ pressed }) => ({
              height: 56,
              borderRadius: 17,
              backgroundColor: completed || finished ? "#10A37F" : "#2A6EF1",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 16,
              opacity: pressed ? 0.85 : 1,
              flexDirection: "row-reverse",
            })}
          >
            <Ionicons name={completed || finished ? "checkmark-circle" : "arrow-back"} size={20} color="white" />
            <Text style={{ color: "white", fontSize: 16, fontWeight: "800", marginHorizontal: 8 }}>
              {completed || finished ? "تم إكمال الدرس" : "إكمال الدرس"}
            </Text>
          </Pressable>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
