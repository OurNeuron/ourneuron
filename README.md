# OurNeuron

**Deep Learning, de la théorie à la réalité. On commence petit pour aller loin.**

Le deep learning, ou apprentissage profond, est une façon d'apprendre à une machine à partir d'exemples, avec des neurones artificiels reliés entre eux. Ce dépôt contient le code des vidéos, avec des explications et des exercices.

**Commencer ici :** [épisode 01](episodes/01-introduction/README.md)

## Les épisodes

| N° | Question | Code | Vidéo |
|---|---|---|---|
| 01 | [Une machine apprend-elle, ou mémorise-t-elle ?](episodes/01-introduction/README.md) | Prêt | [YouTube](https://youtube.com/shorts/XyZmsIKeo18) · [TikTok](https://www.tiktok.com/@kiunda3/video/7723577406841277718) |
| 02 | [Le perceptron : comment un neurone décide-t-il, et comment apprend-il ?](episodes/02-perceptron/README.md) | Prêt | [YouTube](https://youtu.be/hYzsgIuj3B4) · [TikTok](https://www.tiktok.com/@kiunda3/video/7725027821843664150) |
| 03 | [Les fonctions d'activation : comment un neurone apprend-il à dire « presque » ?](episodes/03-activation/README.md) | Prêt | Bientôt |

Le numéro du dossier est celui de la vidéo. Le code de chaque épisode arrive en même temps qu'elle.

## Ce que nous allons explorer

- Reconnaître des images et des gestes
- Donner vie à la réalité augmentée
- Anticiper la température d'un incubateur
- Faire tenir un réseau de neurones dans une puce ESP32-S3, sans Internet
- Comprendre comment une machine écrit des phrases à partir de nombres

Ce sont des objectifs : l'ordre peut changer.

## Lancer le code

Avec Python 3.12, depuis le dossier `ourneuron` :

```bash
python -m pip install -r requirements.txt
python episodes/01-introduction/introduction.py
```

Première fois avec Python ? Suis le [guide d'installation](INSTALLATION.md). Un mot difficile ? Ouvre le [lexique](LEXIQUE.md).

## Vérifier que tout fonctionne

```bash
python -m unittest discover tests
```

Les carnets `.ipynb` sont créés à partir des fichiers `.py`. Après un changement, lance `python outils/creer_carnets.py`.

## Participer

Questions et réalisations dans les [Discussions](https://github.com/OurNeuron/ourneuron/discussions). Pour corriger ou proposer, lis le [guide de contribution](https://github.com/ourneuron/.github/blob/main/CONTRIBUTING.md).

## Droits

Code sous [licence MIT](LICENSE). Textes et schémas sous [CC BY 4.0](LICENSE-CONTENU.md). Les vidéos, les voix, la musique et le logo ne sont pas couverts par ces licences.

Créé par Kiunda.
