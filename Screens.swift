import SwiftUI

private let appBackground = Color(hex: "F7F9FC")

struct HomeView: View {
    @EnvironmentObject var progress: ProgressStore

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .trailing, spacing: 16) {
                    VStack(alignment: .trailing, spacing: 4) {
                        Text("صباح الخير 👋")
                            .foregroundStyle(.secondary)
                        Text("واصل رحلة Swift")
                            .font(.system(size: 30, weight: .bold))
                    }

                    let percent = allLessons.isEmpty ? 0 : Int(Double(progress.completedIDs.count) / Double(allLessons.count) * 100)
                    VStack(alignment: .trailing, spacing: 12) {
                        HStack {
                            ZStack {
                                Circle().fill(Color.white.opacity(0.12)).frame(width: 58, height: 58)
                                Image(systemName: "flame.fill").foregroundStyle(.yellow).font(.title2)
                            }
                            Spacer()
                            VStack(alignment: .trailing) {
                                Text("تقدمك العام").foregroundStyle(.white.opacity(0.7))
                                Text("\(percent)%").font(.system(size: 32, weight: .bold)).foregroundStyle(.white)
                            }
                        }
                        SwiftUI.ProgressView(value: Double(percent), total: 100)
                            .tint(.white)
                        Text("أكملت \(progress.completedIDs.count) من \(allLessons.count) درسًا")
                            .font(.caption).foregroundStyle(.white.opacity(0.75))
                    }
                    .padding(20)
                    .background(Color(hex: "17233B"))
                    .clipShape(RoundedRectangle(cornerRadius: 24))

                    Text("درس اليوم").font(.title3.bold()).frame(maxWidth: .infinity, alignment: .trailing)
                    NavigationLink(destination: LessonView(lesson: progress.nextLesson)) {
                        LessonCard(lesson: progress.nextLesson)
                    }
                    .buttonStyle(.plain)

                    Text("مسارات التعلم").font(.title3.bold()).frame(maxWidth: .infinity, alignment: .trailing)
                    ForEach(courses) { path in
                        NavigationLink(destination: PathDetailView(path: path)) {
                            HStack {
                                Image(systemName: "chevron.left").foregroundStyle(.tertiary)
                                Spacer()
                                VStack(alignment: .trailing) {
                                    Text(path.title).font(.headline).foregroundStyle(Color(hex: "17233B"))
                                    Text("\(path.lessons.filter { progress.completedIDs.contains($0.id) }.count)/\(path.lessons.count) دروس").font(.caption).foregroundStyle(.secondary)
                                }
                                ZStack {
                                    RoundedRectangle(cornerRadius: 14).fill(Color(hex: path.color).opacity(0.12)).frame(width: 44, height: 44)
                                    Image(systemName: "square.stack.3d.up").foregroundStyle(Color(hex: path.color))
                                }
                            }
                            .padding(16)
                            .background(.white)
                            .clipShape(RoundedRectangle(cornerRadius: 18))
                            .overlay(RoundedRectangle(cornerRadius: 18).stroke(Color(hex: "EDF1F6")))
                        }
                        .buttonStyle(.plain)
                    }
                }
                .environment(\.layoutDirection, .rightToLeft)
                .padding(.horizontal, 20)
                .padding(.bottom, 30)
            }
            .background(appBackground)
            .navigationBarTitleDisplayMode(.inline)
        }
    }
}

struct LessonCard: View {
    let lesson: Lesson

    var body: some View {
        VStack(alignment: .trailing, spacing: 14) {
            HStack {
                ZStack {
                    Circle().fill(Color(hex: "EAF1FF")).frame(width: 52, height: 52)
                    Text("\(lesson.number)").font(.headline).foregroundStyle(Color(hex: "2A6EF1"))
                }
                VStack(alignment: .trailing) {
                    Text(lesson.title).font(.headline).foregroundStyle(Color(hex: "17233B"))
                    Text(lesson.summary).font(.caption).foregroundStyle(.secondary)
                }
                Spacer()
            }
            Divider()
            HStack {
                Label("ابدأ الدرس", systemImage: "arrow.left").foregroundStyle(Color(hex: "2A6EF1")).bold()
                Spacer()
                Label("\(lesson.duration) دقائق", systemImage: "clock").foregroundStyle(.secondary)
            }
            .font(.caption)
        }
        .padding(18)
        .background(.white)
        .clipShape(RoundedRectangle(cornerRadius: 22))
        .overlay(RoundedRectangle(cornerRadius: 22).stroke(Color(hex: "EDF1F6")))
    }
}

struct PathsView: View {
    @EnvironmentObject var progress: ProgressStore

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 14) {
                    ForEach(courses) { path in
                        NavigationLink(destination: PathDetailView(path: path)) {
                            PathCard(path: path)
                        }
                        .buttonStyle(.plain)
                    }
                }
                .environment(\.layoutDirection, .rightToLeft)
                .padding(.horizontal, 20)
                .padding(.bottom, 30)
            }
            .background(appBackground)
            .navigationTitle("المسارات")
        }
    }
}

