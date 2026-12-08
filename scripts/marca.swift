// Logotipos e fotos de quem avaliou, tirados de imagens que ela publicou (não há vetor: ver cliente/LEIA-ME.md).
//   swift scripts/marca.swift logo-clara  entrada saida.png x y w h escala   marca escura em fundo claro -> máscara preta com alfa
//   swift scripts/marca.swift logo-escura entrada saida.png x y w h escala   marca clara em fundo escuro -> cores originais com alfa
//   swift scripts/marca.swift avatar      print.jpg saida.png                foto do perfil no print de uma avaliação do Google
import CoreGraphics
import Foundation
import ImageIO
import UniformTypeIdentifiers

let a = CommandLine.arguments
func falha(_ m: String) -> Never { FileHandle.standardError.write((m + "\n").data(using: .utf8)!); exit(1) }

// recorte da imagem em RGBA de 8 bits, ampliado por `escala` com interpolação alta
func pixels(_ caminho: String, _ r: CGRect?, _ escala: CGFloat) -> (px: [UInt8], w: Int, h: Int) {
  guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: caminho) as CFURL, nil),
        var img = CGImageSourceCreateImageAtIndex(src, 0, nil) else { falha("não abri \(caminho)") }
  if let r, let c = img.cropping(to: r) { img = c }
  let w = Int(CGFloat(img.width) * escala), h = Int(CGFloat(img.height) * escala)
  var px = [UInt8](repeating: 0, count: w * h * 4)
  let ctx = CGContext(data: &px, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4,
                      space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
  ctx.interpolationQuality = .high
  ctx.draw(img, in: CGRect(x: 0, y: 0, width: w, height: h))
  return (px, w, h)
}

func grava(_ px: [UInt8], _ w: Int, _ h: Int, _ caminho: String) {
  var px = px
  // alfa não pré-multiplicado: a cor de cada ponto fica inteira e só a opacidade varia
  let ctx = CGContext(data: &px, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4,
                      space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
  guard let dst = CGImageDestinationCreateWithURL(URL(fileURLWithPath: caminho) as CFURL, UTType.png.identifier as CFString, 1, nil),
        let img = ctx.makeImage() else { falha("não gravei \(caminho)") }
  CGImageDestinationAddImage(dst, img, nil)
  CGImageDestinationFinalize(dst)
}

func degrau(_ lo: Double, _ hi: Double, _ x: Double) -> Double {
  let t = min(max((x - lo) / (hi - lo), 0), 1)
  return t * t * (3 - 2 * t)
}

switch a.count > 1 ? a[1] : "" {
case "logo-clara", "logo-escura":
  guard a.count == 9, let x = Double(a[4]), let y = Double(a[5]), let w = Double(a[6]), let h = Double(a[7]), let e = Double(a[8]) else { falha("argumentos") }
  var (px, pw, ph) = pixels(a[2], CGRect(x: x, y: y, width: w, height: h), e)
  let fundo = (Double(px[0]), Double(px[1]), Double(px[2]))  // canto de cima à esquerda do recorte
  for i in stride(from: 0, to: px.count, by: 4) {
    let r = Double(px[i]), g = Double(px[i + 1]), b = Double(px[i + 2])
    var alfa: Double
    if a[1] == "logo-clara" {
      // quanto o ponto é mais escuro que o fundo; o que é quase preto é a interface do Instagram, não a marca
      alfa = degrau(0.05, 0.13, max(fundo.0 - r, fundo.1 - g, fundo.2 - b) / 255)
      if max(r, g, b) < 70 { alfa = 0 }
      px[i] = 0; px[i + 1] = 0; px[i + 2] = 0
    } else {
      alfa = min(max((max(r, g, b) / 255 - 0.08) / 0.67, 0), 1)
      if alfa > 0 { for c in 0..<3 { px[i + c] = UInt8(min(Double(px[i + c]) / alfa, 255)) } }
    }
    // pré-multiplica para o CoreGraphics gravar
    for c in 0..<3 { px[i + c] = UInt8(Double(px[i + c]) * alfa) }
    px[i + 3] = UInt8(alfa * 255)
  }
  grava(px, pw, ph, a[3])

case "avatar":
  guard a.count == 4 else { falha("argumentos") }
  let (px, w, h) = pixels(a[2], nil, 1)
  func branco(_ x: Int, _ y: Int) -> Bool { let i = (y * w + x) * 4; return min(px[i], px[i + 1], px[i + 2]) > 235 }
  // o cartão branco da avaliação sobre o fundo escuro do post
  let linhas = (0..<h).filter { y in (0..<w).reduce(0) { $0 + (branco($1, y) ? 1 : 0) } > w * 3 / 10 }
  guard let topo = linhas.first, let base = linhas.last else { falha("sem cartão em \(a[2])") }
  let colunas = (0..<w).filter { x in (topo...base).reduce(0) { $0 + (branco(x, $1) ? 1 : 0) } > (base - topo) / 2 }
  guard let esq = colunas.first, let dir = colunas.last else { falha("sem cartão em \(a[2])") }
  let lc = Double(dir - esq)
  // a foto fica no cabeçalho do cartão, entre a seta de voltar e o nome
  var x0 = w, x1 = 0, y0 = h, y1 = 0
  for y in topo..<(topo + Int(lc * 0.11)) {
    for x in (esq + Int(lc * 0.095))..<(esq + Int(lc * 0.205)) where !branco(x, y) {
      x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y)
    }
  }
  guard x1 > x0, y1 > y0 else { falha("sem foto em \(a[2])") }
  let lado = max(x1 - x0, y1 - y0) + 3
  let r = CGRect(x: (x0 + x1 - lado) / 2, y: (y0 + y1 - lado) / 2, width: lado, height: lado)
  let (rpx, rw, rh) = pixels(a[2], r, 1)
  var saida = rpx
  for i in stride(from: 3, to: saida.count, by: 4) { saida[i] = 255 }
  grava(saida, rw, rh, a[3])

default:
  falha("uso: swift scripts/marca.swift logo-clara|logo-escura|avatar ...")
}
