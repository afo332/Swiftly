import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { allLessons } from "@/data/courses";

type ProgressContextValue = {
  completedIds: string[];
  hydrated: boolean;
  completeLesson: (id: string) => Promise<void>;
  resetProgress: () => Promise<void>;
};

const STORAGE_KEY = "swiftly.completedLessons";
const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (value) setCompletedIds(JSON.parse(value));
      })
      .catch(() => setCompletedIds([]))
      .finally(() => setHydrated(true));
  }, []);

  const completeLesson = async (id: string) => {
    const next = completedIds.includes(id) ? completedIds : [...completedIds, id];
    setCompletedIds(next);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const resetProgress = async () => {
    setCompletedIds([]);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  const value = useMemo(
    () => ({ completedIds, hydrated, completeLesson, resetProgress }),
    [completedIds, hydrated],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress must be used within ProgressProvider");
  return context;
}

export function getNextLesson(completedIds: string[]) {
  return allLessons.find((lesson) => !completedIds.includes(lesson.id)) ?? allLessons[0];
}