struct PathCard: View {
    @EnvironmentObject var progress: ProgressStore
    let path: CoursePath

    var body: some View {
        let done = path.lessons.filter { progress.completedIDs.contains($0.id) }.count
        let percent = Double(done) / Double(max(path.lessons.count, 1))
        VStack(alignment: .trailing, spacing: 12) {
            HStack {
                ZStack {
                    RoundedRectangle(cornerRadius: 16).fill(Color(hex: path.color).opacity(0.12)).frame(width: 48, height: 48)
                    Image(systemName: "square.stack.3d.up").foregroundStyle(Color(hex: path.color))
                }
                VStack(alignment: .trailing) {
                    Text(path.title).font(.headline)
                    Text(path.subtitle).font(.caption).foregroundStyle(.secondary)
                }
                Spacer()
                Text("\(Int(percent * 100))%").foregroundStyle(Color(hex: path.color)).bold()
            }
            SwiftUI.ProgressView(value: percent)
                .tint(Color(hex: path.color))
        }
        .padding(18)
        .background(.white)
        .clipShape(RoundedRectangle(cornerRadius: 22))
        .overlay(RoundedRectangle(cornerRadius: 22).stroke(Color(hex: "EDF1F6")))
    }
}

struct PathDetailView: View {
    @EnvironmentObject var progress: ProgressStore
    let path: CoursePath

    var body: some View {
        ScrollView {
            VStack(alignment: .trailing, spacing: 12) {
                ForEach(path.lessons) { lesson in
                    NavigationLink(destination: LessonView(lesson: lesson)) {
                        HStack {
                            Image(systemName: "chevron.left").foregroundStyle(.tertiary)
                            Spacer()
                            VStack(alignment: .trailing) {
                                Text(lesson.title).font(.headline)
                                Text("\(lesson.duration) دقائق").font(.caption).foregroundStyle(.secondary)
                            }
                            ZStack {
                                Circle().fill(progress.completedIDs.contains(lesson.id) ? Color(hex: "DCF5EA") : Color(hex: "F2F4F7")).frame(width: 32, height: 32)
                                Image(systemName: progress.completedIDs.contains(lesson.id) ? "checkmark" : "book")
                                    .foregroundStyle(progress.completedIDs.contains(lesson.id) ? Color(hex: "10A37F") : .secondary)
                            }
                        }
                        .padding(14)
                        .background(.white)
                        .clipShape(RoundedRectangle(cornerRadius: 16))
                    }
                    .buttonStyle(.plain)
                }
            }
            .environment(\.layoutDirection, .rightToLeft)
            .padding(20)
        }
        .background(appBackground)
        .navigationTitle(path.title)
    }
}

struct ProgressScreen: View {
    @EnvironmentObject var progress: ProgressStore
    @State private var showResetConfirmation = false

    private var percent: Int {
        allLessons.isEmpty ? 0 : Int(Double(progress.completedIDs.count) / Double(allLessons.count) * 100)
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .trailing, spacing: 16) {
                    VStack(alignment: .trailing, spacing: 14) {
                        Text("الإحصائيات").font(.headline)
                        HStack(spacing: 12) {
                            StatView(value: "\(progress.completedIDs.count)", title: "درس مكتمل", color: "2A6EF1")
                            Divider()
                            StatView(value: "\(percent)%", title: "نسبة الإنجاز", color: "10A37F")
                            Divider()
                            StatView(value: "\(courses.count)", title: "مسارات", color: "F59E0B")
                        }
                    }
                    .padding(20)
                    .background(.white)
                    .clipShape(RoundedRectangle(cornerRadius: 22))

                    Text("الإنجازات").font(.title3.bold()).frame(maxWidth: .infinity, alignment: .trailing)
                    AchievementRow(title: "أول خطوة", detail: "أكمل درسًا واحدًا", icon: "flag", unlocked: progress.completedIDs.count >= 1)
                    AchievementRow(title: "راكب الدروس", detail: "أكمل 3 دروس", icon: "paperplane", unlocked: progress.completedIDs.count >= 3)
                    AchievementRow(title: "مطور Swift", detail: "أكمل كل الدروس", icon: "trophy", unlocked: progress.completedIDs.count == allLessons.count)

                    Button(role: .destructive) {
                        showResetConfirmation = true
                    } label: {
                        Text("إعادة ضبط التقدم").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.bordered)
                    .tint(.red)
                    .confirmationDialog("إعادة ضبط التقدم؟", isPresented: $showResetConfirmation) {
                        Button("إعادة الضبط", role: .destructive) {
                            progress.reset()
                        }
                    }
                }
                .environment(\.layoutDirection, .rightToLeft)
                .padding(.horizontal, 20)
                .padding(.bottom, 30)
            }
            .background(appBackground)
            .navigationTitle("تقدمي")
        }
    }
}

private struct StatView: View {
    let value: String
    let title: String
    let color: String

