# Fiche 01 : l'équation du perceptron

**L'idée :** un neurone donne une importance à chaque indice, additionne tout, puis répond oui ou non.

**La mangue :** couleur 4 sur 5, toucher 3 sur 5. Est-elle mûre ? *(Notes inventées pour la leçon.)*

**L'image :** le saut en hauteur. Les indices donnent des points. Il faut passer au-dessus de la barre.

## L'équation

**z = w₁ × x₁ + w₂ × x₂ + b**

| Signe | Nom | Ce que c'est |
|---|---|---|
| x₁, x₂ | les entrées | les notes de la mangue : la couleur, puis le toucher |
| w₁, w₂ | les poids | l'importance donnée à chaque note |
| b | le biais | il règle la hauteur de la barre ; −7 veut dire « il faut plus de 7 points » |
| z | le score | le résultat du calcul |

Le petit chiffre en bas (₁, ₂) est un numéro, pas un calcul. Le calcul w₁ × x₁ + w₂ × x₂ s'appelle une **somme pondérée** : on additionne, mais chaque note est d'abord multipliée par son poids.

La règle finale s'appelle la **fonction d'activation** : si z dépasse 0, c'est oui ; sinon, c'est non.

## L'exemple

Avec w₁ = 1, w₂ = 2 et b = −7 :

z = 1 × 4 + 2 × 3 − 7 = 4 + 6 − 7 = **3**. Trois dépasse zéro : **oui**.

## À toi

Même couleur (4), mais la mangue est dure : toucher 1. Oui ou non ?

<details><summary>Solution</summary>

z = 1 × 4 + 2 × 1 − 7 = **−1**. Moins un ne dépasse pas zéro : **non**.

</details>

Le code : [01_decision.py](../01_decision.py)
