#!/bin/sh
# gh só com a conta pessoal deste projeto, sem trocar a conta ativa do computador (a da Alest segue valendo nos
# outros projetos). Uso: scripts/gh-pessoal.sh pr create ...   (igual ao gh)
. "$(git rev-parse --show-toplevel)/.githooks/conta.sh"
token=$(gh auth token --user "$CONTA" 2>/dev/null) || {
  echo "A conta $CONTA não está logada no gh. Rode: gh auth login (e entre como $CONTA)." >&2
  exit 1
}
login=$(GH_TOKEN="$token" gh api user --jq .login 2>/dev/null)
[ "$login" = "$CONTA" ] || { echo "Bloqueado: o token devolveu a conta '$login', não $CONTA." >&2; exit 1; }
GH_TOKEN="$token" GH_REPO="$REPO" exec gh "$@"
