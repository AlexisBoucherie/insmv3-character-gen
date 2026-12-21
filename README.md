# 👼 INS-MV 3 - Générateur de PNJ ange ou démon 😈

Outil web pour le magnifique et délicieusement infâme jeu de rôle français **In Nomine Satanis / Magna Veritas (INS-MV)**, 3ᵉ édition.

Un générateur de PNJ léger, qui tourne entièrement dans le navigateur, sans serveur ni base de données. Il crée en un clic un ange ou un démon de **grade 0**, cohérent avec son supérieur et son profil, en suivant les règles de création de la version 3.

## 🎲 État actuel

La **v1 du générateur aléatoire de PNJ** est fonctionnelle :

- trois menus déroulants (**camp**, **supérieur**, **profil**), chacun pouvant être laissé sur « Aléatoire » ;
- 51 supérieurs : 21 archanges et 30 princes-démons ;
- 10 profils (Baroudeur, Sauvage, Filou, Charmeur, Corrupteur, Érudit, Martial, Violent, Missionnaire, Inquisiteur) inspirés de la v4 ;
- une option **« Archétype du supérieur »** : le PNJ prend l'archétype principal ou secondaire propre à son archange ou à son prince-démon ;
- une fiche complète, avec copie du texte, lien de partage et impression.

## ✨ Ce que génère la fiche

| Élément | Règle appliquée |
| --- | --- |
| Caractéristiques | 6 caractéristiques de 1 à 5 : **20 points pour un ange, 18 pour un démon**, réparties selon les poids du profil associé |
| Talents | **8 points pour un ange, 12 pour un démon** (coûts 1 / 2 / 4 / 8), tous dépensés ; niveau limité par la caractéristique associée ; schémas de niveaux `[3,3]` ou `[3,2,2]` (anges), `[3,3,3]` ou `[3,3,2,2]` (démons) |
| Pouvoirs* | Le **pouvoir spécial du supérieur** (toujours), un tirage au **1d6** sur sa table (s'il retombe sur le pouvoir spé, celui-ci passe au niveau 2), puis **deux tirages au d666** sur la table générale (doublons relancés) |
| Effets des pouvoirs | *Augmentation permanente* (+1 à la caractéristique, maximum 6) ; *Talent* (talent **bonus** de niveau 6, en plus des talents achetés) |
| Limitation | tirage au **d66** sur la table du camp |
| PV** et PP | **PV = Force × 3 (ange) ou × 2 (démon)**, **PP = Volonté + 4**, calculés après les effets des pouvoirs |
| Récupération des PP | barème propre au supérieur |
| Identité d'incarnation | nom, prénom, adresse, métier (selon le profil) et apparence |

*Chaque pouvoir est préfixé de sa **plage dans la table générale du livre** (`[121-122] Éclair`), ou de `[spé]` pour le pouvoir propre du supérieur, afin de retrouver facilement la référence en cours de partie.

**Les règles officielles utilisent la notion de Points de Force (PF), traduits ici par Points de Vie (PV), par habitude personnelle. De même, leur calcul découle d'une règle maison qui remplace celle de la division des dégâts par ces mêmes facteurs (anges = dgts/3, démons = dgts/2).

### Exemple de fiche

```
Pierre Omane — pompier
Démon de Bélial (Feu) · profil Martial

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

Inspirés des règles de la v4, les 10 profils définissent le poids de chaque caractéristique (de 1 à 3), les talents principaux et secondaires, les métiers possibles et le camp autorisé (Baroudeur : anges seulement ; Sauvage et Corrupteur : démons seulement).

Chaque supérieur a un **archétype principal** et parfois un **archétype secondaire**. Avec l'option « Archétype du supérieur », le PNJ prend l'archétype principal (75 % des cas) ou l'archétype secondaire (25 %), ou le principal à 100 % si le supérieur n'en a qu'un. Par exemple, un PNJ de Bélial est le plus souvent Martial, parfois Violent.

## 🧱 Stack technique

- HTML / CSS / JavaScript (ES6+), **Vanilla**, sans dépendance ni étape de build
- Données dans un fichier statique (`data.js`), **aucune base de données**
- 100 % frontend, compatible **GitHub Pages**
- Interface responsive, thème clair ou sombre selon l'appareil, couleur d'accent selon le camp (bleu pour un ange, rouge pour un démon)

## 📂 Architecture

```
index.html   interface (menus, rendu de la fiche, boutons)
engine.js    moteur de génération et règles de création (sans accès au DOM)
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

### Ajouter un supérieur ou un profil

- **Supérieur** : ajouter un objet dans `sup` avec `n` (nom), `c` (`"ange"` ou `"demon"`), `d` (domaine), `p1` / `p2` (archétypes), `t` (les 6 entrées de la table 1d6, la sixième étant le pouvoir propre), `r` (récupération de PP) et `x` (détails du pouvoir propre).
- **Profil** : ajouter une entrée dans `prof` (poids des caractéristiques, talents principaux et secondaires, camps autorisés, métiers).

Les noms de pouvoirs de la table 1d6 doivent reprendre exactement ceux des tables générales (`pa` / `pd`), sinon la détection des doublons et la numérotation ne fonctionnent pas.

## ✅ Tests

Le moteur embarque un auto-test. Dans la console du navigateur :

```js
selfTest(100)
```

Il génère des milliers de PNJ et vérifie, entre autres : la somme des caractéristiques, le budget de talents exactement dépensé, le plafond des talents, le pouvoir propre toujours présent, l'absence de doublons de pouvoirs, la couverture complète des tables d666 (pouvoirs) et d66 (limitations).

## 🚀 Utilisation

- **En ligne** : via GitHub Pages.
- **En local** : ouvrir `index.html` dans un navigateur. Les données étant chargées comme des scripts, aucun serveur n'est nécessaire.

## 🛣️ Pistes d'évolution

- **Constructeur pas à pas** : un second outil, distinct du générateur aléatoire, pour concevoir un personnage de façon guidée, en s'appuyant sur le même socle de données.
- **Générateurs d'humains** : un outil pour générer à la volée des PNJ tout ce qu'il y a de plus humain
- **Générateurs de PNJ de la Troisième Force** : un outil pour générer des PNJ membres de la Troisième Force (vikings, elfes, nains, fées, psys...)
- **Pouvoirs propres** : les fiches affichent un résumé ; le texte complet est à consulter dans le livre de règles ou sur le wiki.
- **Identité d'incarnation** : listes de noms, de rues et de métiers à enrichir.
- **Données** : migration éventuelle vers des fichiers JSON séparés.

## 📖 Sources et droits

Les règles et les tables sont reprises du wiki [insmv.altay.fr](https://insmv.altay.fr/doku.php?id=start), copie fidèle des règles de la version 3.

> INS/MV est un jeu de CROC sur une idée originale de CROC et Zlika, avec la participation éclairée de G.E. Ranne, rendu disponible sur le site https://www.xxiemeciel.com/. Tous les droits appartiennent aux auteurs respectifs.

## 📜 Licence

Projet de fan, non affilié aux éditeurs d'INS-MV.
