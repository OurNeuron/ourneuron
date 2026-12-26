# Épisode 01 : introduction

**Une machine apprend-elle vraiment, ou se contente-t-elle de mémoriser ?** Vidéo (2 min 36) : [YouTube](https://youtube.com/shorts/XyZmsIKeo18) ou [TikTok](https://www.tiktok.com/@kiunda3/video/7723577406841277718).

- **Avant de commencer :** aucune connaissance nécessaire pour lire. Savoir lancer un fichier Python aide.
- **À la fin :** tu sauras ce que reçoit une machine, ce que veut dire « apprendre » et ce que sont les paramètres.
- **Sans le son :** lis la [transcription](TRANSCRIPTION.md).

## Lancer les expériences

Depuis le dossier `ourneuron` :

```bash
python episodes/01-introduction/introduction.py
```

La même chose, pas à pas : [introduction.ipynb](introduction.ipynb).

Lignes importantes du résultat attendu :

```text
Expérience 1 : avec moins de lumière, 50 pixels sur 81 changent, mais c'est la même main
Expérience 2 : la mémoire trouve 0 point nouveau sur 40, le neurone 39
Expérience 3 : l'erreur diminue
  tour    0 : 0.2945
  tour 1500 : 0.0015
Expérience 4 : 4 bonnes réponses sur 4, puis 2 après un seul changement
```

## De la vidéo au code

| Dans la vidéo | Ce que tu peux refaire |
|---|---|
| 00:02 · « Ce téléphone ne reçoit que des pixels » | **Expérience 1.** Une petite main écrite avec des nombres. Avec moins de lumière, presque tous les pixels de la main changent. Nous voyons la même main, mais la machine reçoit d'autres nombres. |
| 00:17 · « Apprend-elle vraiment, ou se contente-t-elle de mémoriser ? » | **Expérience 2.** Une liste apprise par cœur face à un neurone. Devant 40 points jamais vus, la liste n'en reconnaît aucun et le neurone en classe 39 correctement. |
| 00:37 · Le réseau qui apprend | **Expérience 3.** Le même réseau que dans l'animation, avec la même erreur de départ et d'arrivée. |
| 00:12 · « Où se trouve l'intelligence artificielle ? » | **Expérience 4.** Un seul des 17 nombres du réseau change de signe, et il se trompe deux fois sur quatre. |

Les **paramètres** sont les nombres réglés pendant l'apprentissage. Ces expériences montrent qu'ils gardent une trace de ce qui a été appris.

## Réel ou illustré ?

- **Réel dans la vidéo :** le suivi de la main et du visage, les pixels de la caméra, l'entraînement du réseau et celui du perceptron.
- **Illustré :** la pomme, l'incubateur et sa courbe, la puce ESP32-S3 et la phrase qui s'écrit. Ce sont des objectifs du cours, pas encore des résultats.
- **Dans ce dossier :** la main est un dessin simplifié, pas une image de la vidéo. Le code du suivi de la main n'est pas inclus.

## À toi d'essayer

1. **Facile :** déplace la main d'un pixel vers la droite. Combien de nombres changent ?
2. **Moyen :** remplace le `3` de `default_rng(3)` par un autre nombre. Le neurone reste-t-il bon ?
3. **Défi :** change le signe de chaque poids de sortie, un par un. Ont-ils tous le même effet ?

[Voir les solutions](solutions.py)

## Si ça ne marche pas

`No module named numpy` : lance `python -m pip install -r requirements.txt`. Pour le reste, vois le [guide d'installation](../../INSTALLATION.md).

## Ce que cela ne prouve pas

- Notre liste retient tout mot pour mot. Un vrai réseau peut faire un peu des deux : apprendre une règle et mémoriser certains exemples.
- Toute l'intelligence n'est pas dans les paramètres : la forme du réseau, l'entrée et le calcul comptent aussi.
- Ces modèles sont minuscules, bien plus petits que ceux qui suivent une main ou écrivent des phrases.

**Suite :** le perceptron, un tout petit neurone artificiel. On verra comment il apprend, là où il se bloque, et ce que ça donne quand on en met plusieurs ensemble.
