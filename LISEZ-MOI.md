# Pizza Pop!

Jeu de fusion kawaii: on lâche des ingrédients, deux identiques fusionnent, jusqu'à la pizza royale.
Le jeu tient dans un seul fichier (`index.html`), sans dépendance. Il s'installe comme une application.

## Mettre le jeu en ligne avec GitHub Pages (gratuit)

1. Sur github.com, créer un nouveau dépôt, par exemple `pizza-pop` (public: c'est obligatoire pour Pages gratuit).
2. Dans le dépôt: **Add file > Upload files**, glisser TOUT le contenu de ce dossier (y compris `.nojekyll`), puis **Commit changes**.
3. **Settings > Pages**: Source = *Deploy from a branch*, Branch = `main`, dossier `/ (root)`, puis **Save**.
4. Après une à deux minutes, le jeu est disponible à l'adresse `https://VOTRE-PSEUDO.github.io/pizza-pop/`.

## Installer sur Android (tablette ou téléphone)

1. Ouvrir l'adresse ci-dessus dans **Chrome**.
2. Menu ⋮ > **Installer l'application** (ou « Ajouter à l'écran d'accueil »).
3. L'icône Pizza Pop! apparaît sur l'écran d'accueil. Le jeu s'ouvre en plein écran et marche sans internet.

## iPhone / iPad (sans compte développeur payant)

Ouvrir l'adresse dans **Safari**, bouton Partager > **Sur l'écran d'accueil**.

## Mettre à jour le jeu

Remplacer `index.html` dans le dépôt, et changer le numéro dans `sw.js` (`pizzapop-v1` devient `pizzapop-v2`) pour que les appareils récupèrent la nouvelle version.
