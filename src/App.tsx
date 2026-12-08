import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import { Accordion } from '@base-ui/react/accordion'
import { ArrowUpRight, Plus, X } from 'lucide-react'
import { SiGoogle, SiWhatsapp } from 'react-icons/si'
import { buttonVariants } from '@/components/ui/button'
import { Marquee } from '@/components/ui/marquee'
import { cn } from '@/lib/utils'
import { ATALHOS, AVALIACOES, CASOS, CONTATO, LINKS, MENTORIA, PASSOS, SECOES, TRATAMENTOS, instagram, zap, type Exemplo } from '@/conteudo'


const foto = (nome: string) => ({
  src: `/barbara/${nome}-800.webp`,
  srcSet: `/barbara/${nome}-800.webp 800w, /barbara/${nome}-1400.webp 1400w`,
})

// link que abre fora do site, sem dar à página aberta acesso a esta
const externo = (href: string) => ({ href, target: '_blank', rel: 'noopener noreferrer' })

function LinkSeta({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a className={cn('sublinhado inline-flex items-center gap-2 py-1', className)} {...externo(href)}>
      {children}
      <ArrowUpRight aria-hidden className="size-5" strokeWidth={1.5} />
    </a>
  )
}

function Agendar({ className, children = 'Agendar avaliação' }: { className?: string; children?: ReactNode }) {
  return (
    <a
      className={cn(buttonVariants({ variant: 'chamada', size: 'chamada' }), className)}
      {...externo(LINKS.agendar)}
    >
      <SiWhatsapp aria-hidden />
      {children}
    </a>
  )
}

// true quando nenhuma das seções está na tela (a chamada flutuante só aparece depois da abertura)
function useLonge(ids: string[]) {
  const [longe, setLonge] = useState(false)
  useEffect(() => {
    const naTela = new Set<Element>()
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) e.isIntersecting ? naTela.add(e.target) : naTela.delete(e.target)
      setLonge(naTela.size === 0)
    })
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return longe
}

// Carrossel que passa sozinho, devagar, e para por 4 s quando a pessoa mexe (dedo, mouse, roda, teclado).
// A lista vem duas vezes; ao chegar na cópia, volta o mesmo tanto e o giro não tem fim. `quando` diz em que telas ele gira.
function useCarrossel(quando: string) {
  const ref = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const pode = matchMedia(`${quando} and (prefers-reduced-motion: no-preference)`)
    let raf = 0, pos = 0, antes = 0, pausaAte = 0, volta = 0
    // a distância até a cópia só muda quando o tamanho muda: medir aqui, não a cada quadro
    const medir = () => {
      const copia = el.querySelector<HTMLElement>('[data-copia]')
      volta = copia ? copia.offsetLeft - (el.firstElementChild as HTMLElement).offsetLeft : 0
    }
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    const quadro = (t: number) => {
      raf = requestAnimationFrame(quadro)
      const dt = Math.min(t - antes, 50)
      antes = t
      if (t < pausaAte) return void (pos = el.scrollLeft)
      if (!volta) return
      pos += dt * 0.03 // 30 px por segundo
      if (pos >= volta) pos -= volta
      el.scrollLeft = pos
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting && pode.matches) {
        pos = el.scrollLeft
        antes = performance.now()
        raf = requestAnimationFrame(quadro)
      }
    })
    io.observe(el)
    const pausa = () => { pausaAte = performance.now() + 4000 }
    const eventos = ['pointerdown', 'pointermove', 'touchstart', 'touchend', 'wheel', 'focusin'] as const
    for (const n of eventos) el.addEventListener(n, pausa, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      for (const n of eventos) el.removeEventListener(n, pausa)
    }
  }, [quando])
  return ref
}

// a lista duas vezes: a cópia fica fora do leitor de tela e do Tab
function emDobro<T>(itens: T[], item: (x: T) => ReactNode) {
  return [...itens, ...itens].map((x, i) => {
    const copia = i >= itens.length
    return (
      <li key={i} data-copia={i === itens.length || undefined} aria-hidden={copia || undefined} inert={copia}>
        {item(x)}
      </li>
    )
  })
}

// Toda foto de conteúdo abre grande ao toque, numa janela com o botão Fechar (e Esc, e toque fora da foto)
const AbrirFoto = createContext<(img: HTMLImageElement) => void>(() => {})

function Foto({ moldura, ...img }: ComponentProps<'img'> & { moldura?: string }) {
  const abrir = useContext(AbrirFoto)
  return (
    <button type="button" className={cn('ampliar', moldura)} aria-label={`Ampliar foto: ${img.alt}`} onClick={(e) => abrir(e.currentTarget.querySelector('img')!)}>
      <img {...img} />
    </button>
  )
}

