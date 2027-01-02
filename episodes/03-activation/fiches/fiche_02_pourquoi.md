# Fiche 02 : pourquoi on en a besoin

**L'idée :** sans activation, un réseau suit une ligne droite. Il croit que plus il y en a, mieux c'est.

**L'image :** une plante. Sans eau elle ne pousse pas, avec un peu d'eau elle va mieux, avec trop d'eau elle s'abîme.

## Empiler ne suffit pas

Un neurone sans activation multiplie et additionne. Mets-en deux à la suite :

- le premier calcule 3x + 1
- le second calcule 2 × (premier) − 5
- ensemble : 2 × (3x + 1) − 5 = **6x − 3**

C'est encore une ligne droite. Un seul neurone aurait suffi, et cent couches n'y changeraient rien.

## Avec ReLU, la ligne tourne

score = ReLU(toucher) − 2 × ReLU(toucher − 3)

| Mangue | Toucher | Sans activation | Avec ReLU |
|---|---|---|---|
| dure | 1 | 1 | 1 |
| à point | 3 | 3 | **3** |
| trop molle | 5 | **5** | 1 |

Jusqu'à 3, le deuxième neurone est endormi : il répond 0. Après 3, il se réveille et fait redescendre le score. La mangue à point gagne.

Ces nombres sont **choisis à la main**. Les faire trouver par la machine, c'est la suite du cours.

## Attention

Un neurone **seul** avec une sigmoïde sépare encore les oui et les non avec une ligne droite. Il faut plusieurs couches, avec une activation entre elles.

## À toi

Quel score obtient une mangue de toucher 4, avec ReLU ?

<details><summary>Solution</summary>

ReLU(4) − 2 × ReLU(1) = 4 − 2 = **2**.

</details>

Le code : [activations.py](../activations.py)
