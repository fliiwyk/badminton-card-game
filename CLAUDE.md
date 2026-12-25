# BadmintonCard · copie de test

Commence par lire AGENTS.md et ATELIER.md. Travaille par défaut sur la copie locale. Conserve les modifications existantes et lance le jeu avec `npm run atelier` dans frontend.

Si le créateur demande explicitement de publier sa version sur le site de test, vérifie les points suivants.

1. Le dossier est un clone de son propre fork GitHub et la branche courante est `atelier`. En cas de doute sur le propriétaire, demander le lien de son dépôt. Sur un ZIP, conserver le dossier et préparer un clone séparé. Ne jamais publier dans le dépôt d’origine depuis cette copie.
2. Présenter les fichiers concernés. Inclure uniquement les changements demandés et aucun fichier personnel, secret, configuration d’hébergement ou artefact compilé.
3. Exécuter `npm run atelier:verifier` dans frontend. En cas d’échec, arrêter la publication et expliquer la cause.
4. Valider les fichiers sélectionnés et pousser le commit uniquement vers la branche `atelier` du fork vérifié. Ne jamais forcer, fusionner dans main, écrire directement dans atelier-site ou utiliser le compte de quelqu’un d’autre.
5. Vérifier les deux travaux GitHub Actions et distinguer le paquet prêt du site effectivement en ligne. Les informations de version du site de test permettent de vérifier la publication.
