# Transcription de la vidéo 03

Texte parlé des fonctions d'activation, pour lire sans le son, chercher un passage ou traduire.

## 00:00 · Le mot presque

Bonjour, et bienvenue. La dernière fois, notre neurone savait dire qu’il s’était trompé, mais il ne savait pas dire de combien. Et aujourd’hui, on lui apprend un nouveau mot, le mot presque.

## 00:19 · Deux mangues, une seule réponse

Revenons à nos mangues. En voici deux. La première est presque prête, la deuxième est toute verte et toute dure. Notre neurone calcule leur score. z est égal à 1 fois 4, plus 2 fois 1, moins 7, égale moins 1. z est égal à 1 fois 1, plus 2 fois 1, moins 7, égale moins 4. La première est tout près de la barre. La deuxième en est très loin. Et pourtant, il donne la même réponse. Non et non. Et c’est à cause de son interrupteur. Il est allumé ou éteint, sans rien entre les deux. Cet interrupteur s’appelle une fonction d’activation. Et c’est elle qui transforme le score en réponse. Et il en existe d’autres, et on va en voir quatre.

## 01:19 · Sigmoïde, le lever du soleil

La première fonction s’appelle la fonction sigmoïde. Et pour la comprendre, regardez le matin. La nuit ne devient pas le jour d’un seul coup. Le ciel s’éclaire un peu, puis de plus en plus vite, puis il fait plein jour, et ça ne change presque plus. Et la sigmoïde fait la même chose. Elle prend le score et le ramène entre 0 et 1. Zéro, c’est la nuit, et un, c’est le jour, et entre les deux, il y a toute l’aube. Et j’ai choisi le soleil parce que notre mangue fait pareil. Elle mûrit petit à petit. La souple obtient 0,95. Celle qui est presque prête obtient 0,27. Et la toute dure obtient 0,02. Voilà sa différence avec l’interrupteur. L’interrupteur dit oui ou non, la sigmoïde dit à quel point.

## 02:24 · La formule sans peur

La lettre e est un nombre qui ne change jamais. Il vaut environ 2,718. Il est un peu comme pi, et on le retrouve souvent dans la nature. Quand le score est grand, le morceau avec e devient minuscule. Il reste un divisé par un, donc presque un. Et quand le score est très bas, ce morceau devient énorme, et un divisé par un nombre énorme, ça donne presque zéro.

## 02:58 · Tanh, l’arbre dans le vent

La deuxième fonction s’appelle la tangente hyperbolique, et on l’écrit de cette manière. Elle ressemble à un arbre dans le vent. Le vent souffle d’un côté, et l’arbre penche. Il souffle de l’autre côté, et l’arbre penche dans l’autre sens. Sans vent, il reste droit. Et même quand le vent est très fort, il ne penche pas plus loin que sa limite. C’est aussi une courbe douce, comme la sigmoïde, mais voici leur différence. La sigmoïde va de 0 à 1, la tangente hyperbolique va de moins 1 à 1. Donc, elle peut aussi répondre du côté négatif, comme l’arbre qui penche dans l’autre sens.

## 03:47 · ReLU, la graine

La troisième fonction s’appelle ReLU. Elle ressemble à une graine. Tant que la graine est sous la terre, on ne voit rien, et un jour, elle sort. Et à partir de là, plus elle pousse, et plus on la voit. Quand le score est négatif, ReLU répond 0. Quand il est positif, elle le laisse passer sans le changer. Donc, ReLU de moins 1 est égal à 0, et ReLU de 3 est égal à 3. Et voici sa différence avec les deux premières. La sigmoïde et la tangente hyperbolique s’arrêtent à 1. ReLU n’a pas de limite vers le haut. Et comme elle est très simple, elle est rapide à calculer.

## 04:37 · Pourquoi une IA en a besoin

La sigmoïde, la tangente hyperbolique et ReLU. Vous connaissez maintenant trois fonctions que les vrais réseaux utilisent. Mais il reste le plus important. Pourquoi on en a vraiment besoin ? Et pour ça, il suffit d’une plante et d’un peu d’eau. Une plante sans eau ne pousse pas. Avec un peu d’eau, elle va mieux. Mais si vous en mettez trop, elle s’abîme. Trop peu, c’est non. Juste assez, c’est oui. Et trop, c’est encore non. Un réseau sans activation ne peut pas comprendre ça. Il sait seulement multiplier et additionner. Pour lui, si un peu d’eau fait monter le score, alors encore plus d’eau le fait monter encore. Son score suit une ligne droite. Il ne sait pas s’arrêter. Et c’est pareil avec notre mangue trop molle. Il croirait que la plus molle est la meilleure, et vous rentreriez avec une mangue gâtée. Avec l’activation, un neurone peut rester endormi, comme la graine. Il se réveille seulement quand c’est trop, et il fait redescendre le score. La ligne peut enfin tourner, et c’est pour ça qu’on en a besoin.

## 06:01 · Softmax, la rivière

La quatrième fonction s’appelle softmax. Elle ressemble à une rivière qui se sépare en plusieurs bras. L’eau se partage. Le bras le plus large en reçoit le plus, et les autres se partagent le reste. Rien ne se perd. Voici sa différence. Les trois autres regardent un seul score. Softmax en regarde plusieurs en même temps, et donne une part à chacun. Le total fait toujours 100 %. Pour notre mangue, dans deux jours reçoit 83 %. Alors, le réseau choisit dans deux jours.

## 06:43 · Laquelle choisir

Chacune a sa place. ReLU travaille souvent au milieu du réseau, parce qu’elle est rapide. La sigmoïde se met souvent à la sortie, quand on attend un oui ou un non. Softmax aussi, mais quand il y a plusieurs réponses. Et la tangente hyperbolique sert quand on veut aller du négatif au positif.

## 07:10 · Mesurer l’erreur

Maintenant, le neurone peut enfin dire de combien il se trompe. Quand vous lancez un caillou vers une cible, vous ne dites pas seulement raté. Vous voyez s’il est tombé tout près ou très loin. Prenons la mangue presque prête. Il fallait répondre 0, et le neurone a dit 0,27. 0 moins 0,27 est égal à moins 0,27. Voilà l’écart. Ensuite, on multiplie l’écart par lui-même. Moins 0,27 multiplié par moins 0,27. C’est le carré. Il enlève le signe moins, et il fait peser davantage les grandes erreurs. On fait ça pour chaque mangue, puis on calcule la moyenne. Ce nombre s’appelle la fonction de perte. Plus il est petit, mieux le neurone travaille.

## 08:12 · Ce qu’il faut garder

Si vous deviez garder quatre images, gardez celles-ci. Le soleil pour la sigmoïde, l’arbre pour la tangente hyperbolique, la graine pour ReLU, et la rivière pour softmax. Et gardez aussi la plante. Sans activation, le réseau croit que plus il y en a, mieux c’est. Le code vous attend sur GitHub, à l’adresse OurNeuron.

## 08:39 · La suite

Et maintenant, notre neurone sait de combien il se trompe. Mais il ne sait pas encore dans quel sens corriger. Monter ou descendre, un peu ou beaucoup. Et dans la prochaine vidéo, on lui apprend à trouver son chemin tout seul, et c’est la descente de gradient. Et c’est là que tout ce qu’on a construit se met à bouger. Et ça serait dommage de s’arrêter avant. Alors, abonnez-vous, et à très vite.
