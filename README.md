# bessastien-portfolio

Le portfolio de Sébastien Dabert, en ligne sur [portfolio.bessastien.fr](https://portfolio.bessastien.fr).

Il est fait en Angular avec Bun, et construit avec [bessastien-ds](https://github.com/Bessastien/bessastien-ds), mon design system en pâte à modeler, que vous pouvez voir sur [ds.bessastien.fr](https://ds.bessastien.fr).

## Comment c'est fait

- **Pages générées à l'avance** : toutes les pages existent en HTML, en français (`/fr`) et en anglais (`/en`). Pas de serveur ni de base de données, Netlify sert les fichiers.
- **Textes et projets** : `src/content/fr.json` et `src/content/en.json`. Pour changer un texte ou ajouter un projet, il suffit de modifier ces deux fichiers, dans le même ordre.
- **Captures** : `public/projects/`. **CV** : `public/cv/`, référencés dans `journey.cvs`.
- **Formulaire de contact** : Netlify Forms (formulaire `contact`).
- **Design system** : sous-module Git dans `ds/`, importé sous le nom `bessastien-ds`.

## Lancer en local

```bash
git clone --recurse-submodules https://github.com/Bessastien/bessastien-portfolio.git
cd bessastien-portfolio
bun install
bun start
```

Le site s'ouvre sur http://localhost:4200/en.

- `bun run test -- --watch=false` : tests unitaires
- `bun run build` : génère le site dans `dist/bessastien-portfolio/browser`
- `git submodule update --remote ds` : récupère la dernière version du design system

## Licence

Code sous licence MIT. Les textes, captures et le CV restent à Sébastien Dabert.
