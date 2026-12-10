#!/usr/bin/env bash
# Surveille les fichiers et publie les modifications sur GitHub Pages.
set -uo pipefail
cd "$(dirname "$0")"
source ./lib-publication.sh

INTERVALLE="${INTERVALLE:-400}"

publier_maintenant() {
  (
    if ! publication_verrou; then
      echo "[$(date '+%H:%M:%S')] Publication déjà en cours."
      exit 0
    fi
    if publication_executer "Mise à jour automatique du $(date '+%d/%m/%Y à %H:%M')"; then
      echo "[$(date '+%H:%M:%S')] Modification publiée."
    else
      echo "[$(date '+%H:%M:%S')] Publication en attente. Nouvel essai au prochain cycle."
    fi
  )
}

echo "Surveillance active. Vérification toutes les ${INTERVALLE} secondes."
while true; do
  sleep "$INTERVALLE"
  if publication_a_des_changements || publication_a_publier; then
    sleep 10
    if publication_a_des_changements || publication_a_publier; then
      publier_maintenant
    fi
  fi
done
