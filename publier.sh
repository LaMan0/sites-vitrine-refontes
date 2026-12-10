#!/usr/bin/env bash
# Publie une fois les modifications locales sur GitHub Pages.
set -euo pipefail
cd "$(dirname "$0")"

if [ -z "$(git status --porcelain)" ]; then
  echo "Aucune modification à publier."
  exit 0
fi

git add -A
git commit -m "Mise à jour du $(date '+%d/%m/%Y à %H:%M')"
GIT_TERMINAL_PROMPT=0 git push origin main
echo "Publication envoyée. GitHub Pages met les sites à jour en une à deux minutes."
