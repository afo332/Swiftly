import Foundation
import Combine

final class ProgressStore: ObservableObject {
    @Published private(set) var completedIDs: Set<String>

    private let storageKey = "swiftly.completedLessons"

    init() {
        let saved = UserDefaults.standard.stringArray(forKey: storageKey) ?? []
        completedIDs = Set(saved)
    }

    func complete(_ lessonID: String) {
        completedIDs.insert(lessonID)
        save()
    }

    func reset() {
        completedIDs.removeAll()
        UserDefaults.standard.removeObject(forKey: storageKey)
    }

    private func save() {
        UserDefaults.standard.set(Array(completedIDs), forKey: storageKey)
    }

    var nextLesson: Lesson {
        allLessons.first { !completedIDs.contains($0.id) } ?? allLessons[0]
    }
}
