# 👼 INS-MV 3 - Générateur de PNJ 😈

Outil web pour le magnifique et délicieusement infâme jeu de rôle français **In Nomine Satanis / Magna Veritas (INS-MV)**, 3ᵉ édition.

Un générateur de PNJ léger, qui tourne entièrement dans le navigateur, sans serveur ni base de données. Il crée en un clic un ange ou un démon de **grade 0 à 3**, cohérent avec son supérieur et son profil, en suivant les règles de création de la version 3.

## 🎲 État actuel

La **v2 du générateur aléatoire de PNJ** est fonctionnelle (v1 : création au grade 0 ; v2 : notion de **grade**) :

- quatre menus déroulants (**camp**, **supérieur**, **profil**, **grade**), chacun pouvant être laissé sur « Aléatoire » ;
- des **grades 0 à 3** : le PNJ est créé au grade 0, puis "vit" des missions qui le font progresser (PP, niveaux de pouvoirs et de talents, nouveaux pouvoirs) ;
- une **aura** angélique ou démoniaque, calculée d'après les PP maximum ;
- 51 supérieurs : 21 archanges et 30 princes-démons ;
- 10 profils inspirés de la v4 (Baroudeur, Sauvage, Filou, Charmeur, Corrupteur, Érudit, Martial, Violent, Missionnaire, Inquisiteur) ;
- une option **« Archétype du supérieur »** : le PNJ prend l'archétype propre à son archange ou à son prince-démon ;
- une fiche complète, avec copie du texte, lien de partage et impression.

## ✨ Ce que génère la fiche

