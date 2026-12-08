# CLAUDE.md

## Registro de anti-AI slop

Quando o usuário apontar algo como anti-AI slop (ou confirmar que um achado é), registre no glossário `~/.claude/skills/anti-ai-slop/glossario.md` antes de encerrar a tarefa:

1. Procure um padrão parecido no glossário. Se existir, amplie a linha (novo local, novo teste) em vez de duplicar.
2. Se for novo, acrescente uma linha na seção que combina (Informação e texto, Tipografia, Cor/imagem/composição, Navegação e movimento ou Revisões por entrega), nas quatro colunas: **Padrão encontrado** (nome curto e genérico), **Onde aparece** (a parte da interface), **Como detectar** (um teste que outra pessoa consiga repetir) e **Correção aplicada** (o que foi feito, com o projeto como exemplo).
3. Escreva o problema de forma genérica, para valer em outros projetos; o caso concreto entra como exemplo.
4. Diga ao usuário qual linha entrou ou mudou.

## Conta do GitHub (só neste projeto)

Este projeto usa somente a conta pessoal `richarddherrera` e o repositório
https://github.com/richarddherrera/dr-barabara-tomol. Nunca a conta da Alest (`RichardGomesAlest`) nem outra.

- Commits saem como `Richard Herrera <161175519+richarddherrera@users.noreply.github.com>` (configuração local do repositório).
- `gh` só por `scripts/gh-pessoal.sh` (usa o token da conta pessoal sem trocar a conta ativa do computador).
- Se a conta pessoal não estiver logada, peça para a pessoa rodar `gh auth login` entrando como `richarddherrera`; não faça login por ela.
- Travas: `.githooks/` (commit e envio) e `.claude/hooks/github-guard.sh` (comandos do Claude), com a conta em `.githooks/conta.sh`. Não desative, contorne nem edite essas travas sem a pessoa pedir.

## Learned rules

Rules saved with atc-reflect from corrections made while working.

- Toda saída para o usuário é em português do Brasil: respostas, perguntas, resumos, botões e explicações. Não misturar inglês; termo técnico sem tradução pode aparecer dentro de uma frase em português.
- Quando o usuário disser que algo é anti-AI slope, registrar no glossário de anti-AI slope do CLAUDE.md o problema, o que aconteceu e como evitá-lo.
- Sempre responder em português, nunca em inglês, inclusive em todo output.
- Não abra várias abas do mesmo site localhost; use uma só, a menos que realmente precise de mais de uma.

## Este projeto

- Site da Dra. Bárbara Tombol (harmonização facial, Tatuapé, São Paulo). Uma página só: `src/App.tsx`; tokens e movimento em `src/index.css`; regras de design em `DESIGN.md`.
- Conteúdo e fotos vêm do Instagram dela: `cliente/conteudo.md` e `cliente/fotos/instagram/`. `zsh scripts/fotos.sh` gera `public/barbara/`.
- Depois de clonar, rode `sh scripts/travar-conta.sh` uma vez (liga os ganchos e a conta pessoal).
- Servidor local: `npm run dev` (porta 5193).
- Componentes externos: shadcn/ui (Base UI) e Magic UI em `src/components/ui/`. Não invente fato sobre a clínica: só o que está em `cliente/conteudo.md`.
