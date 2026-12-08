# Design system: Dra. Bárbara Tombol

Fonte da verdade dos tokens: `src/index.css`. Este arquivo explica o porquê de cada um e como usar.

## De onde veio

- **Quem lê:** mulher de 25 a 40 anos, no celular, à noite, vinda do Instagram, decidindo se manda mensagem para marcar avaliação.
- **Voz dela (palavras dos posts):** "realçar sem transformar", "respeito ao que já era lindo", "cada detalhe comunica".
- **A identidade dela é branco e dourado:** monograma BT dourado sobre creme (foto do perfil da clínica), o nome "DRA BÁRBARA TOMBOL" em versal com serifa na parede da recepção, clínica em tons de creme, pedra clara e nichos em arco iluminados. O site segue isso. O vermelho só aparece no vestido do ensaio.
- **O Círculo da Ascensão tem marca própria:** dourado e branco sobre preto. Por isso a seção da mentoria é a única escura do conteúdo.

## Logotipos

| Arquivo | De onde saiu | Como é usado |
| --- | --- | --- |
| `public/barbara/monograma.png` | Recorte da foto do perfil (248 px), ampliado e transformado em máscara por `scripts/marca.swift` | Classe `.monograma`: a forma vem do arquivo e a cor é o degradê `--metal`. Serve até uns 120 px de altura. |
| `public/barbara/circulo-logo.webp` | Telão da primeira edição do evento (foto de 2976 px) | Imagem com transparência, só sobre fundo escuro. |
| `public/favicon.png` | Foto do perfil da clínica (150 px) | Ícone da aba. |

Não há vetor de nenhuma das duas marcas. Quando a cliente mandar, troque os arquivos e apague o trecho de logotipos de `scripts/fotos.sh`. O nome ao lado do monograma é texto (`.assinatura`, Marcellus em versal), não imagem.

## Cor (OKLCH)

| Token | Valor | Papel |
| --- | --- | --- |
| `--branco` | `oklch(0.99 0.004 85)` | Fundo da página e texto sobre escuro. |
| `--creme` | `oklch(0.955 0.014 85)` | O fundo da logo. Seções alternadas (antes e depois, atendimento), cards de avaliação e o nicho da abertura. |
| `--ouro` | `oklch(0.74 0.09 82)` | Botão de agendar, linha da aba ativa, linha e pontos da trilha. Não usar em texto sobre claro (2,25:1). |
| `--ouro-claro` | `oklch(0.87 0.055 86)` | Texto dourado sobre escuro e seleção de texto. |
| `--ouro-escuro` | `oklch(0.5 0.075 75)` | O dourado que serve para texto sobre claro: rótulos do contato, número dos passos, foco. |
| `--tinta` | `oklch(0.25 0.02 65)` | Texto. |
| `--noite` | `oklch(0.17 0.008 65)` | Fundo da mentoria e do rodapé; texto do botão. |
| `--metal` | degradê de `oklch(0.86 0.055 88)` a `oklch(0.6 0.09 75)` | Só no monograma, como no original. |

Contraste medido no navegador (mínimo AA para texto: 4,5:1): tinta sobre branco 15,6:1 e sobre creme 14,1:1; texto de apoio 7,9:1 e 7,1:1; ouro-escuro 5,9:1 e 5,3:1; texto do botão sobre ouro 8,3:1; sobre a noite, branco 18,6:1, apoio 12:1, ouro-claro 12,8:1.

Seções escuras usam a classe `.escura`, que inverte os papéis (`--muted-foreground`, `--border`, `--foco`, `--destaque`).

## Tipografia

Duas famílias, hospedadas no site:

- **Marcellus** (`@fontsource/marcellus`): títulos, letreiro e assinatura. Tem a mesma construção de capitular romana do nome dela na parede da clínica. Só existe em um peso.
- **Jost** (variável): texto, tópicos, botões. É a letra geométrica fina dos posts dela.

| Token | Tamanho | Fonte e peso | Uso |
| --- | --- | --- | --- |
| letreiro | `10.4vw` no celular, `9.6vw` no computador | Marcellus, versal | Nome atrás do retrato e no rodapé. É imagem, não título (`aria-hidden`). |
| `--text-h1` | `clamp(2.5rem, 1.3rem + 4.8vw, 5rem)` | Marcellus 400 | Um por página. |
| `--text-h2` | `clamp(2rem, 1.35rem + 2.8vw, 3.5rem)` | Marcellus 400 | Título de seção. |
| `--text-h3` | `clamp(1.5rem, 1.25rem + 1vw, 2rem)` | Marcellus 400 | Nome do tratamento no painel, etapas da mentoria, número dos passos. |
| `--text-topico` | `clamp(1.25rem, 1.15rem + 0.5vw, 1.4375rem)` | Jost 500 | Tratamento de cada caso, abas, momento do atendimento, dados do contato. |
| `--text-corpo` | `1.125rem`, entrelinha 1,55 | Jost 400 | Texto. |
| `--text-apoio` | `0.9375rem` | Jost 400 ou 500 | Navegação, rótulos, rodapé. |

