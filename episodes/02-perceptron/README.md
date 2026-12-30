# Épisode 02 : le perceptron

**Comment un seul neurone décide-t-il, et comment apprend-il ?** Vidéo (13 min 06) : [YouTube](https://youtu.be/hYzsgIuj3B4) ou [TikTok](https://www.tiktok.com/@kiunda3/video/7725027821843664150).

- **Avant de commencer :** savoir additionner et multiplier. L'[épisode 01](../01-introduction/README.md) aide, sans être obligatoire.
- **À la fin :** tu sauras lire l'équation d'un neurone, suivre son apprentissage à la main et dire où il se bloque.
- **Sans le son :** lis la [transcription](TRANSCRIPTION.md).

## Lancer le code

Python seul suffit, sans rien installer d'autre. Depuis le dossier `ourneuron` :

```bash
python episodes/02-perceptron/01_decision.py
python episodes/02-perceptron/02_apprentissage.py
python episodes/02-perceptron/03_trois_neurones.py
```

Résultat attendu :

```text
couleur 4 | mollesse 3 | somme 3 | mûre
couleur 4 | mollesse 1 | somme -1 | pas mûre

tour 1 | erreurs 4 | w1 -1 w2 0 b -2
tour 2 | erreurs 4 | w1 -2 w2 0 b -4
tour 3 | erreurs 3 | w1 1 w2 1 b -5
tour 4 | erreurs 0 | w1 1 w2 1 b -5
Mangues jamais vues :
(3, 4) mûre
(2, 1) pas mûre

Un neurone, tour 1000 | erreurs : 4
Trois neurones | erreurs : 0
```

La même chose, pas à pas : [01_decision.ipynb](01_decision.ipynb), [02_apprentissage.ipynb](02_apprentissage.ipynb), [03_trois_neurones.ipynb](03_trois_neurones.ipynb).

## De la vidéo au code

| Dans la vidéo | Ici |
|---|---|
| 01:24 · La mangue du marché | Les notes (4, 3) et (4, 1) de `01_decision.py`. |
| 02:52 · « 4 plus 6 égale 10 » | La ligne `somme` de `01_decision.py`. |
| 04:26 · « Allumé ou éteint » | La ligne `if somme > 0`. |
| 06:09 · Le cahier de six exercices | La liste `mangues` de `02_apprentissage.py`. |
| 06:50 · L’erreur et la correction | Les lignes `erreur`, `w1`, `w2` et `b`. |
| 08:09 · Quatre, quatre, trois, aucune | Le résultat affiché par `02_apprentissage.py`. |
| 08:48 · Une limite, puis une équipe | `03_trois_neurones.py`, avec la mangue (4, 5). |

## Les fiches

Une page chacune, avec un exercice : [l'équation](fiches/fiche_01_equation.md), [l'apprentissage](fiches/fiche_02_apprentissage.md), [la limite](fiches/fiche_03_limite.md).

## Les animations

Télécharge le dépôt, puis ouvre `animations/index.html` dans ton navigateur : les animations se rejouent image par image, sans connexion. Les passages face caméra, la voix et la musique n'y sont pas.

| Fichier | Contenu |
|---|---|
| `commun.js` | la profondeur, les matières, les sous-titres |
| `objets.js` | la mangue, la main, la fiche, l'équation, le neurone |
| `scenes_gestes.js` | les situations vécues : la voiture et le ballon, le saut, la montagne |
| `scenes_calcul.js` | décider : les notes, les poids, le biais, l'équation |
| `scenes_apprendre.js` | apprendre : le cahier, l'erreur, la limite, les trois neurones |
| `scenes_profond.js` | le plan continu, de la mangue au réseau en couches |
| `scenes.js` | l'ordre des scènes |
| `donnees.js` | les instants de la voix et les nombres calculés |

## Réel ou illustré ?

- **Réel :** tous les nombres du calcul et de l'apprentissage. Ils viennent des trois codes de ce dossier.
- **Inventé pour la leçon :** les notes des mangues. Personne n'a mesuré ces fruits.
- **Illustré :** la main, la voiture, le robot, la maison, la cuisine et le grand réseau en couches de la fin, qui n'a pas été entraîné.

## À toi d'essayer

1. **Facile :** avec les nombres de `01_decision.py`, une mangue notée 3 en couleur et 2 en mollesse est-elle mûre ? Calcule à la main, puis vérifie.
2. **Moyen :** dans `02_apprentissage.py`, lis le cahier à l'envers. Le neurone trouve-t-il les mêmes nombres ?
3. **Défi :** avec la mangue trop molle, combien de fautes fait le meilleur neurone seul ? Essaie tous les réglages.

[Voir les solutions](solutions.py)

## Ce que cela ne prouve pas

- Six exemples et deux mangues nouvelles ne suffisent pas à juger un vrai modèle.
- « Toute seule » ne veut pas dire sans aide : la machine reçoit des exemples corrigés et une règle de correction que nous avons écrite.
- Les trois neurones du dernier code sont réglés à la main. Ils n'ont pas appris.

**Suite :** notre neurone sait qu'il s'est trompé, mais pas de combien. On apprend à mesurer l'erreur, puis à la faire descendre.
