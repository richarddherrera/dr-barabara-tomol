#!/bin/sh
# Trava do Claude neste projeto: todo git e gh só com a conta pessoal richarddherrera e o repositório
# richarddherrera/dr-barabara-tomol. Roda antes de cada comando Bash; sai com 2 (bloqueia) e explica o porquê.
# A conta e o repositório vêm de .githooks/conta.sh (o mesmo arquivo dos ganchos do git).
dir="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
. "$dir/.githooks/conta.sh"
export CONTA REPO REPO_URL_RE
input=$(cat)
INPUT="$input" python3 - <<'PY'
import json, os, re, subprocess, sys

cmd = json.loads(os.environ["INPUT"]).get("tool_input", {}).get("command", "") or ""
conta, repo, url_re = os.environ["CONTA"], os.environ["REPO"], os.environ["REPO_URL_RE"]

def bloqueia(motivo):
    print(f"Bloqueado pela trava de conta do GitHub (só {conta}, repositório {repo}): {motivo}", file=sys.stderr)
    sys.exit(2)

# início de comando: começo da linha ou depois de ; & | ( ` $( e espaços
INI = r"(?:^|[;&|(`]|\$\()\s*(?:\w+=\S*\s+)*"

# 1. gh direto usa a conta ativa do computador (a da Alest): só pelo scripts/gh-pessoal.sh
for m in re.finditer(INI + r"gh(?=\s|$)(.*)", cmd, re.M):
    resto = m.group(1).strip()
    if not re.match(r"auth\s+status\b", resto):
        bloqueia("use scripts/gh-pessoal.sh no lugar de gh (ele usa só o token de " + conta + ").")

# 2. nada de trocar identidade, credencial, remote ou ganchos, nem pular os ganchos
if re.search(r"--no-verify\b|\bgit\s+commit\b[^\n;&|]*\s-n\b", cmd):
    bloqueia("--no-verify pularia a checagem de conta.")
if re.search(r"\b(GIT_AUTHOR_\w+|GIT_COMMITTER_\w+|GH_TOKEN|GITHUB_TOKEN|GH_ENTERPRISE_TOKEN|GIT_CONFIG_\w+)=", cmd):
    bloqueia("não troque autor, token ou configuração do git por variável de ambiente.")
if re.search(r"\bgit\b[^\n;&|]*\s-c\s*(user\.|credential|core\.hookspath|remote\.|url\.)", cmd, re.I):
    bloqueia("não sobrescreva autor, credencial, remote ou ganchos com git -c.")
for m in re.finditer(r"\bgit\s+(?:-C\s+\S+\s+)?config\b([^\n;&|]*)", cmd):
    args = m.group(1)
    if re.search(r"(user\.|credential|core\.hookspath|remote\.|url\.|include)", args, re.I) and not re.search(r"(--get\b|--get-all|--get-regexp|--list|\s-l\b|--show-origin)", args):
        bloqueia("autor, credencial, remote e ganchos deste repositório estão travados.")
if re.search(r"\bgit\s+(?:-C\s+\S+\s+)?remote\s+(add|set-url|rename|rm|remove)\b", cmd):
    bloqueia("o remote origin está travado em github.com/" + repo + ".")

# 3. qualquer endereço do GitHub citado num comando git precisa ser o deste projeto
if re.search(r"\bgit\b", cmd):
    for u in re.findall(r"(?:https?://[^\s'\"]*github\.com[/:][^\s'\"]+|git@github\.com:[^\s'\"]+|ssh://git@github\.com/[^\s'\"]+)", cmd):
        if not re.match(url_re, u):
            bloqueia(f"o endereço {u} não é o repositório deste projeto.")

# 4. falar com o GitHub pelo git exige a conta pessoal logada no gh (a credencial do git vem dela)
if re.search(r"\bgit\s+(?:-C\s+\S+\s+)?(push|pull|fetch|clone|ls-remote)\b", cmd):
    ok = subprocess.run(["gh", "auth", "token", "--user", conta], capture_output=True).returncode == 0
    if not ok:
        bloqueia(f"a conta {conta} não está logada no gh. Peça para a pessoa rodar: gh auth login (entrando como {conta}).")
sys.exit(0)
PY
