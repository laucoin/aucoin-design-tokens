# Aucoin Design Tokens

[![W3C Design Tokens](https://img.shields.io/badge/W3C-Design_Tokens-005A9C?logo=w3c&logoColor=white)](https://www.designtokens.org)
[![Style Dictionary](https://img.shields.io/badge/Style_Dictionary-1E1E1E)](https://styledictionary.com)
[![Flutter](https://img.shields.io/badge/Flutter-02569B?logo=flutter&logoColor=white)](https://flutter.dev)

## Ce dépôt 📖

Jetons de design personnels : couleurs, typographie, espacements, rayons, ombres, animations, style des composants et
personnages. Une seule source, plusieurs sorties : un package Dart (thème Flutter) et des variables CSS.

Le logo Aucoin est ici ; celui d'un produit utilise ces jetons et reste dans le dépôt du produit.

| Dossier   | Contenu                                                           |
| --------- | ----------------------------------------------------------------- |
| `tokens/` | Source : JSON au format W3C Design Tokens, un fichier par famille |
| `dart/`   | Package Flutter généré                                            |
| `css/`    | Variables CSS générées, gestes des personnages (`characters.css`) |

Instructions pour les agents IA, en anglais : [CLAUDE.md](CLAUDE.md). Elles s'appuient en partie sur la configuration
globale de [Ponos](https://github.com/laucoin/Ponos), dépôt privé : format de réponse, rédaction des issues, livraison,
relecture. Ce dépôt ne garde que ce qui lui est propre.

## Comment l'utiliser ? ⚙️

### Depuis une app Flutter

Dépendance git épinglée sur un tag, dans `pubspec.yaml` :

```yaml
dependencies:
  aucoin_design_tokens:
    git:
      url: https://github.com/laucoin/aucoin-design-tokens.git
      path: dart
      ref: 0.1.0
```

Les couleurs existent en deux classes, `LightColors` et `DarkColors`, les ombres aussi, `LightShadows` et
`DarkShadows` ; le reste est dans `DesignTokens`. Les personnages sont des chaînes SVG dans `LightCharacters` et
`DarkCharacters`, à afficher avec `flutter_svg` :
`SvgPicture.string(LightCharacters.athena, semanticsLabel: 'Athéna')`.

Le paquet déclare la police Inter en `ttf`, graisses 400, 500, 600 et 700 : l'app ne copie aucun fichier et la nomme
avec son paquet : `TextStyle(fontFamily: DesignTokens.textBodyFontFamily, package: 'aucoin_design_tokens')`.

### Depuis une page web

La [page de documentation](https://laucoin.github.io/aucoin-design-tokens/) montre chaque jeton et n'utilise que les
variables CSS, les gestes des personnages et les polices du dépôt. Fichiers publiés : `css/`, `fonts/`, `json/` et
`svg/` sous `/latest/` et sous `/X.Y.Z/` pour chacune des 5 dernières versions. Chaque PR ouverte a son aperçu sous
`/pr-preview/pr-<n°>/`.

```html
<link rel="stylesheet" href="css/tokens.css" /> <link rel="stylesheet" href="css/dark.css" />
```

Le thème sombre s'active avec `data-theme="dark"` sur un élément parent.

#### Afficher un personnage animé

`css/characters.css` anime les dessins de `svg/`, avec les durées de `css/tokens.css` :

```html
<link rel="stylesheet" href="css/tokens.css" />
<link rel="stylesheet" href="css/characters.css" />

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="Athéna">
	<!-- suite de svg/light/athena.svg -->
</svg>
```

- Le contenu du fichier SVG s'insère dans la page : dans une balise `<img>`, le personnage reste immobile.
- Les couleurs sont dans le dessin : prendre `svg/light/` en thème clair, `svg/dark/` en thème sombre.
- Dans un web component, `characters.css` se charge dans le shadow DOM, à côté du SVG ; `tokens.css` reste dans la page.
- Le personnage reste immobile si l'utilisateur a demandé de réduire les animations (`prefers-reduced-motion`).

### Depuis un projet npm

Chaque version `X.Y.Z` est publiée sur GitHub Packages sous `@laucoin/aucoin-design-tokens@X.Y.Z`, avec `css/`,
`fonts/`, `json/`, `png/` et `svg/`. Seules les 5 dernières versions y restent ; leurs notes sont dans
[CHANGELOG.md](CHANGELOG.md).
Le registre demande un jeton GitHub avec le droit `read:packages`, passé par `NODE_AUTH_TOKEN`, dans le `.npmrc` du
projet :

```ini
@laucoin:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Installer en version exacte :

```shell
pnpm add -E @laucoin/aucoin-design-tokens
```

Chaque fichier s'importe par son chemin : `@laucoin/aucoin-design-tokens/css/tokens.css`,
`@laucoin/aucoin-design-tokens/css/characters.css`, `@laucoin/aucoin-design-tokens/json/dark.json`,
`@laucoin/aucoin-design-tokens/svg/light/athena.svg` et, pour un email seulement,
`@laucoin/aucoin-design-tokens/png/light/aucoin.png`.

La police Inter est livrée en `woff2` pour le web, sans CDN, avec sa licence SIL Open Font License (les mêmes glyphes
en `ttf` sont dans le paquet Dart) :
`@laucoin/aucoin-design-tokens/fonts/fonts.css` déclare les `@font-face` en chemins relatifs.

### Logo

Les marques d'Aucoin forment une famille : des angles autour d'un point framboise. Le point, l'épaisseur du trait et les
bouts carrés sont communs ; le nombre d'angles, leur ouverture et leur orientation sont propres à chaque marque.

| Fichier, dans `svg/light/` et `svg/dark/` | Usage                                                                       |
| ----------------------------------------- | --------------------------------------------------------------------------- |
| `aucoin.svg`                              | Sur un fond neutre : `color.background.default` ou `color.background.panel` |
| `aucoin-on-fill.svg`                      | Sur une couleur `color.role.*.fill`, où le point framboise se perdrait      |

Taille minimale : 20 px.

Le SVG est le format à utiliser partout, sauf dans un email : beaucoup de messageries ne l'affichent pas. Pour ce seul
usage, les mêmes fichiers existent en PNG dans `png/light/` et `png/dark/` : fond transparent, 160 px de côté, à afficher
à 80 px au plus. Ils ne suivent pas le mode de la messagerie : écrire aussi la couleur du fond dans l'email.

#### Créer une variante

Le logo d'un produit suit ces règles et reste dans le dépôt du produit.

- **Fixe** :
  - un cadre de 100 × 100, sans fond dessiné ;
  - des angles seulement, sans courbe, au trait de 11 et aux bouts carrés ;
  - un seul point rond, de rayon 7,5, entouré par les angles.
- **Libre** : le nombre d'angles, leur ouverture, leur orientation et la position du point.
- **Petite version**, facultative, pour 24 px et moins : le même dessin au trait de 14. Taille minimale : 16 px.

| Version                                   | Angles                                                                                         | Point                    |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------ |
| Sur un fond neutre                        | `color.text.primary`                                                                           | `color.character.accent` |
| Sur un fond de couleur                    | `color.role.on-fill`                                                                           | `color.role.on-fill`     |
| Logiciel d'un produit, sur un fond neutre | Un angle en `color.role.*.fill`, les autres en retrait, en `color.border.default`              | `color.character.accent` |
| Logiciel d'un produit, sur sa couleur     | Un angle en `color.role.on-fill`, les autres en retrait, dans la même couleur à 35 % d'opacité | `color.role.on-fill`     |

- Chaque version existe en clair et en sombre, et ses couleurs sont toujours celles d'un jeton.
- Les angles qui font reconnaître le logo ont un contraste d'au moins 3:1 avec le fond. Les angles en retrait peuvent
  être en dessous : le nom du logiciel est écrit à côté ou donné au lecteur d'écran. Le point aussi : il est à 2,92:1
  sur `color.background.panel` en sombre, et les angles suffisent à reconnaître le logo.

Avant d'adopter une variante, vérifier qu'elle :

- se distingue des autres logos de la famille à 20 px ;
- se lit en clair, en sombre et sur un fond de couleur ;
- porte le nom du produit pour un lecteur d'écran.

### Règles d'usage

- Taille de texte minimale : 14 px.
- Arrondis concentriques : arrondi intérieur = arrondi extérieur moins la marge (carte 8, marge 4 → bouton 4).
- La couleur d'accent reste une touche, jamais une surface.

### Prérequis pour contribuer

- [NVM](https://github.com/nvm-sh/nvm) pour Node (version dans [`.nvmrc`](.nvmrc)) et [pnpm](https://pnpm.io/installation)

#### Versions supportées

| Outil   | Minimum                     | Politique                               |
| ------- | --------------------------- | --------------------------------------- |
| Node    | Celle de [`.nvmrc`](.nvmrc) | LTS seulement, montée par une PR dédiée |
| Flutter | 3.50                        | Dernière stable                         |

### Installer

1. Cloner ce dépôt avec :
   ```shell
   git clone git@github.com:laucoin/aucoin-design-tokens.git
   ```
2. Se placer dans le répertoire du projet
   ```shell
   cd aucoin-design-tokens/
   ```
3. Installer Node et les dépendances
   ```shell
   nvm install && corepack enable pnpm && pnpm install
   ```
4. Générer les sorties et lancer le test de contraste
   ```shell
   pnpm build && pnpm test
   ```
5. Activer les hooks git : message de commit en Conventional Commits, confirmation avant un push sur `main`, un push
   forcé ou une suppression de branche
   ```shell
   git config core.hooksPath .githooks
   ```

## Contribuer 💻

La branche `main` contient la dernière version des jetons. Chaque version publiée porte un tag `X.Y.Z`, sans préfixe.

> [!WARNING]
> Tout développement doit être fait sur une branche séparée : chaque changement atteint `main` via une pull request.

| Élément | Nommage                                                                   | Exemple                                 |
| ------- | ------------------------------------------------------------------------- | --------------------------------------- |
| Branche | `<pseudo>/<type>/<n° issue>`, `ai/…` pour l'IA                            | `laucoin/feat/4`                        |
| Commit  | [Conventional Commits](https://www.conventionalcommits.org/) + n° d'issue | `feat(#4): ajoute la couleur framboise` |
| PR      | Vers `main`, titrée comme un commit, avec le niveau de version attendu    | `feat(#4): ajoute la couleur framboise` |
| Version | Tag [semver](https://semver.org/lang/fr/) `X.Y.Z` posé à la release       | `0.1.0`                                 |

| Changement                | Version   |
| ------------------------- | --------- |
| Jeton supprimé ou renommé | Majeure   |
| Jeton ajouté              | Mineure   |
| Valeur modifiée           | Correctif |

#### Publier une version

1. Lancer le workflow `Release` à la main sur `main` : il calcule la version depuis les commits, pose le tag `X.Y.Z`,
   met à jour `CHANGELOG.md` et crée la release GitHub. Sans nouveau commit à publier, il s'arrête là.
2. `Release` appelle `Publish` avec ce tag : package sur GitHub Packages, retrait des anciennes versions, puis page de
   documentation.

En cas d'échec, rien n'est à supprimer :

- **Le tag existe, mais le package n'est pas en ligne** : lancer `Publish` à la main (« Run workflow ») en choisissant
  le tag `X.Y.Z` à la place de `main`. À faire avant de publier une version plus récente : npm refuse ensuite la plus
  ancienne. Relancer `Release` ne publierait rien.
- **Le job `publish` a réussi, mais la suite a échoué** : dans le run en échec, « Re-run failed jobs ». Relancer
  `Publish` depuis le tag échouerait, car une version déjà publiée est refusée.

Une relance utilise les workflows du tag, pas ceux de `main` : si l'erreur vient du workflow lui-même, la corriger puis
publier une nouvelle version. Les tags jusqu'à `1.1.0`, antérieurs à `Publish`, ne se relancent pas. Si `Release` a
échoué avant de créer la release GitHub, la créer à la main depuis le tag.

#### Règles

- Les jetons s'écrivent dans `tokens/`, les gestes des personnages dans `css/characters.css` ; le reste de `css/` et les
  sources Dart de `dart/lib/src/` sont générés.
- Issues et pull requests suivent les gabarits de [`.github/`](.github).

## Contributeurs 🧑‍💻

<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://doc.laucoin.fr/resume"><img src="https://avatars.githubusercontent.com/u/31480129?v=4?s=100" width="100px;" alt="Luc AUCOIN"/><br /><sub><b>Luc AUCOIN</b></sub></a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://claude.ai"><img src="https://github.com/anthropics.png" width="100px;" alt="Claude"/><br /><sub><b>Claude</b></sub></a><br />un ami fidèle</td>
    </tr>
  </tbody>
</table>
