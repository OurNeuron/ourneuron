# Fiche 03 : se tromper de combien ?

**L'idée :** maintenant que la réponse peut être 0,27 ou 0,95, on peut mesurer la taille de l'erreur.

**L'image :** un caillou lancé vers une cible. On ne dit pas seulement « raté », on regarde s'il est tombé près ou loin.

## Le calcul

1. écart = réponse attendue − réponse donnée
2. carré = écart × écart
3. perte = moyenne des carrés

Le carré enlève le signe moins et fait peser davantage les grandes erreurs. Un écart deux fois plus grand donne un carré quatre fois plus grand.

## L'exemple

| Mangue | Attendu | Réponse | Écart | Carré |
|---|---|---|---|---|
| souple | 1 | 0,95 | 0,05 | 0,0022 |
| presque prête | 0 | 0,27 | −0,27 | 0,0723 |
| toute dure | 0 | 0,02 | −0,02 | 0,0003 |

Perte : environ **0,025**. Les carrés sont calculés avant d'arrondir les réponses.

## Une autre perte existe

Le carré est simple à comprendre. Pour un oui ou un non, on utilise souvent une autre mesure, l'**entropie croisée**. Elle punit très fort une réponse sûre d'elle et fausse.

## À toi

Le neurone répond 0,5 et il fallait répondre 1. Quel est le carré de l'écart ?

<details><summary>Solution</summary>

Écart : 1 − 0,5 = 0,5. Carré : 0,5 × 0,5 = **0,25**.

</details>

Le code : [activations.py](../activations.py)
