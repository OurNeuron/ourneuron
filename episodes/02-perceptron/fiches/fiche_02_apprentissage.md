# Fiche 02 : comment il apprend

**L'idée :** le neurone répond, compare avec la bonne réponse, puis corrige ses nombres.

**La mangue :** couleur 5, toucher 4. La bonne réponse est oui. *(Notes inventées pour la leçon.)*

**L'image :** le sel en cuisine. Il en manque, on en ajoute. Il y en a trop, on en met moins la fois d'après. C'est bon, on ne touche à rien.

## Les équations

On écrit 1 pour oui et 0 pour non.

1. **erreur = attendu − réponse**
2. **nouveau poids = ancien poids + erreur × note**
3. **nouveau biais = ancien biais + erreur**

| Erreur | Ce qui s'est passé | Ce que fait le neurone |
|---|---|---|
| 1 | il a dit non, c'était oui | il monte |
| −1 | il a dit oui, c'était non | il redescend |
| 0 | il a bien répondu | il ne change rien |

Les exemples avec leur bonne réponse sont les **données d'entraînement**. Un **tour**, c'est tous les exemples vus une fois.

## L'exemple

Au départ, w₁ = 0, w₂ = 0 et b = 0. Donc z = 0 × 5 + 0 × 4 + 0 = 0. Zéro ne dépasse pas zéro : il dit non. C'était oui.

- erreur = 1 − 0 = 1
- w₁ = 0 + 1 × 5 = **5**
- w₂ = 0 + 1 × 4 = **4**
- b = 0 + 1 = **1**

Avec les six exemples du code, il fait 4 erreurs, puis 4, puis 3, puis 0. Il s'arrête sur w₁ = 1, w₂ = 1, b = −5.

## À toi

Il a maintenant w₁ = 5, w₂ = 4 et b = 1. Mangue suivante : couleur 1, toucher 1, bonne réponse non. Que deviennent ses nombres ?

<details><summary>Solution</summary>

z = 5 × 1 + 4 × 1 + 1 = 10 : il dit oui, c'était non. L'erreur vaut 0 − 1 = −1.

w₁ = 5 − 1 = **4**, w₂ = 4 − 1 = **3**, b = 1 − 1 = **0**.

</details>

Le code : [02_apprentissage.py](../02_apprentissage.py)
