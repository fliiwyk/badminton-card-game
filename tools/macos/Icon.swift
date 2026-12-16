import AppKit

// Reuse the shuttle and card silhouettes from the game's own tab icon.
let source = try String(contentsOfFile: CommandLine.arguments[1], encoding: .utf8)
guard let begin = source.range(of: "<g transform="), let end = source.range(of: "</svg>") else {
    fatalError("Pictogramme du volant introuvable")
}
let emblem = source[begin.lowerBound..<end.lowerBound]
let artwork = """
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
<defs>
 <linearGradient id="frame" x1="0" x2="0.3" y1="0" y2="1">
 <stop stop-color="#f0e2ff"/><stop offset="0.23" stop-color="#b39aef"/>
 <stop offset="0.52" stop-color="#6f51af"/><stop offset="1" stop-color="#392468"/></linearGradient>
 <linearGradient id="stock" x1="0.15" x2="0.68" y1="0" y2="1">
 <stop stop-color="#7042bd"/><stop offset="0.53" stop-color="#3d226e"/>
 <stop offset="1" stop-color="#221340"/></linearGradient>
</defs>
<rect x="100" y="106" width="824" height="824" rx="188" fill="#221638"/>
<rect x="100" y="97" width="824" height="824" rx="188" fill="url(#frame)"/>
<rect x="109" y="106" width="806" height="804" rx="180" fill="url(#stock)"/>
<rect x="136" y="133" width="752" height="750" rx="156" fill="none" stroke="#cec0ff" stroke-width="5" opacity=".53"/>
<g transform="translate(462 546) scale(4.35)">\(emblem)</g>
</svg>
"""
guard let image = NSImage(data: Data(artwork.utf8)) else { fatalError("Icône illisible") }
let folder = URL(fileURLWithPath: CommandLine.arguments[2], isDirectory: true)
for points in [16, 32, 128, 256, 512] {
    for scale in [1, 2] {
        let n = points * scale
        let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: n, pixelsHigh: n,
            bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
            colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: bitmap)
        NSGraphicsContext.current?.imageInterpolation = .high
        image.draw(in: NSRect(x: 0, y: 0, width: n, height: n))
        NSGraphicsContext.restoreGraphicsState()
        let suffix = scale == 1 ? "" : "@2x"
        let file = folder.appendingPathComponent("icon_\(points)x\(points)\(suffix).png")
        try bitmap.representation(using: .png, properties: [:])!.write(to: file)
    }
}
