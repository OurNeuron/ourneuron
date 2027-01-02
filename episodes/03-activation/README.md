# Épisode 03 : les fonctions d'activation

**Comment apprendre à un neurone à dire « presque » ?** Vidéo (9 min 15) : bientôt en ligne.

- **Avant de commencer :** avoir vu l'[épisode 02](../02-perceptron/README.md). On garde la même mangue et les mêmes réglages.
- **À la fin :** tu sauras reconnaître quatre fonctions d'activation, dire pourquoi un réseau en a besoin et mesurer une erreur.
- **Sans le son :** lis la [transcription](TRANSCRIPTION.md).

## Lancer le code

Python seul suffit, sans rien installer d'autre. Depuis le dossier `ourneuron` :

```bash
python episodes/03-activation/activations.py
```

Résultat attendu :

```text
mangue       z  seuil  sigmoïde   tanh  ReLU
souple       3      1      0.95   1.00     3
presque     -1      0      0.27  -0.76     0
toute dure  -4      0      0.02  -1.00     0
toucher 1 | sans activation 1 | avec ReLU 1
toucher 3 | sans activation 3 | avec ReLU 3
toucher 5 | sans activation 5 | avec ReLU 1
aujourd'hui    11%
dans 2 jours   83%
plus tard       4%
trop tard       2%
mangue      écart   carré
souple       0.05  0.0022
presque     -0.27  0.0723
toute dure  -0.02  0.0003
perte : 0.025
```

La même chose, pas à pas : [activations.ipynb](activations.ipynb).

## De la vidéo au code

| Dans la vidéo | Ici |
|---|---|
| 00:28 · Les deux mangues, −1 et −4 | La ligne `z = 1 * couleur + 2 * toucher - 7`. |
| 00:58 · L'interrupteur | La fonction `seuil`. |
| 02:02 · 0,95, 0,27 et 0,02 | La fonction `sigmoide` et le premier tableau. |
| 02:58 · L'arbre dans le vent | `tanh`, fournie par Python. |
| 04:14 · ReLU de −1 et de 3 | La fonction `relu`. |
| 05:44 · « La ligne peut enfin tourner » | La ligne `avec = relu(toucher) - 2 * relu(toucher - 3)`. |
| 06:34 · « Dans deux jours reçoit 83 % » | La fonction `softmax` et les quatre scores. |
| 07:25 · L'écart, le carré, la perte | Le dernier bloc de `activations.py`. |

## Les fiches

Une page chacune, avec un exercice : [les quatre fonctions](fiches/fiche_01_quatre_fonctions.md), [pourquoi on en a besoin](fiches/fiche_02_pourquoi.md), [mesurer l'erreur](fiches/fiche_03_erreur.md).

## Les animations

Télécharge le dépôt, puis ouvre `animations/index.html` dans ton navigateur : les animations se rejouent image par image, sans connexion. Les passages face caméra, la voix et la musique n'y sont pas.

| Fichier | Contenu |
|---|---|
| `commun.js` | la profondeur, les matières, les sous-titres |
| `objets.js` | la mangue, l'équation, le neurone |
| `nature.js` | le soleil, l'arbre, la graine, la rivière, les courbes, les grands titres |
| `scenes_fonctions.js` | les deux mangues, l'interrupteur, sigmoïde, tanh, ReLU |
| `scenes_besoin.js` | la plante, la ligne qui tourne, softmax, l'erreur, le résumé |
| `scenes.js` | l'ordre des scènes |
| `donnees.js` | les instants de la voix et les titres |

## Réel ou illustré ?

- **Réel :** les courbes et les nombres. Ils viennent des formules de `activations.py`.
- **Choisi à la main :** les réglages du neurone et les deux neurones ReLU. Ils n'ont pas appris.
- **Inventé pour la leçon :** les notes des mangues et les quatre scores de softmax.
- **Illustré :** le soleil, l'arbre, la graine, la rivière et la plante. Ils montrent la forme d'une courbe, pas une mesure de la nature.

## À toi d'essayer

1. **Facile :** une mangue notée 3 en couleur et 2 au toucher. Quel est son score ? Que répond la sigmoïde ?
2. **Moyen :** un neurone calcule 3x + 1, le suivant multiplie ce résultat par 2 puis retire 5. Peux-tu les remplacer par un seul neurone ?
3. **Défi :** lance `softmax([1000, 1001])`. Pourquoi Python s'arrête-t-il ? Trouve une version qui marche et donne les mêmes parts.

[Voir les solutions](solutions.py)

## Ce que cela ne prouve pas

- 0,95 est une réponse proche de oui. Avec des réglages choisis à la main, ce n'est pas une vraie probabilité que la mangue soit mûre.
- Un neurone seul avec une sigmoïde sépare encore avec une ligne droite. Ce sont plusieurs couches avec activation qui permettent les formes courbes.
- Une perte de 0,025 sur trois mangues inventées ne dit rien d'un vrai modèle.

**Suite :** notre neurone sait de combien il se trompe, mais pas dans quel sens corriger. On apprend à descendre la pente : la descente de gradient.
