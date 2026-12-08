#!/bin/sh
# Rode uma vez depois de clonar: liga os ganchos (.githooks) e põe a conta pessoal como autora neste repositório.
# A configuração do git não vem no clone, por isso este passo existe.
cd "$(dirname "$0")/.." && . .githooks/conta.sh
git config --local core.hooksPath .githooks
git config --local user.name "Richard Herrera"
git config --local user.email "$EMAIL"
echo "Travado: commits saem como $(git config user.name) <$(git config user.email)>, ganchos em $(git config core.hooksPath)."