    var body: some View {
        VStack(alignment: .trailing) {
            Text(value).font(.title2.bold()).foregroundStyle(Color(hex: color))
            Text(title).font(.caption).foregroundStyle(.secondary)
        }
        .frame(maxWidth: .infinity)
    }
}

private struct AchievementRow: View {
    let title: String
    let detail: String
    let icon: String
    let unlocked: Bool

    var body: some View {
        HStack {
            if unlocked {
                Image(systemName: "checkmark.circle.fill").foregroundStyle(Color(hex: "10A37F"))
            }
            Spacer()
            VStack(alignment: .trailing) {
                Text(title).font(.headline)
                Text(detail).font(.caption).foregroundStyle(.secondary)
            }
            ZStack {
                Circle().fill(unlocked ? Color(hex: "FFF1CF") : Color(hex: "F1F3F6")).frame(width: 48, height: 48)
                Image(systemName: icon).foregroundStyle(unlocked ? Color(hex: "F59E0B") : .secondary)
            }
        }
        .padding(16)
        .background(.white)
        .clipShape(RoundedRectangle(cornerRadius: 18))
        .opacity(unlocked ? 1 : 0.55)
    }
}

struct LessonView: View {
    @EnvironmentObject var progress: ProgressStore
    let lesson: Lesson
    @State private var selectedIndex: Int?
    @State private var finished = false

    var body: some View {
        ScrollView {
            VStack(alignment: .trailing, spacing: 16) {
                Text(lesson.title).font(.system(size: 29, weight: .bold))
                Label("\(lesson.duration) دقائق", systemImage: "clock").foregroundStyle(.secondary)

                VStack(alignment: .trailing, spacing: 10) {
                    ForEach(lesson.paragraphs, id: \.self) { paragraph in
                        Text(paragraph).font(.body).lineSpacing(5)
                    }
                }
                .padding(18)
                .frame(maxWidth: .infinity, alignment: .trailing)
                .background(.white)
                .clipShape(RoundedRectangle(cornerRadius: 20))

                VStack(alignment: .leading, spacing: 10) {
                    HStack {
                        Text("مثال Swift").font(.caption.bold()).foregroundStyle(.white.opacity(0.7))
                        Spacer()
                        Image(systemName: "chevron.left.forwardslash.chevron.right").foregroundStyle(Color(hex: "82A8FF"))
                    }
                    Text(lesson.code)
                        .font(.system(.caption, design: .monospaced))
                        .foregroundStyle(.white)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .textSelection(.enabled)
                }
                .environment(\.layoutDirection, .leftToRight)
                .padding(18)
                .background(Color(hex: "17233B"))
                .clipShape(RoundedRectangle(cornerRadius: 18))

                Text("اختبر فهمك").font(.title3.bold())
                VStack(alignment: .trailing, spacing: 8) {
                    Text(lesson.question).font(.headline)
                    ForEach(Array(lesson.options.enumerated()), id: \.offset) { index, option in
                        let isSelected = selectedIndex == index
                        Button {
                            selectedIndex = index
                        } label: {
                            HStack {
                                Text(option.label).font(.subheadline.bold())
                                Spacer()
                                if isSelected {
                                    Image(systemName: option.correct ? "checkmark.circle.fill" : "xmark.circle.fill")
                                        .foregroundStyle(option.correct ? Color(hex: "10A37F") : Color(hex: "DC6868"))
                                }
                            }
                            .padding(.horizontal, 14)
                            .frame(height: 52)
                            .background(isSelected ? (option.correct ? Color(hex: "F0FBF6") : Color(hex: "FFF5F5")) : .white)
                            .clipShape(RoundedRectangle(cornerRadius: 14))
                            .overlay(
                                RoundedRectangle(cornerRadius: 14)
                                    .stroke(isSelected ? (option.correct ? Color(hex: "63CFA1") : Color(hex: "F0A0A0")) : Color(hex: "EDF1F6"))
                            )
                        }
                        .buttonStyle(.plain)
                    }
                }
                .padding(18)
                .background(.white)
                .clipShape(RoundedRectangle(cornerRadius: 20))

                if let selectedIndex, lesson.options[selectedIndex].correct {
                    Button {
                        progress.complete(lesson.id)
                        finished = true
                    } label: {
                        Label(progress.completedIDs.contains(lesson.id) || finished ? "تم إكمال الدرس" : "إكمال الدرس",
                              systemImage: progress.completedIDs.contains(lesson.id) || finished ? "checkmark.circle.fill" : "arrow.left")
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(progress.completedIDs.contains(lesson.id) || finished ? Color(hex: "10A37F") : Color(hex: "2A6EF1"))
                    .controlSize(.large)
                }
            }
            .environment(\.layoutDirection, .rightToLeft)
            .padding(.horizontal, 20)
            .padding(.bottom, 40)
        }
        .background(appBackground)
        .navigationTitle("الدرس \(lesson.number)")
        .navigationBarTitleDisplayMode(.inline)
    }
}