function ExemploFoto({ e }: { e: Exemplo }) {
  return (
    <div className={cn('exemplo', e.par && 'exemplo-par')}>
      <Foto
        {...(e.par ? foto(e.foto) : { src: `/barbara/${e.foto}-800.webp` })}
        sizes="(max-width: 895px) 80vw, 24rem"
        width={e.par ? 1400 : 800}
        height={e.par ? 1400 : 1000}
        loading="lazy"
        decoding="async"
        alt={e.alt}
      />
      {e.par && (
        <>
          <span className="etiqueta left-3">Antes</span>
          <span className="etiqueta left-[calc(50%+0.75rem)]">Depois</span>
        </>
      )}
    </div>
  )
}

function Giro({ exemplos }: { exemplos: Exemplo[] }) {
  const ref = useCarrossel('all')
  return <ul ref={ref} className="giro">{emDobro(exemplos, (e) => <ExemploFoto e={e} />)}</ul>
}

const atraso = (i: number) => ({ '--i': i }) as CSSProperties

export default function App() {
  const longe = useLonge(['topo'])
  const [parada, setParada] = useState(false)
  const carrossel = useCarrossel('(max-width: 55.99rem)')
  const janela = useRef<HTMLDialogElement>(null)
  const [aberta, setAberta] = useState<{ src: string; srcSet: string; alt: string } | null>(null)
  const abrir = (img: HTMLImageElement) => {
    setAberta({ src: img.currentSrc || img.src, srcSet: img.srcset, alt: img.alt })
    janela.current?.showModal()
  }

  return (
    <AbrirFoto.Provider value={abrir}>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>

      <header className="cabecalho">
        <div className="caixa flex h-18 items-center justify-between gap-6">
          <a href="#topo" className="flex items-center gap-3">
            <span className="monograma h-10" aria-hidden="true" />
            <span className="assinatura">Dra Bárbara Tombol</span>
          </a>
          <nav aria-label="Seções da página" className="hidden gap-7 text-apoio min-[72rem]:flex">
            {SECOES.map(([nome, id]) => (
              <a key={id} href={`#${id}`} className="py-2 hover:underline hover:underline-offset-8">{nome}</a>
            ))}
          </nav>
          <Agendar className="hidden h-11 px-5 text-base min-[56rem]:inline-flex" />
        </div>
      </header>

      <main id="conteudo">
        <section id="topo" className="abertura">
          <p className="letreiro" aria-hidden="true">
            <span>Bárbara</span> <span>Tombol</span>
          </p>
          <div className="abertura-texto">
            <h1 className="entra max-w-xl text-h1">Realçar sem transformar.</h1>
            <div className="entra mt-5 max-w-md" style={atraso(1)}>
              {/* hífen e espaços que não quebram: "cirurgiã‑dentista" e o nome dela ficam sempre inteiros */}
              <p>Harmonização facial com a cirurgiã‑dentista Dra. Bárbara Tombol.</p>
              <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-apoio text-muted-foreground">
                <span>CROSP {CONTATO.crosp}</span>
                <span>{CONTATO.bairro}</span>
              </p>
            </div>
            <div className="entra mt-7" style={atraso(2)}>
              <Agendar />
            </div>
          </div>
          <div className="arco">
            <div className="arco-fundo" />
            <img
              className="arco-foto"
              {...foto('retrato-recorte')}
              sizes="(max-width: 895px) 62vw, 60vh"
              width={1400}
              height={1867}
              alt="Dra. Bárbara Tombol de vestido vermelho, com a mão na cintura"
              fetchPriority="high"
            />
          </div>
        </section>

        <section id="resultados" className="secao creme">
          <div className="caixa">
            <h2 className="titulo text-h2">Antes e depois</h2>
          </div>
          <ul ref={carrossel} className="casos mt-10 min-[56rem]:mt-14">
            {emDobro(CASOS.map((t, i) => [t, i + 1] as const), ([tratamento, n]) => (
              <figure>
                <figcaption className="caso-topo">
                  <h3>{tratamento}</h3>
                </figcaption>
                <div className="caso-foto">
                  <Foto
                    {...foto(`caso-${n}`)}
                    sizes="(max-width: 895px) 82vw, 31rem"
                    width={1400}
                    height={1400}
                    loading="lazy"
                    decoding="async"
                    alt={`Paciente antes, à esquerda, e depois, à direita: ${tratamento.toLowerCase()}`}
                  />
                  <span className="etiqueta left-3">Antes</span>
                  <span className="etiqueta left-[calc(50%+0.75rem)]">Depois</span>
                </div>
              </figure>
            ))}
          </ul>
        </section>

        <section id="tratamentos" className="secao">
          <div className="caixa">
            <h2 className="titulo text-h2">Tratamentos</h2>
            {/* lista numerada que abre no lugar (referência: Editorial service list, 21st.dev/@ibrandify/components/editorial-service-list):
                as cinco opções ficam sempre à vista e a primeira já vem aberta */}
            <Accordion.Root defaultValue={[0]} multiple={false} className="lista-tratamentos mt-8 min-[56rem]:mt-12">
              {TRATAMENTOS.map((t, i) => (
                <Accordion.Item key={t.nome} value={i} className="tratamento">
                  <Accordion.Header>
                    <Accordion.Trigger className="tratamento-linha">
                      <span className="tratamento-numero" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      <span className="tratamento-nome">{t.nome}</span>
                      <Plus aria-hidden className="tratamento-sinal" strokeWidth={1.25} />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Panel className="painel">
                    <div className="painel-dentro">
                      {t.exemplos.length > 1 ? (
                        <Giro exemplos={t.exemplos} />
                      ) : t.exemplos[0] ? (
                        <div className="painel-foto"><ExemploFoto e={t.exemplos[0]} /></div>
                      ) : (
                        <div className="painel-foto">
                          <Foto src="/barbara/clinica-cadeira-720.webp" width={720} height={1280} loading="lazy" decoding="async"
                            alt="Sala de procedimentos da clínica, com a cadeira de atendimento" />
                        </div>
                      )}
                      <div className="painel-texto">
                        {t.frase && <blockquote className="max-w-md">“{t.frase}”</blockquote>}
                        <LinkSeta href={zap(`Olá! Quero saber mais sobre ${t.nome.toLowerCase()}.`)}>
                          Conversar sobre {t.nome.toLowerCase()}
                        </LinkSeta>
                      </div>
                    </div>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </section>

        <section id="atendimento" className="secao creme overflow-x-clip">
          <div className="caixa">
            <h2 className="titulo text-h2">Como é o atendimento</h2>
          </div>
          <ol className="jornada caixa mt-10 min-[56rem]:mt-16">
            {PASSOS.map(([momento, texto, nome, alt], i) => (
              <li key={momento} className="momento" style={{ '--n': i + 1 } as CSSProperties}>
                <Foto moldura="momento-foto" src={`/barbara/clinica-${nome}-720.webp`} width={720} height={1280} loading="lazy" decoding="async" alt={alt} />
                <div className="momento-texto">
                  <h3>{momento}</h3>
                  <p>{texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="avaliacoes" className="secao overflow-clip">
          <div className="caixa">
            <h2 className="titulo text-h2">Avaliações no Google</h2>
          </div>
          {/* um clique ou toque na faixa pausa e retoma; o cursor em cima também pausa */}
          <div className="faixas mt-10" data-parada={parada || undefined} onClick={() => setParada(!parada)}>
            {[0, 8].map((de) => (
              <Marquee key={de} className="faixa" repeat={2} pauseOnHover reverse={de > 0} style={{ '--duration': `${(de ? AVALIACOES.length - 8 : 8) * 11}s` } as CSSProperties}>
                {AVALIACOES.slice(de, de ? undefined : 8).map(([nome, texto], i) => (
                  <figure key={nome} className="avaliacao">
                    <div className="flex items-center justify-between">
                      <span className="estrelas" role="img" aria-label="5 estrelas">★★★★★</span>
                      <SiGoogle aria-hidden className="size-4 opacity-60" />
                    </div>
                    <blockquote>{texto}</blockquote>
                    <figcaption>
                      <img src={`/barbara/avaliacao-${de + i + 1}.webp`} width={80} height={80} loading="lazy" decoding="async" alt="" />
                      {nome}
                    </figcaption>
                  </figure>
                ))}
              </Marquee>
            ))}
          </div>
        </section>

        <section id="grupo-vip" className="vip creme">
          <div className="caixa vip-dentro">
            <div>
              <h2 className="titulo text-h2">Grupo VIP no WhatsApp</h2>
              {/* shortcut: o benefício do grupo não está publicado em lugar nenhum; trocar este texto pelo que a cliente mandar */}
              <p className="mt-4 max-w-md text-muted-foreground">O grupo da clínica no WhatsApp, para acompanhar de perto as novidades da Dra. Bárbara.</p>
            </div>
            <a className={buttonVariants({ variant: 'contorno', size: 'chamada' })} {...externo(LINKS.grupoVip)}>
              <SiWhatsapp aria-hidden />
              Entrar no grupo VIP
            </a>
          </div>
        </section>

        <section id="mentoria" className="secao escura">
          <div className="caixa grid items-start gap-12 min-[56rem]:grid-cols-[1.2fr_1fr] min-[56rem]:gap-20">
            <div>
              <img src="/barbara/circulo-logo.webp" width={520} height={565} loading="lazy" decoding="async" className="circulo-logo w-32"
                alt="Logotipo do Círculo da Ascensão, com o lema: conecte, ascenda, evolua" />
              <h2 className="titulo mt-8 text-h2">Mentoria para profissionais</h2>
              <ul className="trilha mt-10">
                {MENTORIA.map(([titulo, texto]) => (
                  <li key={titulo}>
                    <h3>{titulo}</h3>
                    <p>{texto}</p>
                  </li>
                ))}
              </ul>
              <LinkSeta className="mt-10" href={LINKS.mentoria}>
                Conversar sobre a mentoria
              </LinkSeta>
            </div>
            <Foto
              moldura="foto-mentoria"
              {...foto('circulo')}
              sizes="(max-width: 895px) 92vw, 32rem"
              width={1400}
              height={1867}
              loading="lazy"
              decoding="async"
              alt="Dra. Bárbara Tombol de terninho branco, rindo com o microfone na mão, na primeira edição do Círculo da Ascensão"
            />
          </div>
        </section>

        <section id="contato" className="secao">
          <div className="caixa">
            <h2 className="sr-only">Contato</h2>
            <dl className="contatos">
              <div>
                <dt>Onde</dt>
                <dd>
                  {CONTATO.endereco[0]}
                  <br />
                  {CONTATO.endereco[1]}
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a className="sublinhado" {...externo(LINKS.agendar)}>{CONTATO.whatsappExibido}</a>
                </dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  {CONTATO.instagram.map((perfil) => (
                    <a key={perfil} className="sublinhado block w-fit" {...externo(instagram(perfil))}>@{perfil}</a>
                  ))}
                </dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a className="sublinhado" href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="caixa mt-12 min-[56rem]:mt-16">
            <h3 className="text-topico">Como chegar</h3>
            {/* o mapa só carrega quando a pessoa chega perto do fim da página */}
            <div className="mapa mt-5">
              <iframe
                title={`Mapa com a clínica da Dra. Bárbara Tombol na ${CONTATO.endereco[0]}`}
                src={LINKS.mapaEmbutido}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                // o mapa roda isolado: só o que precisa para desenhar e para o "Abrir no Maps" abrir em outra aba
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              />
            </div>
            <p className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              <LinkSeta href={LINKS.mapa}>
                Abrir no Google Maps
              </LinkSeta>
              <LinkSeta href={LINKS.waze}>
                Abrir no Waze
              </LinkSeta>
            </p>
          </div>
        </section>
      </main>

      <footer className="rodape escura">
        <div className="caixa grid gap-10 min-[40rem]:grid-cols-2 min-[56rem]:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-3">
              <span className="monograma h-12" aria-hidden="true" />
              <span className="assinatura">Dra Bárbara Tombol</span>
            </p>
            <p className="mt-4 text-muted-foreground">
              Cirurgiã-dentista, CROSP {CONTATO.crosp}
              <br />
              Harmonização facial no {CONTATO.bairro}
            </p>
          </div>
          <nav aria-labelledby="rodape-pagina">
            <h2 id="rodape-pagina">Nesta página</h2>
            <ul>
              {SECOES.map(([nome, id]) => (
                <li key={id}>
                  <a href={`#${id}`} className="hover:underline hover:underline-offset-4">{nome}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="rodape-atalhos">
            <h2 id="rodape-atalhos">Atalhos</h2>
            <ul>
              {ATALHOS.map(([nome, href]) => (
                <li key={nome}><a className="hover:underline hover:underline-offset-4" {...externo(href)}>{nome}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="rodape-letreiro" aria-hidden="true">Bárbara Tombol</p>
      </footer>

      <div className="chamada" data-visivel={longe || undefined}>
        <Agendar />
      </div>

      <dialog ref={janela} className="janela" aria-label={aberta?.alt} onClose={() => setAberta(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        {aberta && <img src={aberta.src} srcSet={aberta.srcSet || undefined} sizes="100vw" alt={aberta.alt} />}
        <button type="button" className="janela-fechar" onClick={() => janela.current?.close()} autoFocus>
          <X aria-hidden className="size-5" strokeWidth={1.75} />
          Fechar
        </button>
      </dialog>
    </AbrirFoto.Provider>
  )
}
