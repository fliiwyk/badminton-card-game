import AppKit
import WebKit

@MainActor
final class GameApp: NSObject, NSApplicationDelegate, NSWindowDelegate, WKNavigationDelegate, WKUIDelegate {
    private var window: NSWindow!
    private(set) var game: WKWebView!
    private let file = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "Game")
    private let online = URL(string: "https://badmintoncard-arena.companionablesunflower16.chatgpt.site/#en-ligne")!

    func applicationDidFinishLaunching(_ notification: Notification) {
        guard let file else {
            showFailure("Le fichier du jeu est introuvable.")
            return
        }
        let preferences = WKWebViewConfiguration()
        preferences.websiteDataStore = .default()
        preferences.mediaTypesRequiringUserActionForPlayback = []
        preferences.allowsAirPlayForMediaPlayback = false
        let color = NSColor(srgbRed: 0.045, green: 0.026, blue: 0.098, alpha: 1)
        let screen = NSScreen.main ?? NSScreen.screens.first
        let available = screen?.visibleFrame.size ?? NSSize(width: 1280, height: 800)
        let frame = NSRect(x: 0, y: 0, width: min(1440, available.width * 0.93),
                           height: min(900, available.height * 0.93))
        window = NSWindow(contentRect: frame,
                          styleMask: [.titled, .closable, .miniaturizable, .resizable],
                          backing: .buffered, defer: false, screen: screen)
        window.title = "BadmintonCard"
        window.backgroundColor = color
        window.appearance = NSAppearance(named: .darkAqua)
        window.collectionBehavior = [.fullScreenPrimary]
        window.contentMinSize = NSSize(width: 760, height: 490)
        window.isRestorable = false
        window.isReleasedWhenClosed = false
        window.delegate = self
        window.center()
        game = WKWebView(frame: frame, configuration: preferences)
        game.underPageBackgroundColor = color
        game.navigationDelegate = self
        game.uiDelegate = self
        game.allowsBackForwardNavigationGestures = false
        game.allowsMagnification = false
        window.contentView = game
        installMenus()
        window.makeKeyAndOrderFront(nil)
        window.makeFirstResponder(game)
        NSApp.activate(ignoringOtherApps: true)
        game.loadFileURL(file, allowingReadAccessTo: file.deletingLastPathComponent())
        DispatchQueue.main.async { [weak self] in
            guard let window = self?.window, !window.styleMask.contains(.fullScreen) else { return }
            window.toggleFullScreen(nil)
        }
    }

    private func installMenus() {
        let bar = NSMenu()
        let main = NSMenu(title: "BadmintonCard")
        let mainItem = NSMenuItem()
        mainItem.submenu = main
        bar.addItem(mainItem)
        main.addItem(withTitle: "Masquer BadmintonCard", action: #selector(NSApplication.hide(_:)), keyEquivalent: "h")
        main.addItem(.separator())
        main.addItem(withTitle: "Quitter BadmintonCard", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        let view = NSMenu(title: "Présentation")
        let viewItem = NSMenuItem()
        viewItem.submenu = view
        bar.addItem(viewItem)
        let full = view.addItem(withTitle: "Plein écran", action: #selector(NSWindow.toggleFullScreen(_:)), keyEquivalent: "f")
        full.keyEquivalentModifierMask = [.control, .command]
        full.target = window
        let close = view.addItem(withTitle: "Fermer", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")
        close.target = window
        NSApp.mainMenu = bar
    }

    // Only the bundled game may load inside this window. The existing online
    // button uses window.open and goes to the public site in the default browser.
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        let url = action.request.url
        let local = url?.isFileURL == true && url?.standardizedFileURL.path == file?.standardizedFileURL.path
        if url == online && action.targetFrame == nil {
            NSWorkspace.shared.open(online)
        }
        decisionHandler(local ? .allow : .cancel)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if action.request.url == online { NSWorkspace.shared.open(online) }
        return nil
    }

    private func showFailure(_ message: String) {
        let alert = NSAlert()
        alert.messageText = "BadmintonCard"
        alert.informativeText = message
        if file != nil && game != nil { alert.addButton(withTitle: "Relancer le jeu") }
        alert.addButton(withTitle: "Quitter")
        if alert.runModal() == .alertFirstButtonReturn, let file, let game {
            game.loadFileURL(file, allowingReadAccessTo: file.deletingLastPathComponent())
        } else {
            NSApp.terminate(nil)
        }
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        if (error as NSError).code != NSURLErrorCancelled { showFailure("Impossible d’ouvrir le jeu.") }
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        showFailure("Le jeu s’est interrompu.")
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
}

MainActor.assumeIsolated {
    let app = NSApplication.shared
    let delegate = GameApp()
    app.delegate = delegate
    app.setActivationPolicy(.regular)
    withExtendedLifetime(delegate) { app.run() }
}
