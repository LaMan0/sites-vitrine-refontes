# Refontes des quatre sites vitrines

Un dossier par entreprise, avec une adresse e-mail publique dans le fichier de prospection :

| Entreprise | Dossier | Pages |
|---|---|---|
| SNT Performance | `snt-performance/` | 9 |
| Morel et Compagnie | `morel-et-compagnie/` | 8 |
| AEMN Industrie | `aemn-industrie/` | 11 |
| Lomacy Industries | `lomacy-industries/` | 8 |

Chaque dossier est un site statique autonome : `index.html`, pages HTML, `assets/css/style.css`, `assets/js/main.js` et `assets/img/`. Aucune base de données, aucun paiement, aucun espace client, aucune étape de compilation.

## Voir les sites

Les sites sont publiés sur GitHub Pages :

- Accueil : https://laman0.github.io/sites-vitrine-refontes/
- SNT Performance : https://laman0.github.io/sites-vitrine-refontes/snt-performance/
- Morel et Compagnie : https://laman0.github.io/sites-vitrine-refontes/morel-et-compagnie/
- AEMN Industrie : https://laman0.github.io/sites-vitrine-refontes/aemn-industrie/
- Lomacy Industries : https://laman0.github.io/sites-vitrine-refontes/lomacy-industries/

Le dossier publié est un dépôt Git relié à GitHub. GitHub Pages reconstruit les sites à chaque envoi sur la branche `main`, en une à deux minutes.

Pour voir les sites sur cet ordinateur :

```bash
php -S 127.0.0.1:8100 -t refontes
```

Puis ouvrir `http://127.0.0.1:8100/`.

## Contenus

Les textes, coordonnées, liens, formulaires et images viennent des sites d'origine. Les copies de travail des pages et des images sont dans `_sources/` (hors livraison). Les images des sites finaux sont optimisées, jamais remplacées par des banques d'images.

Les formulaires de contact de Morel et de Lomacy utilisent `mailto:` : ils ouvrent le logiciel de messagerie du visiteur. Aucun envoi serveur n'est simulé. SNT et AEMN n'ont pas de formulaire, comme leurs sites d'origine.

## Mettre à jour les sites en ligne

Publication immédiate :

```bash
bash publier.sh
```

Publication automatique :

```bash
bash surveiller.sh
```

Le script de surveillance vérifie les changements et publie au maximum une fois toutes les 6 minutes 40. Cette limite évite de dépasser la limite souple de 10 reconstructions par heure de GitHub Pages. Pour publier tout de suite, utilise `bash publier.sh`.

La surveillance tourne tant que Freebuff et l'ordinateur restent ouverts. Après un redémarrage, relance `bash surveiller.sh`. Pour l'arrêter, ferme Freebuff ou arrête le processus. Un seul envoi peut être en cours à la fois. En cas d'échec réseau, la modification reste locale et la publication est retentée au cycle suivant.

Le dépôt GitHub est public. Les pages portent `<meta name="robots" content="noindex, nofollow">` et un fichier `robots.txt` demande aux robots de ne pas indexer l'aperçu. Ce sont des aperçus, pas les sites officiels. Retire ces protections avant une mise en production sur le domaine du client. Le dossier `_sources/` est exclu du dépôt.

## Avant une mise en production

- Faire valider par chaque entreprise l'adresse du siège, les mentions légales et l'adresse e-mail de contact.
- Remplacer les formulaires `mailto:` par le service de formulaire retenu par le client si un envoi direct est nécessaire.
- Vérifier les noms de domaine et l'hébergement avec chaque entreprise.
