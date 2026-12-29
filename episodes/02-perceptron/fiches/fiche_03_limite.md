# Fiche 03 : la limite, et le travail en équipe

**L'idée :** un neurone seul sépare avec une ligne droite. Quand une ligne ne suffit pas, on en relie plusieurs.

**La mangue :** trois mangues de la même couleur. Une dure, une à point, une trop molle. On veut seulement celle du milieu. *(Notes inventées pour la leçon.)*

**L'image :** une équipe. Deux personnes regardent chacune une chose, la troisième écoute les deux et décide.

## Pourquoi un seul neurone bloque

| Couleur | Toucher | Réponse voulue |
|---|---|---|
| 4 | 1 | non |
| 4 | 3 | oui |
| 4 | 5 | non |

Place ces trois points sur une feuille : ils sont alignés, avec le oui au milieu. Aucun trait droit ne met le oui d'un côté et les deux non de l'autre. On dit que ce problème n'est **pas linéaire** : une ligne droite ne le résout pas.

## Trois neurones

| Neurone | Question | Calcul |
|---|---|---|
| 1 | Assez mûre ? | couleur + toucher − 5 |
| 2 | Trop molle ? | toucher − 4 |
| 3 | On la prend ? | réponse 1 − réponse 2 |

Chacun répond 1 si son calcul dépasse 0, sinon 0. Plusieurs neurones reliés forment un **réseau de neurones**.

## L'exemple

Mangue trop molle, couleur 4 et toucher 5 :

- neurone 1 : 4 + 5 − 5 = 4, donc 1
- neurone 2 : 5 − 4 = 1, donc 1
- neurone 3 : 1 − 1 = 0, donc **non**

Ces nombres sont **choisis à la main**. Les faire apprendre au réseau, c'est la suite du cours.

## À toi

Même calcul pour la mangue à point : couleur 4, toucher 3.

<details><summary>Solution</summary>

Neurone 1 : 4 + 3 − 5 = 2, donc 1. Neurone 2 : 3 − 4 = −1, donc 0. Neurone 3 : 1 − 0 = 1, donc **oui**.

</details>

Le code : [03_trois_neurones.py](../03_trois_neurones.py)