| Élément | Règle appliquée |
| --- | --- |
| Caractéristiques | 6 caractéristiques de 1 à 5 : **20 points pour un ange, 18 pour un démon**, réparties selon les poids du profil |
| Talents | **8 points pour un ange, 12 pour un démon** (coûts 1 / 2 / 4 / 8), tous dépensés ; niveau limité par la caractéristique associée ; schémas de niveaux `[3,3]` ou `[3,2,2]` (anges), `[3,3,3]` ou `[3,3,2,2]` (démons) |
| Pouvoirs | Le **pouvoir spécial du supérieur** (obligatoirement), un tirage au **1d6** sur sa table (s'il retombe sur le pouvoir spécial, celui-ci passe au niveau 2), puis **deux tirages au d666** sur la table générale (doublons relancés), plus éventuelles récompenses de mission |
| Effets des pouvoirs | *Augmentation permanente* (+1 à la caractéristique, maximum 6) ; *Talent* (talent **bonus** de niveau 6, en plus des talents achetés) |
| Limitation | Tirage au **d66** sur la table du camp |
| Point de Vie (PV) | **PV = Force × 3 (ange) ou × 2 (démon)**, règle maison en remplacement de celle sur la division des dégâts par les mêmes facteurs (anges = dégâts/3, démons = dégâts/2) ; appelés officiellement Points de Force (PF) dans les règles de la v3 |
| Points de Pouvoir (PP) | **PP = Volonté + 4**, calculés après les effets des pouvoirs, et avant éventuelles récompenses de mission |
| Récupération des PP | Barème propre au supérieur |
| Grade | Grade 0 = création ; Grade 1 = grade 0 avec au moins une mission réussie à son actif ; Grade 2 = au moins 20PP et/ou 10 pouvoirs ou niveaux de pouvoirs cumulés ; Grade 3 = grade 2 un peu amélioré ; Grades 1 à 3 = missions simulées (récompense au 1d6 + modificateur : niveau de talent, PP, nouveau pouvoir) |
| Aura | Aura Faible (1-10 PP), Moyenne (11-20), Forte (21-40), Très forte (41 et plus) |
| Identité d'incarnation | Nom, prénom, adresse, métier (selon le profil) et apparence |

Chaque pouvoir est préfixé de sa **plage dans la table générale du livre** (`[121-122] Éclair`), ou de `[spé]` pour le pouvoir spécial du supérieur, afin de retrouver facilement la référence en cours de partie.

### Exemple de fiche

```
Pierre Omane — Pompier
Démon de Bélial (Feu) · Grade 0 · profil Martial

FO 2  VO 3  PE 3  AG 4  PR 5  AP 1
PV 4   PP 7

Talents : Esquive (3), Arme de contact (3), Arme d’épaule (3)

Pouvoirs (niveau 1 sauf mention) :
- [spé] Incendie  [supérieur (pouvoir propre)]
- [125-126] Cornes  [supérieur (1d6)]
- [361-362] Liquéfaction  [table générale]
- [411-412] Détection du Bien  [table générale]

Limitation : Membre coupé
Récupération des PP (Belial) : +1 par heure à plus de 120 °C ; …
Graine : 42
```

### Une graine pour chaque PNJ

Chaque génération repose sur une **graine** (générateur pseudo-aléatoire à graine). L'adresse de la page mémorise la graine et les menus choisis : le bouton « Copier le lien » permet de partager un PNJ, qui se régénère à l'identique.

## 🧭 Les profils et les archétypes

Les 10 profils inspirés de la v4 définissent le poids de chaque caractéristique (de 1 à 3), les talents principaux et secondaires, les métiers possibles (Baroudeur : réservé aux anges seulement ; Sauvage et Corrupteur : réservés aux démons seulement).

Chaque supérieur a un **archétype principal** et parfois un **archétype secondaire**, définis dans le guide la de la v4. Avec l'option « Archétype du supérieur », le PNJ prend l'archétype principal (75 % des cas) ou l'archétype secondaire (25 %), ou le principal à 100 % si le supérieur n'en a qu'un. Par exemple, un PNJ de Bélial est le plus souvent Martial, parfois Violent.

## 🧱 Stack technique

- HTML / CSS / JavaScript (ES6+), **Vanilla**, sans dépendance ni étape de build
- Données dans un fichier statique (`data.js`), **aucune base de données**
- 100 % frontend, compatible **GitHub Pages**
- Interface responsive, thème clair ou sombre selon l'appareil, couleur d'accent selon le camp (bleu pour un ange, rouge pour un démon)

## 📂 Architecture

```
index.html   interface (menus, boutons)
styles.css   mise en forme esthétique de l'interface (rendu de la fiche)
engine.js    moteur de génération et règles de création (sans accès au DOM)
grades.js    progression par grades : missions, récompenses, aura
data.js      toutes les données du jeu (objet global DATA)
```

Le code ne contient aucune règle « en dur » qui ne soit pas dans les données : on enrichit le générateur en éditant `data.js`.

### Ce que contient `data.js`

- `reg` : règles de création par camp (points de caractéristiques, points de talents, facteur de PV, schémas de niveaux)
- `pa`, `pd` : tables de pouvoirs des anges et des démons (d666)
- `la`, `ld` : tables de limitations des anges et des démons (d66)
- `tal` : talents, avec leur caractéristique associée
- `sup` : les 51 supérieurs (domaine, camp, archétypes, table 1d6, récupération de PP, description du pouvoir propre)
- `prof` : les 10 profils
- `id` : listes pour l'identité d'incarnation
- `aa`, `ad` : attributs de chaque pouvoir (caractéristique associée, pouvoir sans niveau) pour les anges et les démons
- `grades` : poids du tirage de grade, missions, seuils du grade 2, parts des sources de pouvoirs
- `arch2` : probabilité de l'archétype secondaire (option « Archétype du supérieur »)

### Ajouter un supérieur ou un profil

- **Supérieur** : ajouter un objet dans `sup` avec `n` (nom), `c` (`"ange"` ou `"démon"`), `d` (domaine), `p1` / `p2` (archétypes), `t` (les 6 entrées de la table 1d6, la sixième étant le pouvoir spécial du supérieur), `r` (méthode de récupération de PP) et `x` (détails du pouvoir spécial).
- **Profil** : ajouter une entrée dans `prof` (poids des caractéristiques, talents principaux et secondaires, camps autorisés, métiers).

Les noms de pouvoirs de la table 1d6 doivent reprendre exactement ceux des tables générales (`pa` / `pd`), sinon la détection des doublons et la numérotation ne fonctionnent pas.

## ✅ Tests

Le moteur embarque un auto-test. Dans la console du navigateur :

```js
selfTest(100)
```

Il génère des milliers de PNJ (tous grades) et vérifie, entre autres : la somme des caractéristiques, le budget de talents exactement dépensé, le plafond des talents, le pouvoir propre toujours présent, l'absence de doublons de pouvoirs, la couverture complète des tables d666 et d66, ainsi que les règles de grade (grade 1 sous les seuils, grade 2 et 3 au-dessus, niveaux plafonnés par les caractéristiques).

## 🚀 Utilisation

- **En ligne** : via GitHub Pages (https://alexisboucherie.github.io/insmv3-character-gen/).
- **En local** : télécharger le projet et ouvrir `index.html` dans un navigateur. Les données étant chargées comme des scripts, aucun serveur n'est nécessaire.

## 🛣️ Pistes d'évolution

- **Constructeur pas à pas** : un second outil, distinct du générateur aléatoire, pour concevoir un personnage de façon guidée, en s'appuyant sur le même socle de données.
- **Noms de grade** : chaque supérieur a ses propres noms de grade et pouvoirs annexes (champ `g` de `data.js`, optionnel) ; à défaut, la fiche affiche « Pouvoir de grade N ».
- **Ressources** : *Couverture* et *Planque* donnent aussi des talents bonus dans les règles ; non gérés pour l'instant.
- **Pouvoirs spéciaux** : les fiches affichent un résumé ; le texte complet est à consulter dans le livre de règles ou sur le wiki.
- **Données** : migration éventuelle vers des fichiers JSON séparés.

## 📖 Sources et droits

Les règles et les tables sont reprises du wiki [insmv.altay.fr](https://insmv.altay.fr/doku.php?id=start), copie fidèle des règles de la v3. Les profils sont tirés de la v4.

> INS/MV est un jeu de CROC sur une idée originale de CROC et Zlika, avec la participation éclairée de G.E. Ranne, rendu disponible sur le site https://www.xxiemeciel.com/. Tous les droits appartiennent aux auteurs respectifs.

## 📜 Licence

Projet de fan, non affilié aux éditeurs d'INS-MV.
