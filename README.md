# Portfolio Ladylore

Décompresse le dossier, ouvre `portfolio-ladylore` dans VS Code, puis ouvre `index.html` dans ton navigateur. Tu peux aussi lancer Live Server depuis VS Code.

## Ajouter un projet

Dans `index.html`, fais **Ctrl + F** et cherche **PROJET 2**. La carte vide est déjà affichée. Retire `project-placeholder` et `aria-hidden="true"` de la balise `<article>`. Enlève les marques de commentaire `<!--` et `-->` autour de la photo et du contenu de la carte. Remplace ensuite les exemples.

- `PHOTO-PROJET-2.webp` par le nom de l’image que tu as placée dans `assets/`.
- `NOM DU PROJET` par le nom du projet.
- `DESCRIPTION DU PROJET` par une courte description.
- `LIEN DU PROJET` par l’adresse du site que tu veux présenter.

Enregistre et actualise la page. La grille place automatiquement les cartes sur une colonne sur mobile, deux sur tablette et trois sur grand écran. **PROJET 3** fonctionne de la même façon.

Le texte entre les balises est le français. L’attribut `data-en` contient la version anglaise. Par exemple, `<p data-en="A fitness website">Un site vitrine de fitness</p>`. Tu peux utiliser la même méthode pour traduire le titre et la description de ta nouvelle carte.

## Retrouver les éléments à modifier

| Élément | Où modifier |
| --- | --- |
| Accueil, formation, compétences, projets et contacts | `index.html` |
| Photo, icône de l’onglet, images des projets et CV | `assets/` |
| Couleurs et styles complémentaires | `src/tailwind.css` |
| Menu mobile, navigation, FR / EN et mode clair/sombre | `js/site.js` |

Pour remplacer le CV, dépose le nouveau PDF dans `assets/` sous le nom `CV-Ladylore.pdf`. Le bouton de l’accueil pointera vers ce fichier.

Pour ajuster une compétence, change le nombre dans la balise `<span class="skill-level">` à côté de son nom. La barre s’adapte à ce nombre.

## Recompiler Tailwind

Le CSS est déjà compilé pour ouvrir le portfolio. Si tu modifies les styles ou ajoutes de nouvelles classes Tailwind, lance ces deux commandes dans le terminal de VS Code avec Node.js installé.

```sh
npm install
npm run build
```

Pour compiler automatiquement pendant que tu travailles, lance `npm run watch`.
