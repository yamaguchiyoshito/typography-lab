import AppKit

if CommandLine.arguments.contains("--player") { Check.player() }

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()
