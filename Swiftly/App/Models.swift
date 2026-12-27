import SwiftUI

struct QuizOption: Identifiable {
    let id = UUID()
    let label: String
    let correct: Bool
}

struct Lesson: Identifiable {
    let id: String
    let pathId: String
    let number: Int
    let title: String
    let summary: String
    let duration: Int
    let paragraphs: [String]
    let code: String
    let question: String
    let options: [QuizOption]
}

struct CoursePath: Identifiable {
    let id: String
    let title: String
    let subtitle: String
    let color: String
    let lessons: [Lesson]
}

let courses: [CoursePath] = [
    CoursePath(
        id: "beginner",
        title: "البداية",
        subtitle: "أساسيات من الصفر",
        color: "2A6EF1",
        lessons: [
            Lesson(id: "variables", pathId: "beginner", number: 1, title: "المتغيرات والثوابت", summary: "تعرّف على let وvar وكيف تختار المناسب.", duration: 4, paragraphs: ["المتغيرات تخزن قيمة قد تتغير لاحقًا، بينما الثوابت تخزن قيمة ثابتة.", "استخدم let للثابت وvar عندما تحتاج تغييرًا."], code: "let appName = \"Swiftly\"\nvar lessonsDone = 0\nlessonsDone += 1", question: "أي كلمة تنشئ ثابتًا في Swift؟", options: [QuizOption(label: "let", correct: true), QuizOption(label: "var", correct: false), QuizOption(label: "const", correct: false)])
        ]
    ),
    CoursePath(
        id: "basics",
        title: "أساسيات Swift",
        subtitle: "الشروط والدوال والمجموعات",
        color: "10A37F",
        lessons: [
            Lesson(id: "conditions", pathId: "basics", number: 2, title: "الشروط", summary: "اتخذ قرارًا باستخدام if وelse.", duration: 5, paragraphs: ["تُنفذ الشروط كتلة كود فقط عندما تكون قيمة منطقية صحيحة.", "يمكن ربط أكثر من شرط بأداة else if."], code: "let score = 80\nif score >= 70 {\n    print(\"نجحت!\")\n} else {\n    print(\"حاول مرة أخرى\")\n}", question: "ما كلمة الشرط البديل في Swift؟", options: [QuizOption(label: "else", correct: true), QuizOption(label: "otherwise", correct: false), QuizOption(label: "elif", correct: false)]),
            Lesson(id: "functions", pathId: "basics", number: 3, title: "الدوال", summary: "حوّل الكود المتكرر إلى دوال قابلة لإعادة الاستخدام.", duration: 6, paragraphs: ["الدالة تجمع خطوات لها اسم ومعاملات اختيارية.", "استخدم return لإرجاع نتيجة إلى مكان استدعاء الدالة."], code: "func greet(name: String) -> String {\n    return \"مرحبًا، \\(name)!\"\n}", question: "أي كلمة ترجع قيمة من دالة؟", options: [QuizOption(label: "return", correct: true), QuizOption(label: "give", correct: false), QuizOption(label: "output", correct: false)])
        ]
    ),
    CoursePath(
        id: "swiftui",
        title: "SwiftUI",
        subtitle: "واجهات Apple الحديثة",
        color: "7C5CFC",
        lessons: [
            Lesson(id: "views", pathId: "swiftui", number: 4, title: "العروض والمكدسات", summary: "ابنِ واجهة من Views وStacks.", duration: 7, paragraphs: ["كل عنصر واجهة في SwiftUI هو View يصف شكله وسلوكه.", "تضع Views داخل VStack وHStack لتكوين تخطيطات."], code: "VStack(alignment: .leading) {\n    Text(\"Swiftly\")\n    Text(\"تعلّم وتقدّم\")\n}", question: "ما الـView المناسب لترتيب العناصر عموديًا؟", options: [QuizOption(label: "VStack", correct: true), QuizOption(label: "ZStack", correct: false), QuizOption(label: "HStack", correct: false)])
        ]
    ),
    CoursePath(
        id: "advanced",
        title: "المستوى المتقدم",
        subtitle: "أنماط برمجية قوية",
        color: "F59E0B",
        lessons: [
            Lesson(id: "optionals", pathId: "advanced", number: 5, title: "القيم الاختيارية", summary: "تعامل بأمان مع القيم التي قد تكون فارغة.", duration: 7, paragraphs: ["Optional تعني أن القيمة قد تكون من نوع معين أو قد تكون nil.", "استخدم if let أو guard للحماية قبل استخدام القيمة."], code: "let name: String? = \"ليلى\"\nif let name {\n    print(name)\n}", question: "ما الحزمة التي تحمي قيمة optional؟", options: [QuizOption(label: "if let", correct: true), QuizOption(label: "try catch", correct: false), QuizOption(label: "switch let", correct: false)])
        ]
    )
]

var allLessons: [Lesson] {
    courses.flatMap(\.lessons)
}

extension Color {
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var value: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&value)
        self.init(.sRGB, red: Double((value >> 16) & 255) / 255, green: Double((value >> 8) & 255) / 255, blue: Double(value & 255) / 255, opacity: 1)
    }
}