A hierarquia vem da troca de família (serifa no título, sem serifa no tópico e no texto) e do tamanho; a Marcellus não tem negrito. Regras: `text-wrap: balance` nos títulos, nada de itálico decorativo, nada de versal espaçada acima de título, linha de texto com no máximo ~65 caracteres (`max-w-md`).

## Espaço, raio e camadas

- `--margem: clamp(1.25rem, 4vw, 3rem)` nas laterais; `.caixa` limita a 78rem.
- `--respiro: clamp(4rem, 8vw, 7.5rem)` entre seções.
- Raio: 4 px em botão e etiqueta; 16 px em foto e card. O nicho da abertura é um arco (raio total em cima, reto embaixo), como os da clínica. Nada de pílula.
- Camadas: `--z-cabecalho: 30`, `--z-chamada: 40`. Sem `z-index` solto.
- Quebras de layout: `56rem` (uma coluna abaixo) e `72rem` (os links do menu aparecem).

## Hierarquia: o caminho do olho

Uma ação principal: **Agendar avaliação** (WhatsApp). No computador ela fica no menu fixo; no celular, num botão flutuante que aparece depois da abertura. Nunca os dois ao mesmo tempo.

1. **Abertura.** Ela dentro de um nicho em arco, na frente do nome em letreiro; título, uma frase (o quê, quem, registro, onde) e o botão. A foto termina na borda do arco, que é a moldura.
2. **Antes e depois.** A prova vem antes de qualquer explicação. No celular, carrossel que passa sozinho a 30 px/s, sem fim, e para por 4 s quando a pessoa mexe com o dedo; no computador, grade alinhada. O tratamento é o tópico em cima de cada foto.
3. **Tratamentos.** Lista numerada de 01 a 05 que abre no lugar, com a primeira já aberta; as cinco opções ficam sempre à vista. Cada item aberto mostra o antes e depois daquele tratamento, uma frase dela e o link do WhatsApp com o assunto.
4. **Como é o atendimento.** Cinco momentos numerados em zigue-zague, um de cada lado, que aparecem conforme a rolagem desce; cada um com a foto do lugar da clínica onde acontece e uma linha.
5. **Avaliações no Google.** Cards iguais com o texto, o nome e a foto do perfil como estão no Google.
6. **Mentoria.** Seção escura: primeiro o logotipo do Círculo da Ascensão, o título e a trilha de três etapas; depois a foto.
7. **Contato.** Só as informações: endereço, WhatsApp, Instagram, e-mail, ao lado da foto da recepção com o monograma na parede. Sem título visível e sem botão.
8. **Rodapé.** Monograma, registro, atalhos, créditos das fotos e o nome em letreiro.

## Movimento

Tokens: `--dur-toque: 100ms`, `--dur-hover: 180ms`, `--dur-entrada: 450ms`, `--dur-cena: 800ms`; curva de saída `--ease-saida: cubic-bezier(0.16, 1, 0.3, 1)`. Só `transform`, `opacity` e `clip-path`. As animações ligadas à rolagem são CSS puro (`animation-timeline`), rodam fora da thread do JavaScript e, onde o navegador não suporta, o conteúdo aparece pronto.

| Movimento | Onde | Para quê | Princípio da Disney |
| --- | --- | --- | --- |
| Texto sobe 12 px em 450 ms, 80 ms entre linhas | Título, frase e botão da abertura | Ler em menos de meio segundo | Tempo; entrada e saída suaves |
| Letreiro sobe e retrato assenta (800 a 900 ms) | Abertura | O movimento com personalidade fica na imagem | Encenação; ação secundária |
| Letreiro desce mais devagar que o retrato | Abertura, ao rolar | Profundidade: ela na frente, o nome atrás | Sobreposição de ações |
| O "depois" se descobre conforme a foto entra | Antes e depois | Mostra a transformação na ordem em que aconteceu | Antecipação; encenação |
| O item abre pela altura em 380 ms e o + gira até virar ×; no hover o nome anda 6 px | Tratamentos | Mostrar o que abriu sem tirar a pessoa do lugar | Entrada e saída suaves; ação secundária |
| Cada momento chega do seu lado (esquerda ou direita) conforme entra na tela; no computador uma linha dourada no meio acompanha a leitura | Atendimento | Contar a visita na ordem, enquanto se rola | Encenação; continuidade |
| A foto anda mais devagar que a moldura (12% de folga) | Todas as fotos que ampliam | Profundidade durante a rolagem | Sobreposição de ações |
| O nicho da abertura sobe mais rápido que o texto; a foto da recepção e o logotipo do Círculo flutuam; o nome do rodapé sobe até assentar | Abertura, mentoria, contato, rodapé | Camadas em velocidades diferentes | Sobreposição de ações |
| Carrossel a 30 px/s, para ao toque | Antes e depois, no celular | Mostrar que há mais casos sem pedir que a pessoa descubra o gesto | Movimento linear só em faixa contínua |
| A foto ampliada assenta (escala 1,04 a 1) em 320 ms | Janela da foto | Ligar a foto grande à pequena que foi tocada | Entrada e saída suaves |
| A linha da trilha só começa com a trilha bem dentro da tela e termina perto do fim | Mentoria | Mostrar progresso na leitura das etapas | Continuidade |
| Duas faixas a ~35 px/s em sentidos opostos; param com o cursor em cima e com um clique ou toque | Avaliações | Mostrar que são muitas | Movimento linear só em faixa contínua |
| Botão afunda 2% em 100 ms | Chamada | Retorno do toque | Comprimir e esticar |

