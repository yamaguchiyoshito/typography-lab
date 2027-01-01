import SwiftUI

@main struct TheaterApp: App {
    var body: some Scene {
        WindowGroup {
            WallView().ignoresSafeArea().background(.black).statusBarHidden().persistentSystemOverlays(.hidden)
        }
    }
}

private struct WallView: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> Wall { Wall() }
    func updateUIViewController(_ wall: Wall, context: Context) {}
}
