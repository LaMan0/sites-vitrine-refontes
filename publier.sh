#!/usr/bin/env bash
# Publie une fois les modifications locales sur GitHub Pages.
set -euo pipefail
cd "$(dirname "$0")"
source ./lib-publication.sh

if ! publication_a_des_changements && ! publication_a_publier; then
  echo "Aucune modification à publier."
  exit 0
fi

if ! publication_verrou; then
  echo "Une publication est déjà en cours."
  exit 1
fi

if publication_executer "Mise à jour du $(date '+%d/%m/%Y à %H:%M')"; then
  echo "Publication envoyée. GitHub Pages met les sites à jour en une à deux minutes."
else
  echo "Publication non terminée. Corrige le message ci-dessus puis relance."
  exit 1
fi
