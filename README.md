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

À la racine du projet :

```bash
php -S 127.0.0.1:8100 -t refontes
```

Puis ouvrir `http://127.0.0.1:8100/`. La page d'accueil liste les quatre sites.

## Contenus

Les textes, coordonnées, liens, formulaires et images viennent des sites d'origine. Les copies de travail des pages et des images sont dans `_sources/` (hors livraison). Les images des sites finaux sont optimisées, jamais remplacées par des banques d'images.

Les formulaires de contact de Morel et de Lomacy utilisent `mailto:` : ils ouvrent le logiciel de messagerie du visiteur. Aucun envoi serveur n'est simulé. SNT et AEMN n'ont pas de formulaire, comme leurs sites d'origine.

## Avant mise en ligne

- Faire valider par chaque entreprise l'adresse du siège, les mentions légales et l'adresse e-mail de contact.
- Remplacer les formulaires `mailto:` par le service de formulaire retenu par le client si un envoi direct est nécessaire.
- Vérifier les noms de domaine et l'hébergement avec chaque entreprise.
