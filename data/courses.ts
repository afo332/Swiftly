export type QuizOption = {
  label: string;
  correct: boolean;
};

export type Lesson = {
  id: string;
  pathId: string;
  number: number;
  title: string;
  summary: string;
  duration: number;
  explanation: string[];
  code: string;
  quiz: {
    question: string;
    options: QuizOption[];
  };
};

export type CoursePath = {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  lessons: Lesson[];
};

export const courses: CoursePath[] = [
  {
    id: "beginner",
    title: "البداية",
    subtitle: "أساسيات من الصفر",
    color: "#2A6EF1",
    lessons: [
      {
        id: "variables",
        pathId: "beginner",
        number: 1,
        title: "المتغيرات والثوابت",
        summary: "تعرّف على let وvar وكيف تختار المناسب.",
        duration: 4,
        explanation: [
          "المتغيرات تخزن قيمة قد تتغير لاحقًا، بينما الثوابت تخزن قيمة ثابتة.",
          "استخدم let للثابت وvar فقط عندما تحتاج تغييرًا من صفات قديمة.",
        ],
        code: "let appName = \"Swiftly\"\nvar lessonsDone = 0\nlessonsDone += 1",
        quiz: {
          question: "أي كلمة تنشئ ثابتًا في Swift؟",
          options: [
            { label: "let", correct: true },
            { label: "var", correct: false },
            { label: "const", correct: false },
          ],
        },
      },
      {
        id: "types",
        pathId: "beginner",
        number: 2,
        title: "أنواع البيانات",
        summary: "String وInt وDouble وBool.",
        duration: 5,
        explanation: [
          "Swift لغة قوية النوع: يحدد المترجم نوع كل قيمة.",
          "يمكن لSwift استنتاج النوع، وأحيانًا من الأفضل كتابته بوضوح.",
        ],
        code: "let name: String = \"سارة\"\nlet score: Int = 10\nlet progress: Double = 0.75\nlet isReady: Bool = true",
        quiz: {
          question: "ما نوع القيمة النصية؟",
          options: [
            { label: "String", correct: true },
            { label: "Text", correct: false },
            { label: "Char", correct: false },
          ],
        },
      },
    ],
  },
  {
    id: "basics",
    title: "أساسيات Swift",
    subtitle: "الشروط والدوال والمجموعات",
    color: "#10A37F",
    lessons: [
      {
        id: "conditions",
        pathId: "basics",
        number: 3,
        title: "الشروط",
        summary: "اتخذ قرارًا باستخدام if وelse.",
        duration: 5,
        explanation: [
          "تُنفذ الشروط كتلة كود فقط عندما تكون قيمة منطقية صحيحة.",
          "يمكن ربط أكثر من شرط بأداة else if.",
        ],
        code: "let score = 80\nif score >= 70 {\n    print(\"نجحت!\")\n} else {\n    print(\"حاول مرة أخرى\")\n}",
        quiz: {
          question: "ما كلمة الشرط البديل في Swift؟",
          options: [
            { label: "else", correct: true },
            { label: "otherwise", correct: false },
            { label: "elif", correct: false },
          ],
        },
      },
      {
        id: "functions",
        pathId: "basics",
        number: 4,
        title: "الدوال",
        summary: "حوّل الكود المتكرر إلى دوال قابلة لإعادة الاستخدام.",
        duration: 6,
        explanation: [
          "الدالة تجمع خطوات لها اسم ومعاملات اختيارية.",
          "استخدم return لإرجاع نتيجة إلى مكان استدعاء الدالة.",
        ],
        code: "func greet(name: String) -> String {\n    return \"مرحبًا، \\(name)!\"\n}\nprint(greet(name: \"سارة\"))",
        quiz: {
          question: "أي كلمة ترجع قيمة من دالة؟",
          options: [
            { label: "return", correct: true },
            { label: "give", correct: false },
            { label: "output", correct: false },
          ],
        },
      },
    ],
  },
  {
    id: "swiftui",
    title: "SwiftUI",
    subtitle: "واجهات Apple الحديثة",
    color: "#7C5CFC",
    lessons: [
      {
        id: "views",
        pathId: "swiftui",
        number: 5,
        title: "العروض والمكدسات",
        summary: "ابنِ واجهة من Views وStacks.",
        duration: 7,
        explanation: [
          "كل عنصر واجهة في SwiftUI هو View يصف شكله وسلوكه.",
          "تضع Views داخل VStack وHStack لتكوين تخطيطات قابلة للقراءة.",
        ],
        code: "VStack(alignment: .leading) {\n    Text(\"Swiftly\")\n        .font(.title)\n    Text(\"تعلّم وتقدّم\")\n}",
        quiz: {
          question: "ما الـView المناسب لترتيب العناصر عموديًا؟",
          options: [
            { label: "VStack", correct: true },
            { label: "ZStack", correct: false },
            { label: "HStack", correct: false },
          ],
        },
      },
      {
        id: "state",
        pathId: "swiftui",
        number: 6,
        title: "الحالة",
        summary: "اجعل واجهتك تتفاعل مع @State.",
        duration: 8,
        explanation: [
          "تخزن @State بيانات تغييرها يعيد عرض واجهة SwiftUI.",
          "يجب تعديل الحالة دائمًا من الـView الذي يملكها.",
        ],
        code: "@State private var completed = false\n\nButton(completed ? \"تم\" : \"إكمال\") {\n    completed.toggle()\n}",
        quiz: {
          question: "ما الخاصية التي تجعل واجهة SwiftUI تتحدث عند تغيير قيمة؟",
          options: [
            { label: "@State", correct: true },
            { label: "@Static", correct: false },
            { label: "@Screen", correct: false },
          ],
        },
      },
    ],
  },
  {
    id: "advanced",
    title: "المستوى المتقدم",
    subtitle: "أنماط برمجية قوية",
    color: "#F59E0B",
    lessons: [
      {
        id: "optionals",
        pathId: "advanced",
        number: 7,
        title: "القيم الاختيارية",
        summary: "تعامل بأمان مع القيم التي قد تكون فارغة.",
        duration: 7,
        explanation: [
          "Optional تعني أن القيمة قد تكون من نوع معين أو قد تكون nil.",
          "استخدم if let أو guard للحماية قبل استخدام القيمة.",
        ],
        code: "let name: String? = \"ليلى\"\nif let name {\n    print(name)\n}",
        quiz: {
          question: "ما الحزمة التي تحمي قيمة optional؟",
          options: [
            { label: "if let", correct: true },
            { label: "try catch", correct: false },
            { label: "switch let", correct: false },
          ],
        },
      },
      {
        id: "async",
        pathId: "advanced",
        number: 8,
        title: "async وawait",
        summary: "نفّذ مهام غير متزامنة بوضوح.",
        duration: 9,
        explanation: [
          "المهام async قد تنتظر العمل من دون تجميد التطبيق.",
          "استدعِها باستخدام await داخل سياق async.",
        ],
        code: "func loadLessons() async throws -> [String] {\n    try await network.fetchLessons()\n}\n\nTask {\n    let lessons = try await loadLessons()\n}",
        quiz: {
          question: "أي كلمة تنتظر نتيجة async؟",
          options: [
            { label: "await", correct: true },
            { label: "wait", correct: false },
            { label: "delay", correct: false },
          ],
        },
      },
    ],
  },
];

export const allLessons = courses.flatMap((path) => path.lessons);
