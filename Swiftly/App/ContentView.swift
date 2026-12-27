import SwiftUI

struct ContentView: View {
    var body: some View {
        TabView {
            HomeView()
                .tabItem {
                    Label("تعلم", systemImage: "book")
                }
            PathsView()
                .tabItem {
                    Label("المسارات", systemImage: "square.grid.2x2")
                }
            ProgressScreen()
                .tabItem {
                    Label("التقدم", systemImage: "chart.bar")
                }
        }
        .tint(Color(hex: "2A6EF1"))
    }
}
