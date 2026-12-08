// Recorta a pessoa do fundo (máscara do Vision, macOS 14+) e grava PNG com transparência.
// Uso: swift scripts/recorte.swift entrada.jpg saida.png
import Vision
import CoreImage

let a = CommandLine.arguments
guard a.count == 3, let ci = CIImage(contentsOf: URL(fileURLWithPath: a[1]), options: [.applyOrientationProperty: true]) else {
  fatalError("uso: swift recorte.swift entrada.jpg saida.png")
}
let handler = VNImageRequestHandler(ciImage: ci)
let req = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([req])
guard let res = req.results?.first else { fatalError("o Vision não achou uma pessoa na foto") }
let buf = try res.generateMaskedImage(ofInstances: res.allInstances, from: handler, croppedToInstancesExtent: false)
try CIContext().writePNGRepresentation(of: CIImage(cvPixelBuffer: buf), to: URL(fileURLWithPath: a[2]),
                                       format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