Movimento reduzido (`prefers-reduced-motion`): nada entra animado, as faixas viram rolagem manual, a linha da aba troca sem deslizar e a chamada aparece sem deslizar.

Glossário geral de animações e os 12 princípios: skill `glossario-animacoes`.

## Componentes

- **Chamada** (`buttonVariants({ variant: 'chamada', size: 'chamada' })`, estrutura do [Shimmer Button](https://21st.dev/@Shatlyk1011/components/shimmer-button) do 21st.dev): champanhe claro com texto escuro e borda dourada fina; um reflexo atravessa o botão a cada 7 s (parado com movimento reduzido). 52 px de altura (44 no menu).
- **Lista de tratamentos** (`Accordion` do Base UI; referência: [Editorial service list](https://21st.dev/@ibrandify/components/editorial-service-list) do 21st.dev): número em Jost dourado, nome em Marcellus, + que vira ×; um item aberto por vez.
- **Contorno** (`buttonVariants({ variant: 'contorno', size: 'chamada' })`): a segunda ação (grupo VIP), mesma forma e borda da chamada, sem fundo; fica champanhe no hover. Não compete com a chamada.
- **Exemplos do tratamento** (`Giro`, em `src/App.tsx`): só antes e depois cuja legenda (ou a cliente) confirme o tratamento feito com ela. Com dois ou mais, carrossel que gira sozinho a 30 px/s, pausa 4 s quando a pessoa mexe e aceita o dedo; com um, foto parada; sem nenhum, a sala de procedimentos.
- **Grupo VIP** (`#grupo-vip`): faixa creme entre as avaliações e a mentoria, para quem já confia mas ainda não vai agendar; repete nos atalhos do rodapé.
- **Contato**: quatro itens (onde, WhatsApp, Instagram, e-mail) numa linha no computador, dois por linha no tablet, um embaixo do outro no celular; sem foto.
- **Como chegar**: mapa do Google embutido pela ficha da clínica (mostra nome, nota e avaliações; só com o endereço o cartão às vezes falha), carrega só perto da tela, um pouco dessaturado; links para Google Maps e Waze.
- **Rodapé**: a coluna Atalhos repete os links da bio (agendamentos e mentoria, grupo VIP, avaliar no Google, como chegar).
- **Momentos do atendimento** (referência: [Timeline](https://21st.dev/@manuarora700/components/timeline)): foto, número, momento e uma linha, em zigue-zague.
- **Foto que amplia** (`Foto`, em `src/App.tsx`): botão com a foto dentro; abre num `<dialog>` com botão Fechar no canto, fecha também com Esc e com toque fora da foto, e devolve o foco ao botão. Vale para toda foto de conteúdo; a da abertura e as das avaliações não ampliam.
- **Faixa de avaliações** (`Marquee`, Magic UI, na estrutura do [Testimonials Marquee](https://21st.dev/@shadcnspace/components/marquee-01)): cards de 23rem × 17rem, texto cortado em 5 linhas, foto de 40 px; as cópias ficam fora do leitor de tela.
- **Trilha** da mentoria (referência: [Timeline](https://21st.dev/@manuarora700/components/timeline)) e **letreiro do rodapé** (referência: [Giant Wordmark Footer](https://21st.dev/@kedhareswer/components/kiln-wordmark-footer)).
- **Etiqueta** (`.etiqueta`): Antes/Depois sobre a foto.
- **Link de texto** (`.sublinhado`): sublinhado dourado de 1 px, engrossa no hover.
- Ícones: WhatsApp e Google (`react-icons/si`) e seta (`lucide-react`). Nenhum ícone decorativo.

## Acessibilidade

- Link "Pular para o conteúdo", `lang="pt-BR"`, um `h1`, `h2` por seção (o do contato é só para leitor de tela).
- Foco visível: contorno de 3 px com 3 px de folga, ouro-escuro sobre claro e ouro-claro sobre escuro.
- Alvos de toque com pelo menos 24 px de altura; a chamada tem 52.
- A faixa que se move pausa com o cursor em cima e com um clique ou toque; não há botão visível (pedido do cliente), então quem usa só teclado não consegue pausar. Com movimento reduzido ela não anda.
- Texto alternativo descreve a foto; as avaliações são texto de verdade e a foto de quem avaliou é decorativa (o nome está ao lado).

## Não fazer

Vermelho, cinza frio ou preto puro como cor de interface; ouro médio em texto sobre claro; degradê dourado fora do monograma; rótulo pequeno acima de título; dois botões para o mesmo destino na mesma tela; texto em degradê; filete entre blocos; frase de enchimento sob cada item; depoimento reescrito; número, prazo ou promessa que não esteja em `cliente/conteudo.md`.
