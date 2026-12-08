# Site da Dra. Bárbara Tombol

Página única de apresentação e agendamento (harmonização facial, Tatuapé, São Paulo).

```bash
npm install
```

```bash
sh scripts/travar-conta.sh
```

```bash
npm run dev
```

Abre em http://localhost:5193.

- `src/conteudo.ts`: todo o conteúdo (contatos, links, tratamentos, casos, avaliações, mentoria). Para trocar um texto, telefone ou foto, é só lá.
- `src/App.tsx`: a página. `src/index.css`: tokens e movimento. `DESIGN.md`: o design system explicado.
- `vercel.json`: publicação na Vercel, com cabeçalhos de segurança (CSP, sem embutir o site em outro) e cache das fotos.
- `cliente/`: conteúdo e fotos originais tirados do Instagram dela, e a lista do que pedir a ela.
- `zsh scripts/fotos.sh`: gera `public/barbara/` a partir dos originais: fotos, logotipos e a foto de quem avaliou no Google (precisa de `ffmpeg`, `cwebp` e do `swift` do macOS 14 ou mais novo).
- Stack: Vite, React, TypeScript, Tailwind CSS 4, shadcn/ui (Base UI), Magic UI, fontes Marcellus e Jost hospedadas no próprio site.

Créditos das fotos: ensaio de vestido vermelho por @kaco.fotografo; fotos do evento por @diego_nnunes.
