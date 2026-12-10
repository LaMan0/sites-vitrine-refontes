#!/usr/bin/env bash
# Surveille les fichiers et publie chaque modification sur GitHub Pages.
set -uo pipefail
cd "$(dirname "$0")"

echo "Surveillance active. Les modifications seront publiées automatiquement."
while true; do
  sleep 20
  if [ -n "$(git status --porcelain)" ]; then
    sleep 5
    if [ -z "$(git status --porcelain)" ]; then
      continue
    fi
    git add -A
    git commit -m "Mise à jour automatique du $(date '+%d/%m/%Y à %H:%M')" >/dev/null 2>&1 || true
  fi

  if [ "$(git rev-list --count origin/main..HEAD 2>/dev/null || echo 0)" -gt 0 ]; then
    if GIT_TERMINAL_PROMPT=0 git push origin main >/dev/null 2>&1; then
      echo "[$(date '+%H:%M:%S')] Modification publiée."
    else
      echo "[$(date '+%H:%M:%S')] Envoi impossible. La modification reste locale et sera réessayée."
    fi
  fi
done
