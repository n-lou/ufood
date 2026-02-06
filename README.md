# vue-starter

Kit de départ préconfiguré utilisant [create-vue](https://github.com/vuejs/create-vue/), [ESLint](https://eslint.org/) avec [Prettier](https://prettier.io/) et [Vitest](https://vitest.dev/).

## Prérequis

- Git [Windows](http://www.git-scm.com/book/en/Getting-Started-Installing-Git#Installing-on-Windows), [Mac](http://www.git-scm.com/book/en/Getting-Started-Installing-Git#Installing-on-Mac), [Linux](http://www.git-scm.com/book/en/Getting-Started-Installing-Git#Installing-on-Linux)
- [Node.js](https://nodejs.org/en/) (version LTS recommandée)

Vérifier que Node est installé avec la commande :

```bash
node -v
```

Vérifier que Node est installé avec la commande:

```bash
npm -v
```

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

## Livrable 1

Pour lancer l'application, il faut exécuter la commande suivante :

```bash
npm install
npm run dev
```

Une fois exécuté, il faut aller sur http://localhost:5174/ dans votre navigateur pour voir l'application.

### Utilisation de base de l'application

#### Chercher des restaurants avec la barre de recherche

Saisir le nom d'un restaurant dans la barre de recherche.
Il est possible de naviguer dans les suggestions avec les flèches du clavier et de valider avec la touche "Entrée".

<p>
  <img src="./docs/images/searchBar.png" alt="Logo" width="300">
</p>

#### Rechercher par prix ou type de repas

Il est possible de filtrer les restaurants par prix ou type de repas en utilisant les filtres situés en haut sur la page `home`.

<p>
  <img src="./docs/images/searchFilter.png" alt="Logo" width="500">
</p>

#### Accéder à la page du profil utilisateur

Pour se rendre à la page de profil de l'utilisateur courrant, il suffit de cliquer sur l'image de profil dans la barre de menu et sélectionner `user profile`.

<p>
  <img src="./docs/images/userMenu.png" alt="Logo" width="200">
</p>

#### Accéder à la page d'un restaurant

Pour vous rendre sur la page d'un restaurant, vous pouvez effectuer une recherche dans la barre de recherche ou cliquer sur l'un des restaurants de la page d'accueil.

Sur la page du restaurant, vous verrez la carte. Vous pouvez obtenir l'itinéraire à partir de votre position actuelle en cliquant sur **Get directions**.

### Framework et librairies utilisées

- axios : 1.13.4
- leaflet : 1.9.4
- leaflet-routing-machine : 3.2.12
- lucide-vue-next : 0.563.0
- daisyui : 5.5.14
- tailwindcss : 4.1.18

## Notes
