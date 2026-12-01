# Portfolio · Mathis Bichet

Mon portfolio de développeur, étudiant à **42 Lyon** : présentation, compétences, projets, parcours et contact.

![Page d'accueil du portfolio](docs/screenshots/accueil.jpg)

<table>
  <tr>
    <td width="32%"><img src="docs/screenshots/mobile.jpg" alt="Version mobile du portfolio"></td>
    <td>
      <strong>Points clés</strong>
      <ul>
        <li>Une <strong>fourmi de Langton</strong> tourne en direct sur l'accueil, clin d'œil à mon projet <a href="https://github.com/JusDeTomat/Langtons-Ant">Langtons-Ant</a></li>
        <li>Site statique très léger : presque aucun JavaScript, images converties en WebP</li>
        <li>Animations au scroll en CSS pur, menu mobile sans JS</li>
        <li>Responsive, accessible (navigation clavier, <code>prefers-reduced-motion</code>)</li>
        <li>SEO : balises meta, Open Graph, données structurées, sitemap</li>
      </ul>
    </td>
  </tr>
</table>

<details>
<summary>Voir la page complète</summary>

![Page complète du portfolio](docs/screenshots/page-complete.jpg)

</details>

## Technologies

- [Astro](https://astro.build) : génération du site statique
- [Tailwind CSS](https://tailwindcss.com) v4 : styles
- Polices Inter et JetBrains Mono, hébergées avec le site

## Lancer le projet

### 1. Prérequis

- [Node.js](https://nodejs.org) version 22.23 ou plus récente (vérifier avec `node -v`)
- [Git](https://git-scm.com)

### 2. Récupérer le code

```bash
git clone https://github.com/JusDeTomat/Portfolio.git
cd Portfolio
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer en local

```bash
npm run dev
```

Puis ouvrir <http://localhost:4321> dans le navigateur. La page se recharge automatiquement à chaque modification.

### 5. Construire la version de production

```bash
npm run build
```

Le site final est généré dans le dossier `dist/`. Pour le tester avant de le mettre en ligne :

```bash
npm run preview
```

## Modifier le contenu

Tout le texte du site (présentation, compétences, projets, parcours, contact) se trouve dans un seul fichier :

```
src/data/site.ts
```

Pour ajouter une capture d'écran à un projet, placer l'image dans `src/assets/projects/` puis l'importer en haut de `site.ts`.

## Structure

```
src/
├── assets/projects/   captures d'écran des projets
├── components/        sections du site (Hero, About, Projects…)
├── data/site.ts       tout le contenu
├── layouts/           structure HTML commune et SEO
├── pages/index.astro  page d'accueil
└── styles/global.css  thème et styles globaux
```

## Licence

[MIT](LICENSE)
