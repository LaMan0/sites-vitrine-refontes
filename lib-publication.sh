#!/usr/bin/env bash
# Fonctions partagées pour publier les modifications sur GitHub Pages.

publication_verrou() {
  local lock=".publication.lock"
  local pid
  if mkdir "$lock" 2>/dev/null; then
    echo $$ > "$lock/pid"
    trap 'rm -rf ".publication.lock"' EXIT
    return 0
  fi
  pid="$(cat "$lock/pid" 2>/dev/null || true)"
  if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then
    return 1
  fi
  rm -rf "$lock"
  mkdir "$lock" 2>/dev/null || return 1
  echo $$ > "$lock/pid"
  trap 'rm -rf ".publication.lock"' EXIT
  return 0
}

publication_a_des_changements() {
  [ -n "$(git status --porcelain)" ]
}

publication_a_publier() {
  [ "$(git rev-list --count origin/main..HEAD 2>/dev/null || echo 0)" -gt 0 ]
}

publication_commit() {
  local message="$1"
  local sensibles
  sensibles="$(git status --porcelain | sed 's/^...//' | grep -E '(^|/)(\.env|\.npmrc|\.netrc|id_rsa|.*\.(pem|key|p12|pfx))$' || true)"
  if [ -n "$sensibles" ]; then
    echo "Fichier sensible détecté, publication arrêtée :"
    echo "$sensibles"
    return 1
  fi
  git add -A
  git commit -m "$message" >/dev/null
}

publication_envoyer() {
  if ! git fetch origin main >/dev/null 2>&1; then
    echo "GitHub est injoignable. La modification reste locale."
    return 1
  fi
  if ! git rebase origin/main >/dev/null 2>&1; then
    git rebase --abort >/dev/null 2>&1 || true
    echo "La version en ligne a changé. Publication arrêtée pour éviter un conflit."
    return 1
  fi
  if ! GIT_TERMINAL_PROMPT=0 git push origin main >/dev/null 2>&1; then
    echo "L'envoi a échoué. La modification reste locale."
    return 1
  fi
  return 0
}

publication_executer() {
  local message="$1"
  if publication_a_des_changements; then
    publication_commit "$message" || return 1
  fi
  publication_envoyer
}
