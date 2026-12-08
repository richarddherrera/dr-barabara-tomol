#!/bin/zsh
# Fotos da Dra. Bárbara Tombol tiradas do Instagram dela (@drabarbaratombol): só recorte, tamanhos para a web e WebP q 80
# sem metadados. Nada de filtro, pele ou cor.
# Uso: zsh scripts/fotos.sh   (lê cliente/fotos/instagram/*, grava public/barbara/*)
set -euo pipefail
cd "${0:A:h}/.."
src=cliente/fotos/instagram out=public/barbara tmp=$(mktemp -d)
mkdir -p "$out"
trap 'rm -rf "$tmp"' EXIT

# $1 original, $2 nome de saída, $3 filtro do ffmpeg antes de reduzir ("null" = nenhum), $4... larguras (nunca amplia)
gera() {
  local f=$1 name=$2 vf=$3; shift 3
  for w in "$@"; do
    ffmpeg -loglevel error -y -i "$f" -vf "$vf,scale='min($w,iw)':-2" "$tmp/$name-$w.png"
    cwebp -quiet -q 80 -alpha_q 90 -m 6 -sharp_yuv -metadata none "$tmp/$name-$w.png" -o "$out/$name-$w.webp"
  done
  echo "ok  $name"
}

# abertura: ensaio de vestido vermelho, só ela (sem o fundo do estúdio; a página dá o nicho creme em arco)
swift scripts/recorte.swift $src/DgctugFpSzJ-3.jpg "$tmp/recorte.png"
gera "$tmp/recorte.png" retrato-recorte null 800 1400
# prévia do link (WhatsApp, redes): 1200×630 em JPEG, ela no centro sobre o creme do site
ffmpeg -loglevel error -y -f lavfi -i "color=c=0xf4efe5:s=1200x630" -i "$tmp/recorte.png" \
  -filter_complex "[1]scale=-2:620[r];[0][r]overlay=(W-w)/2:H-h:format=auto,format=yuvj420p" -frames:v 1 -q:v 3 public/previa.jpg
# ela no Círculo da Ascensão (23/08/2026), a única das três fotos sem terceiros reconhecíveis
gera $src/DcbnU2bFRUS-2.jpg circulo null 800 1400
# clínica nova: quadros do vídeo de 11/07/2026 (720 px é o que o vídeo tem)
gera $src/DarD6XSRudb-q07.jpg clinica-nicho null 720
gera $src/DarD6XSRudb-q09.jpg clinica-espera null 720
gera $src/DarD6XSRudb-q13.jpg clinica-sala null 720
gera $src/DarD6XSRudb-q03.jpg clinica-balcao null 720
gera $src/DarD6XSRudb-q25.jpg clinica-cadeira null 720
# casos publicados por ela (antes à esquerda, depois à direita na mesma imagem)
n=0
for id in Db3q4LiTbzh DfDNuLjGK72 DW2KMxbmLNb Dfh6CA6TE3Y; do
  n=$((n+1))
  gera $src/$id-1.jpg caso-$n null 800 1400
done


# logotipos e fotos de quem avaliou (scripts/marca.swift). Não há vetor: o monograma sai do recorte da foto do perfil
# (248 px, ampliado 4x e virado máscara, a cor vem do CSS) e a logo do Círculo sai do telão do evento.
swiftc -O scripts/marca.swift -o "$tmp/marca"
"$tmp/marca" logo-clara cliente/logos/monograma-recorte-do-perfil.png "$out/monograma.png" 3 4 193 219 2
"$tmp/marca" logo-escura $src/DcbnU2bFRUS-4.jpg "$tmp/circulo.png" 1570 1485 520 565 1
cwebp -quiet -q 90 -alpha_q 100 -m 6 -metadata none "$tmp/circulo.png" -o "$out/circulo-logo.webp"
ffmpeg -loglevel error -y -i cliente/logos/clinica-perfil-150.jpg -vf scale=96:96 public/favicon.png
echo "ok  logotipos"
# a foto de cada pessoa como aparece na avaliação dela no Google (prints 2 a 16, na ordem de AVALIACOES em src/App.tsx)
for n in {2..16}; do
  "$tmp/marca" avatar $src/DcyzbpPFSeq-$n.jpg "$tmp/av.png"
  cwebp -quiet -q 82 -m 6 -metadata none "$tmp/av.png" -o "$out/avaliacao-$((n-1)).webp"
done
echo "ok  avaliacoes"
