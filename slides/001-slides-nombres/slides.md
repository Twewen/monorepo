---
# try also 'default' to start simple
theme: seriph
# random image from a curated Unsplash collection by Anthony
# like them? see https://unsplash.com/collections/94734566/slidev
background: /jose-campos-zRkBOOpKRhs-unsplash.jpg
# apply any windi css classes to the current slide
class: 'text-center'
# https://sli.dev/custom/highlighters.html
highlighter: shiki
# show line numbers in code blocks
lineNumbers: false
# persist drawings in exports and build
drawings:
  persist: false
# use UnoCSS
css: unocss
---

# Maths 2600

---

# Objectifs pédagogiques

- Déconstruire des concepts mathématique de base
  - Qu'est ce qu'un nombre ? comment ça se définit ? Comment ça se manipule ?
  - Distinction sémantique et syntaxique; conceptuel vs mécanique
  - Comprendre l’aspect très algorithmique des maths « bas niveau »
  - Exploration par le code
- Logique, Calculabilité, Algorithmique
  - Comment formalise t'on la notion de calcul, et donc l'informatique et l'algorithmique ?
  - Quel outils mathématiques pour analyser des programmes
    - Prouver leur validité
    - Calculer leur cout
    - Définir ce qui est calculable ou non
- Exemple pratique d'application des mathématiques en informatique & sécurité
  - Cryptographie

---

# Intervenant: Laurent NOËL

- Mail: laurent.noel.c2ba@gmail.com
  - laurent.noel@ecole2600.com
- Discord: c2ba
- Background:
  - Recherche et développement 3D, spécialisé en synthèse d'images, développement de moteurs 3D
  - Développement full-stack, cloud & infra
  - Développement blockchain, crypto-monnaies, tokenomics, finance décentralisée et trading algorithmique

---
layout: cover
---

# Maths 2600

Représentation et formalisation des nombres

---
layout: intro
class: text-center
---

# Le concept de nombre

---

# La formalisation

- Une obscession des mathématiciens est de s'assurer de la cohérence logique de l'ensemble des maths
- Il est plus simple de s'assurer de la cohérence en partant de concepts et bases très simples
- Base très simple =
  - Faisable à la main par un humain sur papier
  - Mécanique, executable en appliquant des règles sans avoir à réflechir
- Si les règles qu'on se donne sont simples et nous semblent cohérentes, on considerera qu'un enchainement d'application de ces règles est cohérent également
  - Une règle plus complexe doit correspondre à l'application successive de règles plus simples
  - Ces règles complexes seront des propriétés, théorèmes, algorithmes, règles de calcul
  - Construire l'edifice mathématique, c'est découvrir de nouvelles règles cohérentes à partir de règles qu'on connait déjà
- On va donc formaliser les nombres et opérations sur ces nombres via des règles simples et applicables mécaniquement
  - Dans ce cadre, le calcul numérique (addition, multiplication, ...) est déjà "complexe"

---

# Qu’est ce qu’un nombre ?

- Représente le concept de quantité d’objets
<NombreWidget />
- On peut les représenter de différentes manières
  - La notation en pommes (pas de pomme, une pomme 🍎, deux pommes 🍎🍎, ...)
  - La notation « classique » en base 10: 0, 1, 2, ..., 11, 12, ..., 10478, ...
  - La notation en d'autres bases: binaire, hexa, ...
- Le nombre est une abstraction
  - Une notation c'est de la syntaxe
  - Le concept abstrait c'est la sémantique = le sens
- On appelle **nombres entiers naturels** les nombres qui représente des quantité d'objets


---

# Comment formaliser les nombres entier ?

- On cherche à préciser la définition intuitive "nombre d'objets"
  - On veut une définition syntaxique: **des règles de construction mécaniques permettant de construire tous les nombres entier**
- Exemple de règles sur la notation pomme 🍎
  - avec le symbole 🍎, je construit le nombre qui représente un objet
  - pour construire le nombre 🍎🍎 qui représente deux objets, je peux partir de 🍎 et ajouter une pomme devant:
    - 🍎 -> 🍏🍎
  - Je peux répéter autant de fois que je veux, pour construire:
    - 🍎🍎 -> 🍏🍎🍎 "trois objets"
    - 🍎🍎🍎 -> 🍏🍎🍎🍎 "quatre objets"
    - ...

---

# Propriétés fondamentales de nombres entiers naturels

Ce qu'on cherche à construire, ce sont des règles qui permettent d'écrire et manipuler des objets sur papier (objets syntaxiques), qui vont se comporter comme des entiers naturels, c'est à dire permettre de compter, et respecter des propriétés fondamentales qui les définissent.

Il faut donc identifier des propriétés qui caractérisent les entiers naturels, en voici deux:

- il existe au moins un entier naturel représentant "aucun", on l'appelle "zéro"
- étant donné un entier naturel, on peut toujours compter un cran plus loin, à l'infini

---

# Notion de "successeur"

Le principe d'ajouter une 🍎 pour construire le nombre suivant, c'est le fait de pouvoir compter un cran plus loin. Il nous dit: **si j'ai un nombre, je peux toujours construire un nombre plus grand d'une unité en ajoutant une 🍎**

En l'explicitant avec une notation et des règles, on formalise une syntaxe pour **manipuler des nombres symboliquement**

La propriété fondamentale des nombres entiers naturels est: **Un entier naturel à toujours un unique entier qui le suit, son "successeur"**

<SuccesseurWidget />

---

# Notation mathématique "successeur"

On définit les nombres entiers naturels par:
  - L’élément appelé "zéro" et noté $0$ est un entier naturel
  - Tout entier naturel $n$ a un unique successeur noté $Sn$, qui est également un entier naturel

En language mathématique on note ces 2 règles:

$$
0 \in \N \\
n \in \N \implies Sn \in \N
$$
- La première ligne se lit "$0$ appartient à $\N$", où $\N$ réprésente l'ensemble des entiers naturel
- La deuxième ligne se lit "si $n$ appartient à $\N$, alors $Sn$ appartient à $\N$"

Une autre manière de le noter, via une égalité d'ensembles:
$$
\N = \lbrace 0 \rbrace \cup \lbrace Sn | n \in \N \rbrace
$$

---

# Exemple et comparaison avec les pommes

- Par définition, "L’élément appelé zéro et noté $0$ est un entier naturel"
  - Cela réprésente "pas de pommes"
- Par définition, "Tout entier naturel $n$ a un unique successeur, noté $Sn$ qui est un entier naturel."
  - Or $0$ est un entier naturel
  - En prenant $n = 0$, on a $Sn = S0$, le successeur de $0$
    - Il représente le nombre « un »
    - ou une pomme 🍎
- Puisque $S0$ est un entier naturel:
  - En prenant $n = S0$, on a $Sn = SS0$, le successeur de $S0$
    - Il représente le nombre « deux »
    - ou deux pommes 🍎🍎
- $SSS0$, $SSSS0$, $SSSSS0$, … sont des entiers naturels
  - Tout comme 🍎🍎🍎, 🍎🍎🍎🍎, 🍎🍎🍎🍎🍎 en notation pommes

---

# L'opérateur successeur

- Ajouter un $S$, c'est comme ajouter une pomme 🍎 devant, en version pommes ça donnerait:
  - Tout entier naturel $n$ a un unique successeur, noté 🍎$n$ qui est un entier naturel.
- Le $S$ s'appelle l'opérateur "successeur", il s'applique à un nombre $n$ pour donner son successeur $Sn$
  - La quantité de S observé sur la notation, c'est le nombre naturel représenté
  - SS0 -> on observe "deux" S
  - SSSSS0 -> on observe "cinq" S

<OperateurSuccesseurWidget />

---

# Rapport avec les maths "classique"

En terme de calcul « classique », l’opération $Sn$ correspond à faire $n + 1$
- Exemple: Si $n = SSS0$, c'est à dire 3, alors "Sn = SSSS0", c'est à dire 4. On a bien $4 = 3 + 1$
- Mais pour l'instant $+$ n'est pas un symbole de notre représentation, il faut le définir par des règles !

Ici on reste à un niveau syntaxique très mécanique
- On part de $0$, et on ajoute des $S$ devant itérativement pour construire les autres nombres
- La logique du $+$ n'existe pas encore dans notre univers

Bien comprendre ici qu'on cherche à définir une opération minimale pour construire une représentation des nombres entier
  - L'ajout de $S$ pour construire les nombres, c'est vraiment comme représenter "un nombre d'objets", des $S$ en l'occurence, mais ça pourrait être n'importe quoi.

---

# Synthèse de notre language mathématique

Notre langage est très primitif, il est constitué de 2 symboles et d'une opération

Les symboles sont "0" et "S"

L'opération c'est la **concaténation**: on peut coller ensemble des symboles pour construire des chaines

Mais pas n'importe comment: "S" ne peut pas apparaitre seul, et on ne peut coller "S" qu'à gauche.

On peut donc écrire "0", puis coller "S" à gauche pour obtenir "S0", puis coller encore une fois pour obtenir "SS0", etc.

C'est purement conventionnel, on choisit de coller à gauche mais on aurait pu choisir à droite, on choisit "0" et "S" mais on peut choisir les symboles qu'on veut (symbole vide et 🍎)

---

# TP: coder en python l'opérateur successeur

- Suivez les instructions du README du repo https://gitlab.com/maths-2600/monorepo pour la mise en place de l'environnement de développement du cours
- Les premiers exercices sont des fonctions à coder dans `apps/tp-nombres/src/tp_nombres/__init__.py`
- Ecrire une fonction `nombre_entier(n: int) -> str` qui pour un nombre entier $n$ donné nous renvoie sa représentation avec des $S$. Examples:
  - `nombre_entier(0) == "0"`
  - `nombre_entier(1) == "S0"`
  - `nombre_entier(7) == "SSSSSSS0"`
- Ecrire une fonction `S(n: str) -> str`  qui calcule le successeur d'un nombre. Examples:
  - `S("0") == "S0"`
  - `S("S0") == "SS0"`
  - `S("SSSSSSS0") == "SSSSSSSS0"`

---

# Définir des opérations

Notre language de symboles pour manipuler les entiers naturel est constitué de deux symboles: "0" et "S"

On aimerait pouvoir faire des opérations $+$ et $\times$ qui traduise l'intuition "ajouter des nombres" et "multiplier des nombres"

Pour introduire ces symboles dans notre language, il faut définir ce que leur syntaxe signifie

En pratique, cela se fait en construisant un algorithme qui permet de "faire disparaitre" ces symboles pour retomber uniquement sur les symboles de base

On voudrait pouvoir formaliser:
- $SS0 + SSS0$ c'est pareil que $SSSSS0$ ($2 + 3$ c'est pareil que 5)
- $SS0 \times SSS0$ c'est pareil que $SSSSSS0$ ($2 \times 3$ c'est pareil que 6)

Sur ces deux exemples, le symbole $+$ ou $\times$ disparait pour retomber sur un nombre

---

# Règles de substitution

Une grande partie des maths consiste à *remplacer*, ou **substituer** des expressions équivalentes.

Une règle de substitution s'écrit sous la forme $x \rightarrow y$
- Elle indique que j'ai le droit de remplacer $x$ par $y$, et inversement

En général une règle va dépendre d'une ou plusieurs variables qu'on peut remplacer par des nombres, ou des formules, ou des phrases.

Un exemple de règle de substitution qu'on peut dériver de notre définition des entiers naturels:
- $n$ est un entier naturel $\rightarrow Sn$ est un entier naturel

C'est quelque chose de purement mécanique, faisable par un humain sur papier, ou une machine, sans réfléchir: on applique juste les règles

La reflexion vient en amont pour définir des règles qui **traduisent l'intuition** et **n'entre par en contradiction**

On veut définir une grande partie des mathématiques par des règles de substitution, de manière à pouvoir toujours retomber sur les symboles de base "0" et "S", lorsque toutes les substitutions ont été appliqués

---

# Logique récursive pour définir les opérations

On va définir l’addition, la multiplication et tout le reste simplement par substitution
  - Pas de "calcul" au sens commun (numérique)
  - Du "calcul algorithmique", des suites de substitutions, que l'on peut faire mécaniquement sur papier, ou que l'on peut coder

Le processus est toujours le même et se fait récursivement:
  - On définit la substitution en zéro (point de départ)
  - On définit récursivement l’opération pour le successeur d’un nombre quelquonque

De cette manière, on va pouvoir ajouter des symboles au language mathématique pour l'enrichir et simplifier les notations futures, en garantissant toujours de pouvoir revenir à la notation primitive avec des "S" et des "0"

---

# Rapport avec le binaire et la compilation

En informatique, et plus généralement en electronique numérique, tout se réduit à du calcul sur les symboles "0" et "1", le language binaire

Pourtant en tant que programmeur, on a accès a des languages de programmation, des interface graphiques, des LLMs, qui permettent à priori d'exprimer beaucoup plus

Mais en réalité, on peut exprimer exactement la même chose en terme de puissance, les interface de haut niveau nous permettent "juste" de nous faciliter la tache de manipuler le calcul de la machine

Passer d'un language de haut niveau à du binaire executable par un processeur, c'est faire de la compilation (ou de l'interpretation), c'est à dire définir les règles de substitution pour retomber sur du language machine

Dans notre cas, le language final est encore plus simple que du binaire: c'est du "unaire", on a deux symbole "0" et "S", mais "0" n'apparait toujours qu'une fois, il marque juste un point de départ. Le symbole important c'est le "S", dont le nombre d'occurence traduit le nombre entier manipulé

---

# L'addition intuitive $+$

Reprenons les pommes, intuitivement des règles de substitutions traduisant l'addition seraient:
- 🍎🍎🍎 + 🍎🍎  $\rightarrow$ 🍎🍎🍎🍎🍎
- 🍎 + 🍎 $\rightarrow$ 🍎🍎
- 🍎🍎🍎🍎 + 🍎 $\rightarrow$ 🍎🍎🍎🍎🍎

Il y a une infinité de règles valides de la sorte, c'est une table d'addition avec une infinité de lignes et de colonnes !

La question: peut on définir un nombre fini de règles de substitutions qui permettent de construire l'infinité des règles d'addition possibles ?

Comment passer d'une finité de substitution à une infinité ? en posant des règles de substitution récursives

---

#  Faire emerger la récursion sur $+$

- Partons de 🍎🍎🍎 + 🍎🍎
  - 🍏🍎🍎 + 🍎🍎 sans changer la sémantique
    - On observe la sous chaine 🍎🍎 + 🍎🍎 => 🍏🍎 + 🍎🍎
      - On observe la sous chaine 🍎 + 🍎🍎 => 🍏 + 🍎🍎
        - On observe la sous chaine + 🍎🍎
        - Qu'on peut réécrire en 🍎🍎 => on fait disparaitre "+" car on addition "rien" à gauche (sémantique: "ajouter rien à un nombre, c'est pareil que juste le nombre")
      - On peut donc remplacer 🍏 + 🍎🍎 par 🍏🍎🍎, donc 🍎 + 🍎🍎 par 🍎🍎🍎
    - On peut donc remplacer 🍏🍎 + 🍎🍎 par 🍏🍎🍎🍎, donc 🍎🍎 + 🍎🍎 par 🍎🍎🍎🍎
  - On peut donc remplacer 🍏🍎🍎 + 🍎🍎 par 🍏🍎🍎🍎🍎, donc 🍎🍎🍎 + 🍎🍎 par 🍎🍎🍎🍎🍎

---

# Règles de substitution pour l'addition $+$

On introduit les parenthèses pour représenter la priorité, et on simplifie en suite de substitutions:

🍎🍎🍎 + 🍎🍎 $\rightarrow$ 🍏 (🍎🍎 + 🍎🍎) $\rightarrow$ 🍏🍏 (🍎 + 🍎🍎) $\rightarrow$ 🍏🍏🍏( + 🍎🍎) $\rightarrow$ 🍏🍏🍏🍎🍎

La logique sous jacente: on isole une pomme à gauche à chaque étape, jusqu'a un tas de pommes vide à gauche

- 2 règles:
  - $+ x \rightarrow x$
    - tas de pommes vide à gauche, on termine la récursion
  - 🍎$n + x$ $\rightarrow$ 🍏$(n + x)$
    - on isole une pomme à gauche et on itère sur $n + x$

La première règle injecte toute la sémantique de l'addition: ne rien ajoutant à un nombre, c'est prendre ce nombre, on fait disparaitre le symbole $+$

La deuxième règle injecte la mécanique pour aller à la première règle, en restant dans le cadre qu'on s'est posé: on peut concaténer 🍎 à gauche. Initialement 🍎 est concaténé à $n$, on l'isole pour le concaténer à $n + x$

---

# Addition $+$ avec notation successeur

- Les règles:
  1. $0 + x \rightarrow x$
  2. $Sn + x \rightarrow S(n + x)$

<AdditionDerivationWidget />

---

# L'addition pour une machine: pile d'appels

- Les règles:
  1. $0 + x \rightarrow x$
  2. $Sn + x \rightarrow S(n + x)$

<AdditionPileAppelsWidget />

---

# TP: coder en python l'addition

- Ecrire une fonction `addition(a: str, b: str) -> str`. On veut par exemple:
  - `addition("SS0", "SSS0") == "SSSSS0"`
  - `addition("0", "SS0") == addition("SS0", "0") == "SS0"`
- Algorithme:
  - On veut reproduire nos règles, `a` c'est soit $0$ soit $Sn$, `b` c'est $x$
    1. $0 + x \rightarrow x$
    2. $Sn + x \rightarrow S(n + x)$
  - Donc, si `a == "0"` on traduit en python la premiere règle
    - $\rightarrow x$
    - `return b`
  - Sinon, si `a.startswith("S")` on traduit en python la deuxième règle
    - $\rightarrow S(n + x)$
    - `return S(addition(a[1:], b)) // S est a été codée au premier exercice`

---

# Sémantique de la multiplication $\times$

- Multiplier c’est itérer l’addition
  - $n \times m$ c'est comme $m + m + ... + m$, ou $m$ est répété $n$ fois
  - On voudrait écrire $n \times m \rightarrow m + m + ... + m$, mais la notation $+ ... +$ n'existe pas dans notre language et ne précise pas le nombre d'occurences de $+$


---

# Définir les règles pour la multiplication $\times$

- On procède récursivement, comme pour l'addition, avec deux règles:
  - Une pour $0 \times x$, qui doit traduire la sémantique de "multiplier par zéro"
    - "Multiplier par zéro", c'est ne faire aucune addition, donc on obtient zéro
    - $0 \times x \rightarrow 0$
  - Une pour $Sn \times x$, qui doit traduire la sémantique de "on additionne x de multiples fois"
    - On est récursif, donc on n'encode dans la règle qu'une seule étape: une seule addition
    - La récursion se charge de dérouler le reste
    - $Sn \times x \rightarrow (n \times x) + x$
    - Intuitivement, on extrait un $+ x$, et l'application recursive $n \times x$ viendra extraire les autre pour obtenir $x + x + ... + x$ à la fin

---

# Example de multiplication $\times$

- Règles
  1. $0 \times x \rightarrow 0$
  2. $S\blue{n} \times \green{x} \rightarrow (\blue{n} \times \green{x}) + \green{x}$
- $SS0 \times SSS0$ ($2 \times 3 = 6$)
  - $S\blue{S0} \times \green{SSS0} \rightarrow (\blue{S0} \times \green{SSS0}) + \green{SSS0}$ (règle 2 avec $\green{x = SSS0}$ et $\blue{n = S0}$)
  - $S\blue{0} \times \green{SSS0} \rightarrow (\blue{0} \times \green{SSS0}) + \green{SSS0}$ (règle 2 avec $\green{x = SSS0}$ et $\blue{n = 0}$)
  - $\blue{0} \times \green{SSS0} \rightarrow \blue{0}$ (règle 1 avec $\green{x = SSS0}$)
- On combine tout:
$$
SS0 \times SSS0 \red{\rightarrow} (S0 \times SSS0) + SSS0 \red{\rightarrow} ((0 \times SSS0) + SSS0) + SSS0 \red{\rightarrow} ((0) + SSS0) + SSS0
$$
- On fini avec une expression qui ne contient que des additions:
$$
((0) + SSS0) + SSS0 \red{\rightarrow} (0 + SSS0) + SSS0 \red{\rightarrow} SSS0 + SSS0 \red{\rightarrow} ... \red{\rightarrow} SSSSSS0
$$
- A la place des $\rightarrow ... \rightarrow$ on devrait executer la suite de substitutions des règles de l'addition

---

# Multiplication $\times$ avec notation successeur

- Règles
  1. $0 \times x \rightarrow 0$
  2. $S\blue{n} \times \green{x} \rightarrow (\blue{n} \times \green{x}) + \green{x}$

<MultiplicationDerivationWidget />

---

# Multiplication pour une machine: pile d'appels

- Règles
  1. $0 \times x \rightarrow 0$
  2. $S\blue{n} \times \green{x} \rightarrow (\blue{n} \times \green{x}) + \green{x}$

<MultiplicationPileAppelsWidget />

---

# TP: coder en python la multiplication

- Ecrire une fonction `multiplication(a: str, b: str) -> str`. On veut par exemple:
  - `multiplication("SS0", "SSS0") == "SSSSSS0"`
  - `multiplication("0", "SS0") == multiplication("SS0", "0") == "0"`
- On veut reproduire nos règles:
  1. $0 \times x \rightarrow 0$
  2. $S\blue{n} \times \green{x} \rightarrow (\blue{n} \times \green{x}) + \green{x}$
- Pas d'aide sur l'algorithme cette fois !
  - Pensez à réutiliser votre fonction `addition`

---

# La logique "construction lego"

En procédant ainsi, on construit les maths comme des legos

- Nos briques de base pour définir les entier naturels: la notation successeur et ses règles
- Pour combiner des legos: le principe de substitution
- On construit le block "addition" par dessous
- Puis "multiplication" par dessus addition

Et cette manière de procéder permet de monter jusqu'aux maths les plus avancées

L'avantage: on sait qu'on peut toujours redescendre à un niveau très simple et mécanique quelque soit la complexité des objets qu'on manipule

La notation successeur, c'est le "bas niveau" des maths, l'assembleur en quelque sorte

---

# Notion de vérité et axiomatique

Les objets formels composés de $0$, $S$, $+$, $\times$ qu'on manipule nous permettent de représenter des nombres entier naturel, et les manipuler pour compter, additionner, multiplier, de la même manière qu'on pourrait le faire avec des objets du monde réel comme les 🍎

Mais derrière la formalisation se cache la notion de vérité: on veut que notre formalisme ne permette de dériver que des choses "vraies". On ne voudrait pas avec notre formalisme arriver à quelque chose de faux comme "le nombre trois" et le "nombre cinq" sont les même.

Mais comment prouver que notre formalisme ne donne que des formules de symboles qui représente des choses vraies ? C'est maleureusement impossible à prouver (théorème d'incomplétude de Godel)

Les définitions de base qu'on a posé dans notre formalisme sont appelés **axiomes**:

- il existe un nombre entier naturel appelé "zéro" et noté $0$
- si $n$ est un entier naturel, il existe un entier naturel appelé "successeur de $n$" et noté $Sn$

On les construit via l'intuition, et on les considère vrai, et on leur fait confiance comme base solide. Choisir des axiomes simple est important pour avoir cette confiance.

---

# Egalité

En maths on manipule usuellement le symbole d'égalité $=$ pour représenter que deux objets sont les même. Ecrire $A = B$ est vraie, cela signifie que l'expression à gauche est sémantiquement toujours égale à l'expression à droite

Par exemple $3 + 2 = 5$ est une égalité. Une égalité peut être vraie ou fausse, mais en général on ne s'intéresse qu'aux égalités vraies, et on veut souvent démontrer des égalités, c'est a dire prouver qu'elles sont vraies.

Dans notre formalise on écrirait l'égalité $3 + 2 = 5$ sous la forme $SSS0 + SS0 = SSSSS0$.

---

# Prouver l'égalité

Comment prouver que l'égalité $SSS0 + SS0 = \green{SSSSS0}$ est vraie ?

De manière générale on prouve une égalité en montrant qu'on peut transformer la partie gauche et/ou la partie droite en quelque chose d'identique syntaxiquement: la meme combinaison de symboles.

Dans notre cas, on peut appliquer nos règles de substitution pour l'addition:

$SSS0 + SS0 \rightarrow S(SS0 + SS0) \rightarrow S(S(S0 + SS0)) \rightarrow S(S(S(0 + SS0))) \rightarrow S(S(S(SS0))) \rightarrow \green{SSSSS0}$

On obtient bien la même représentation symbolique que la partie droite de l'égalité, on peut donc logiquement considérer que l'égalité est vraie (et avoir confiance dans nos règles pour l'addition puisqu'on rejoint l'intuition et la réalité)

---

# Substitution et égalité

A priori une fois qu'on a définit une règle $x \rightarrow y$, on a aussi $y \rightarrow x$, et on peut dire que l'égalité $x = y$ est vraie selon nos règles.

- Si on est capable de construire une suite de substitution $A \rightarrow ... \rightarrow B$ et/ou $B \rightarrow ... \rightarrow A$
  - Ou encore $A \rightarrow ...\rightarrow C$ et $B \rightarrow ... \rightarrow C$
- Alors on conclue $A = B$ est vraie, cela nous permet de **passer de la syntaxe à la sémantique**

Attention, le passage de la sémantique a la syntaxe n'est par contre pas garanti (théorème d'incomplétude de Godel à nouveau): on peut avoir $A = B$ sans être capable de le démontrer mécaniquement, par enchainement de substitutions. Heureusement une grande majorité des égalité reste prouvable syntaxiquement, par enchainement de substitutions.

---

# Consistance des règles de substitution

On a globalement deux types de règles de substitution $x \rightarrow y$:
- Celles qu'on choisit pour nos définition, de manière arbitraire. C'est ce qu'on a fait pour l'addition et la multiplication.
- Celles qu'on peut démontrer à partir des règles de substitution de base. En général ce qu'on démontre c'est une égalité $A = B$, ce qui nous donne les subtitution $A \rightarrow B$ et $B \rightarrow A$ qu'on peut ajouter à notre boite de legos

Pour les règles qu'on choisit, celles qu'on construit nous même, on cherche à traduire une certaine sémantique (l'addition doit additionner, la multiplication doit multiplier !).

Et surtout on veut des règles qui ne se contredisent pas: qui lorsqu'on les combine mènent toujours à des égalités vraies.

Par exemple si une combinaison de règle me permet de dériver $x \rightarrow S0$ et une autre combinaison de règle me permet de dériver $x \rightarrow SS0$, on aurait l'égalité $S0 = SS0$, qui est fausse. Un ensemble de règles qui permet cela est dit inconsistant, on ne peut pas faire des maths qui traduisent la logique avec.

---

# Exemple de règles sémantiquement invalides pour l'addition

Par exemple si j'avais choisit les règles suivantes pour l'addition:
- $0 + x \rightarrow 0$ (mauvaise règle)
- $Sn + x \rightarrow S(n + x)$ (règle 2 classique)

Alors si je déroule $S0 + S0 \rightarrow S(0 + S0) \rightarrow S(0) \rightarrow S0$

J'obtient que 1 + 1 = 1. A priori c'est faux, ou en tout cas ça ne traduit pas la sémantique de l'addition.

Et si je tente l'addition 0 + 1 et 1 + 0, j'obtiens deux résultats différents:
- $0 + S0 \rightarrow 0$
- $S0 + 0 \rightarrow S(0 + 0) \rightarrow S0$

Ce n'est pas forcément inconsistant à ce stade, c'est peut être une opération tout a faire correcte, qui ne traduit juste pas l'addition mais autre chose.

---

# Propriétés

- Une propriété est une égalité générale vraie, avec des variables
  - C'est a dire une certaine substitution qui peut s'obtenir quelque soit les valeurs des variables
- Nous avons par exemple les propriétés suivantes, auquelles on donne un nom car on les rencontre souvent pour simplifier des calculs, on les apprend en général au collège:
  - Associativité: $(a \times b) \times c = a \times (b \times c) = a \times b \times c$
  - Associativité: $(a + b) + c = a + (b + c) = a + b + c$
  - Commutativité: $a + b = b + a$
  - Commutativité: $a \times b = b \times a$
  - Elément neutre: $a \times S0 = a$ (rappel: $S0$ c’est 1)
  - Distributivité: $a \times (b + c) = a \times b + a \times c$
- En remplaçant $a$, $b$ et $c$ par n'importe quel nombre, et en appliquant nos algorithmes d'addition/multiplication, on constaterait que les égalités sont toujours vraies

---

# Prouver qu'une égalité est une propriété

Comment démontrer formellement qu'une propriété est tout le temps vraie ?

On a dit plus tot que pour prouver $A = B$, on peut essayer de transformer $A$ en $B$, ou $B$ en $A$, ou transformer les deux en $C$, en appliquant des règles de substitution. C'est ce qu'on a fait pour $SSS0 + SS0 = SSSSS0$, on a juste calculé.

Mais dans le cas d'une propriété comme $a + b = b + a$ (commutativité), on a des variables $a$ et $b$, qu'on peut remplacer par n'importe quelle combinaison de nombres.

Je ne peux pas essayer pour tous les nombres entiers, il y en a une infinité. Comment passer du fini (une seule formule) à une infinité de résultats vrais ?

On a déjà fait du passage du fini vers l'infini:
- L'axiome "si $n$ est un entier naturel alors $Sn$ est un entier naturel" construit une infinité d'entiers naturels
- Les définitions de l'addition/multiplication n'ont chacune que 2 règles, mais permettent une infinité de calcul

La réponse reste toujours la même: la récursivité, et on peut appliquer la même chose pour prouver.

---

# Notation et exemple

On va adopter la notation fonctionelle $P(n)$ pour parler d'une propriété sur un nombre entier naturel. On va prendre un exemple concret pour les slides suivantes

$$
P(n) \rightarrow \green{0 + n} = \blue{n + 0}
$$

Cette propriété dit "calculer $0 + n$ c'est pareil que calculer $n + 0$". Cela peut paraitre évident de prime abord, mais en maths l'évidence ne suffit pas sauf pour les axiomes. Passé les axiomes, on veut tout démontrer, prouver que la logique de nos règles mène bien a de nouvelles évidences.

---

# Tentative de preuve

$$
P(n) \rightarrow \green{0 + n} = \blue{n + 0}
$$

Essayons d'abord de prouver cette égalité de manière naive: on prouve une égalité en montrant qu'on peut transformer à gauche et à droite pour obtenir le meme résultat.

Cette propriété fait intervenir l'addition, nos règles pour l'addition sont:
1. $0 + x \rightarrow x$
2. $Sn + x \rightarrow S(n + x)$

La partie gauche de l'égalité nous permet d'appliquer la règle 1.

$$
\green{0 + n} \rightarrow \green{n}
$$

Mais la partie droite $\blue{n + 0}$ ? On ne peut ni appliquer la règle 1 (il faudrait que ça commence par $0 +$), ni la règle 2 (il faudrait que ça commence par $Sn +$)

On est donc bloqué, il nous faut un nouvel outil.

---

# Démonstration par principe de récurrence

$$
P(n) \rightarrow \green{0 + n} = \blue{n + 0}
$$

Le problème de $\blue{n + 0}$, c'est qu'il fait intervenir directement $n$, sans correspondre syntaxiquement à nos règles. Ce qu'on voudrait, c'est faire intervenir $Sn$, car il nous permet de raisonner récursivement ($Sn$ est construit à partir de $n$, on peut construire une procédure récursive sur $Sn$ qui se réapplique sur $n$, jusqu'a 0)

Pour cela on va se donner un nouvel outil, le principe de récurrence, qui est un axiome qui permet de propager la notion de vérité sur l'ensemble infini des entiers naturels.

Le principe de récurrence dit: si une propriété $P$ est vraie pour 0 et qu’elle se « propage » d’un entier à son successeur, alors elle est vraie pour tous les entiers naturels
  - Si $P(0)$ est vraie
  - et si la substitution "$P(n)$ est vraie $\rightarrow P(Sn)$ est vraie" est consistante quelque soit $n$ (propagation)
  - Alors $P(n)$ est vraie quelque soit $n$

---

# Image des dominos

- Image des dominos
  - Si un premier domino tombe (propriété vraie pour 0)
  - Et que la chute d’un domino entraine la chute du suivant (propagation d'un entier à son successeur)
  - Alors tous les domino tombent (propriété vraie pour tous les entiers)

---

# Principe de récurrence et substitutions

- Dans le principe de récurrence se cache en réalité une infinité de substitutions
- Lorsqu'on applique le principe de récurrence:
  - On démontre que $P(0)$ est vraie (en général on prouve une égalité simple), je peux donc écrire
    - $P(0)$ est vraie
  - On démontre que $P(n) \rightarrow P(Sn)$ quelque soit $n$ est une règle valide (en général on prouve a nouveau une égalité simple), donc pour $n = 0$ je peux substituer:
    - $P(0)$ est vraie $\rightarrow$ $P(S0)$ est vraie
  - Et pour $n = S0$ je peux substituer:
    - $P(S0)$ est vraie $\rightarrow$ $P(SS0)$ est vraie
  - Et pour $n = SS0$ je peux substituer:
    - $P(SS0)$ est vraie $\rightarrow$ $P(SSS0)$ est vraie
  - ... On peut dérouler une infinité de propriétés qu'on énonce vraie, une pour chaque entier naturel

---

# Démonstration de l'exemple par récurrence

$$
P(n) \rightarrow \green{0 + n} = \blue{n + 0}
$$

On commence par démontrer $P(0)$, on réécrit donc avec $n=0$:

$$
P(0) \rightarrow \green{0 + 0} = \blue{0 + 0}
$$

Cette propriété est vraie, on à la meme combinaison de symboles à gauche et à droite du égal. On pourrait dérouler le calcul (et obtenir $0$) mais ce n'est meme pas nécessaire, la syntaxe nous dit déjà qu'on a bon.

Ensuite on veut démontrer que "$P(n)$ est vraie $\rightarrow P(Sn)$ est vraie", c'est à dire que "si la propriété est vraie pour $n$, alors elle est vraie pour $Sn$ son successeur"

On vient de démontrer que $P(0)$ est vraie, donc si on arrive à démontrer "$P(n)$ est vraie $\rightarrow P(Sn)$ est vraie", alors $P(S0)$ sera vraie, donc $P(SS0)$ sera vraie, donc ... vraie à l'infini.

---

# Démonstration de l'exemple par récurrence (suite)

$$
P(n) \rightarrow \green{0 + n} = \blue{n + 0}
$$

On veut démontrer que "$P(n)$ est vraie $\rightarrow P(Sn)$ est vraie"

On suppose donc que $P(n)$ est vraie pour un $n$ donné (rappel, on a déjà $0$ !).

Dire que $P(n)$ est vraie, c'est dire $\green{0 + n} = \blue{n + 0}$, donc qu'on peut substituer l'un en l'autre à volonté dans la suite. On a donc accès aux règles:

- $\green{0 + n} \rightarrow \blue{n + 0}$
- $\blue{n + 0} \rightarrow \green{0 + n}$

On s'interesse à $P(Sn)$:

$$
P(Sn) \rightarrow \green{0 + Sn} = \blue{Sn + 0}
$$

Cette fois ci, on à bien des $Sn$ qui apparaisse, on va pouvoir utiliser les règles de l'addition au complet.

---

# Démonstration de l'exemple par récurrence (suite)

$$
P(Sn) \rightarrow \green{0 + Sn} = \blue{Sn + 0}
$$

1. $0 + x \rightarrow x$
2. $Sn + x \rightarrow S(n + x)$

- A gauche du égal, règle 1 dit: $\green{0 + Sn} \rightarrow Sn$
- A droite du égal, règle 2 dit: $\blue{Sn + 0} \rightarrow S(n + 0)$

On se retrouve a nouveau avec le $n + 0$ qui nous dérangeait lors de la première tentative de preuve par égalité.

Or ici, on a supposé $\green{0 + n} = \blue{n + 0}$, c'est notre hypothèse de récurrence. Donc on peut transformer le $\red{n + 0}$ qui nous gène en $\pink{0 + n}$ et continuer le calcul via la règle 1.

On reprend, a droite du égal: $\blue{Sn + 0} \rightarrow S(\red{n + 0}) \rightarrow S(\pink{0 + n}) \rightarrow S(n) \rightarrow Sn$

On obtient bien à gauche et à droite du égal le résultat $Sn$, donc $P(Sn)$ est vraie, sous hypothèse $P(n)$ est vraie.

Combiné à $P(0)$ est vraie, $P$ se propage sur l'ensemble des entiers naturels, donc $P(n)$ vraie quelque soit $n$.

---

# Exercice: démontrer par récurrence la distributivité ?

- Soit $a$ et $b$ des entiers fixé, démontrer par récurrence que $n \times (a + b) = n \times a + n \times b$

---

# Axiomes de Peano

- Ce qu’on a vu correspond aux axiomes de Peano (https://fr.wikipedia.org/wiki/Axiomes_de_Peano) permettant de théoriser l'arithmétique sur les entiers naturels:
  - L'élément appelé zéro et noté $0$ est un entier naturel.
  - Tout entier naturel $n$ a un unique successeur, noté $Sn$ qui est un entier naturel.
  - Aucun entier naturel n'a $0$ pour successeur.
  - Deux entiers naturels ayant le même successeur sont égaux.
  - Si un ensemble d'entiers naturels contient $0$ et contient le successeur de chacun de ses éléments, alors cet ensemble correspond aux entiers naturels
- Autre exemple d'axiomatique en maths:
  - la géométrie euclidienne https://fr.wikipedia.org/wiki/G%C3%A9om%C3%A9trie_euclidienne
  - la théorie des ensembles https://fr.wikipedia.org/wiki/Th%C3%A9orie_des_ensembles

---
layout: intro
class: text-center
---

# La notation en base

---

# Récapitulatif

- On a vu une formalisation des nombres entier, notés $0$, $S0$, $SS0$, ...
- On a vu une définition de l'addition et de la multiplication avec cette formalisation
- On a vu qu'on peut démontrer des choses avec cette formalisation

---

# Représentation en base 10

- Mais peu pratique: les S ça prend de la place
- L’approche par substitution c’est long
- Et si on faisait plutôt des paquets de 10 ?
  - Parce qu’on a dix doigts
- On va construire un algo de substitution pour transformer la notation 0, S0, SS0, SSS0, … vers la notation habituelle 0, 1, 2, …

---

# Passage en base 10

- Si le nombre de S est inferieur à 10, on remplace par le chiffre correspondant
  - $0 \rightarrow 0$
  - $S0 \rightarrow 1$
  - $SS0 \rightarrow 2$
  - ...
  - $SSSSSSSSS0 \rightarrow 9$
- Sinon on décompose en la somme d’un produit par SSSSSSSSSS0 (= 10) et d’un nombre remplaçable par un chiffre
- On recommence sur le facteur de SSSSSSSSSS0

---

# Exemple

- $SSSSSSSSSSSSSSSSSSSSSSS0$
- $\rightarrow SSSSSSSSSS0 + SSSSSSSSSS0 + SSS0$
- $\rightarrow SSSSSSSSSS0 \times SS0 + SSS0$
- $\rightarrow 23$

Dans l'autre sens:

- $23$
- $\rightarrow 20 + 3$
- $\rightarrow 2 \times 10 + 3$
- $\rightarrow SSSSSSSSSS0 \times SS0 + SSS0$
- $\rightarrow SSSSSSSSSSSSSSSSSSSSSSS0$

---

# Gros exemple et puissance

- $256$
- $\rightarrow 250 + 6$
- $\rightarrow 25 \times 10 + 6$
- $\rightarrow (2 \times 10 + 5) \times 10 + 6$
- $\rightarrow (2 \times 10 + 5) \times 10 + 6$
- $\rightarrow 2 \times 10 \times 10 + 5 \times 10 + 6$
- $\rightarrow SS0 \times SSSSSSSSSSSSSSSSSSSSSSS0 \times SSSSSSSSSSSSSSSSSSSSSSS0 + SSSSS0 \times SSSSSSSSSSSSSSSSSSSSSSS0 + SSSSSS0$

On a $2 \times 10 \times 10 + 5 \times 10 + 6$ qui fait apparaitre des multiplications de 10 par lui même. C'est ce qu'on appelle une puissance, ou une exponentiation. On peut réécrire $2 \times 10^2 + 5 \times 10^1 + 6 \times 10^0$

Plus le nombre est grand, plus sa décomposition fera apparaitre de grandes puissances de 10.

---

# Exponentiation

L’opération de groupement récursif des S correspond à l’exponentiation, l’itération de la multiplication
- Soit $x$, $n$ des nombres entier naturels, on pose:
  - $x^0 \rightarrow 1$
  - $x^{Sn} \rightarrow x^n \times x$
- Propriété:
  - $x^{a + b} = x^a \times x^b$

---

# Avec l’exponentiation

- $115 = 100 + 10 + 5 = 10^2 \times 1 + 10^1 \times 1 + 10^0 \times 5$
  - $= SSSSSSSSSS0^{𝑆𝑆0} \times S0 + SSSSSSSSSS0^{𝑆0} \times S0 + SSSSSSSSSS0^0 \times SSSSS0$
- De manière générale, un nombre écrit $a_ka_{k - 1}...a_0$ en base 10 a pour valeur:
  - $10^ka_k + 10^{k-1}a_{k - 1} + ... + 10^0a_0$
- Et peut être convertis en notation $S$ par substitution récursive:
  - $subs(a_ka_{k - 1}...a_0) = SSSSSSSSSS0^{subs(k)} subs(a_k) + SSSSSSSSSS0^{subs(k - 1)} subs(a_{k - 1}) + ... + SSSSSSSSSS0^0 subs(a_0)$

---

# Autres bases

- On a choisit de faire des puissances de 10
- Avec puissances de 2 on obtient la notation binaire
  - On a deux symboles de chiffre, 0 et 1
- Avec puissance de 16 on obtient la notation hexadécimale
  - On a seize symboles de chiffre, 0, 1, ..., 9, A, B, ..., F
- La notation n’est qu’un autre nom pour un nombre, le concept sous jacent reste celui d’une quantité d’objets

---

# Avantages des bases

- Taille de la notation beaucoup plus petite
  - Par exemple, le nombre 123456789 est très grand, mais sa notation en base 10 ne contient que 9 chiffres
  - Le nombre de symbole à utiliser pour représenter un nombre $n$ en base $k$ est de l’ordre de $\log_k(n)$
    - La fonction logarithme c'est l'inverse d'une exponentielle: une exponentielle augmente de plus en plus vite, un logarithme augmente de plus en plus lentement
- Algorithmes efficaces pour addition, multiplication, soustraction, division
  - Car la taille de la notation est petite par rapport aux nombres

---

# Algorithme de l’addition

- Celui qu’on voit en primaire
- On démontre qu’il fonctionne grâce à la décomposition en puissance

---

# Exemple

- $123 + 78$
  - $123 = 10^2 \times 1 + 10^1 \times 2 + 10^0 \times 3$
  - $78 = 10^1 \times 7 + 10^0 \times 8$
- $123 + 78 = 10^2 \times 1 + 10^1 \times 2 + 10^0 \times 3 + 10^1 \times 7 + 10^0 \times 8$
  - $= 10^2 \times 1 + 10^1 \times (2 + 7) + 10^0 \times (3 + 8)$
  - $= 10^2 \times 1 + 10^1 \times (2 + 7) + 10^0 \times (10 + 1)$
  - $= 10^2 \times 1 + 10^1 \times (2 + 7) + 10^1 + 10^0 \times 1$
  - $= 10^2 \times 1 + 10^1 \times (2 + 7 + 1) + 10^0 \times 1$
  - $= 10^2 \times 1 + 10^1 \times (2 + 7 + 1) + 10^0 \times 1$
  - $= 10^2 \times 1 + 10^1 \times 10 + 10^0 \times 1$
  - $= 10^2 \times (1 + 1) + 10^0 \times 1$
  - $= 10^2 \times 2 + 10^1 \times 0 + 10^0 \times 1 = 201$

---

# Algorithme de la multiplication

- $123 \times 78 = 9594$
  - $= 123 \times (10^1 \times 7 + 10^0 \times 8)$
  - $= 123 \times 10^1 \times 7 + 123 \times 10^0 \times 8$
- Le premier terme a $10^1$ pour facteur, c’est ce qui vient rajouter un 0 sur la deuxième ligne d’addition dans l’algo de multiplication
- La puissance qui augmente, c’est la retenue

---
layout: intro
class: text-center
---

# Créer des nombres

---

# Je pense à un nombre

- Je pense à un nombre, je le multiplie par 3, j’ajoute 2, j’obtiens 11, quel est ce nombre ?
- Traduit l’équation $3n + 2 = 11$
- La solution est $n \rightarrow 3$
  - $3n + 2 = 11 \rightarrow 3 \times 3 + 2 = 11 \rightarrow 9 + 2 = 11 \rightarrow 11 = 11$
- Résoudre une équation c'est trouver une substitution des variables qui résulte sur une égalité vraie

---

# Résoudre une équation

- On résout une équation en appliquant la même opération de chaque coté du égal
  - C’est à nouveau de la substitution, à $A = B$ on peut substituer $op(A) = op(B)$
  - $A = B \rightarrow op(A) = op(B)$
- On cherche à isoler l’inconnue en inversant toutes les opérations qui s’appliquent dessus par ordre inverse de priorité
  - $3n + 2 = 11$
  - $\rightarrow 3n + 2 – 2 = 11 – 2$
    - ici $op(A) = A - 2$
  - $\rightarrow 3n + 0 = 9$
  - $\rightarrow 3n = 9$
  - $\rightarrow \frac{3n}{3} = \frac{9}{3}$
    - ici $op(A) = \frac{A}{3}$
  - $\rightarrow n = 3$
- Mais on a n’a pas définit $a – b$ et $\frac{a}{b}$ !

---

# Les opérations inverses

- L’addition s’inverse par soustraction
  - Si $n$ est tel que $n = a + b$, alors on autorise la substitution $n - a \rightarrow b$
    - La soustraction se définit à partir de l’addition
    - Par exemple on a $5 = 3 + 2$, on a donc $5 - 3 \rightarrow 2$
  - En théorie à ce stade on ne peut pas soustraire si $a > n$
    - $b = 3 - 5 \rightarrow 3 = 5 + ?$ (la solution entière n’existe pas)
- La multiplication s’inverse par division
  - Si $n$ est tel que $n = a \times b$, alors on autorise la substitution $b = \frac{n}{a}$
    - La division se définit à partir de la multiplication
    - Par exemple on a $6 = 3 \times 2$, on a donc $\frac{6}{3} \rightarrow 2$
  - En théorie à ce stade on ne peut pas diviser si n ne s’écrit pas comme un produit contenant a
    - $b = \frac{12}{5} \rightarrow 12 = 5 \times ?$ (la solution entière n’existe pas)

---

# Equation à solution « négative »

- Prenons l’équation $n + 5 = 0$
- Pas de solution a priori, la représentation en quantités de 🍎 ne traduit pas ce genre de concept
- Représentations intuitives possibles
  - La notion de dette:
    - $n + 🍎🍎🍎🍎🍎 = 0$ ?
    - On me donne 5 pommes, mais mon total est zéro. C'est probablement que j’en dois 5 à quelqu’un. $n$ est donc ce nombre qui représente ma dette de 5 pommes.
  - La notion de distance, si j’avance de 5 j’atteins 0. $n$ est donc cette position qui me permet d’atteindre 0 en avançant de 5.

---

# Création des nombres négatifs

- On « étend » les nombres entiers en « créant » l’ensemble des solutions aux équation de la forme $n + a = 0$
  - Nombre entier naturel + nombres négatifs = nombre entiers relatifs, ou juste nombres entiers
- Si $n + a = 0$, on pose la notation $n \rightarrow -a$
  - Par exemple, si $n + 5 = 0$, alors $n \rightarrow -5$, on peut donc écrire $-5 + 5 = 0$
- En définissant cette notation, on s’autorise une nouvelle règle de substitution:
  - $n + -n \rightarrow 0$ quelque soit $n$

---

# Création d’objets

- De manière générale, les mathématiciens créé des entités (nombres ou autres) qui respectent certaines propriétés
- Lorsqu’on pose des équations qui n’ont pas de solution, on peut se permettre d’étendre notre univers avec de nouvelles entités qui solutionnent ces équations
- A condition que ces entités se comportent de manière cohérente par rapport au cadre initial (même propriétés sur les opérations, pas d’incohérences)

---

# Notation et sens

- On a choisit le symbole « - » pour représenter les nombres négatifs, on aurait pu prendre ce qu’on veut
- Il est essentiel que les propriétés de l’addition (et de la soustraction) restent les même lorsque appliqués au nombre négatifs
- Syntaxiquement, le $–$ unaire n’est pas la même chose à priori que l’opération binaire $–$ entre deux nombres
  - Mais on pourrait démontrer que la sémantique des deux symboles est proche, ce qui justifie d'utiliser le même symbole
  - Par exemple, on pourrait vérifier des propriétés comme:
    - $0 - n = -n$ pour tout $n$
    - $(-1) \times n = -n$ pour tout $n$
  - Cela mène à des règles de calcul apprisent au collège comme $a + -b = a – b$, ou $a - -b = a + b$
    - Ces règles à priori arbitraire se démontrent
- Lorsque des concepts se rejoignent (ici "soustraction" et "nombre négatif"), les mathématiciens choisissent des notations communes pour traduire ce lien (ici le symbole $-$)

---

# Equation à solution « rationnelle »

- Prenons l’équation $n \times 5 = 3$
- Pas de solution a priori, la représentation en quantités de 🍎 ne traduit pas ce genre de concept
- Représentations intuitives possibles:
  - Découpe d’un gâteau en parts: le nombre $n$ dans $n \times 5 = 3$ est un nombre représentant 3 parts sur 5, on le note $\frac{3}{5}$
  - Découpage multi-résolution de la droite des entiers, pratique pour une représentation géométrique des opérations

---

# Création des nombre rationnels

- On « étend » les nombres entiers en « créant » l’ensemble des solutions aux équation de la forme $n \times b = a$
  - Nombre entier + nombres fractionnaires = nombre rationnels
- Si $n \times b = a$, on pose la notation $n \rightarrow \frac{a}{b}$
- Comme pour les négatifs, sa notation et la relation à l’addition/soustraction, on pourrait refaire un certain nombre de démonstration formelles pour vérifier que cette notation conduit à des propriétés respectant les règles usuelles de la multiplication/division.
  - Exemple: on pourrait tenter de montrer que la notation formelle $\frac{a \times b}{c}$ est conceptuellement équivalente au nombre résultant de l’opération $a \times \frac{b}{c}$, que $\frac{a}{a}$ correspond au nombre 1, etc.

---

# Représentation géométrique

<div class="flex justify-center">
  <img border="rounded" src="/rationnels.png" width="600"/>
</div>

---

# Les nombres rationnels sont t’il suffisants ?

- Peut-on représenter n’importe quel longueur géométrique avec un rationnel ?
- A priori oui
  - Soit $x$, $y$ deux rationnels, il existe une infinité de rationnels dans l’intervalle $[x, y]$
  - Le milieu de l’intervalle est le rationnel $\frac{x + y}{2}$
  - On peut découper autant qu’on veut

---

# Le nombre $\sqrt{2}$

- Le nombre $\sqrt{2}$ peut être construit géométriquement
- (montrer figure)

---

# L’équation de solution $\sqrt{2}$

- $\sqrt{2}$ est la solution de l’équation $n^2 = 2$
- Ce nombre est t’il rationnel ?

---

# Démonstration

- Supposons qu’il existe $a, b$ entiers tel que $\sqrt{2} = \frac{a}{b}$  avec
  - $a$ et $b$ sans facteurs communs (sinon on simplifie la fraction)
    - Par exemple, si $a=21$ et $b=14$, alors $a=7\times3$ et $b=7\times2$
    - On aurait $\frac{a}{b} = \frac{21}{14} = \frac{7\times3}{7\times2} = \frac{3}{2}$
    - Plutot que s'intéresser à $a=21$ et $b=14$, on peut simplifier et s'intéresser directement à $a=3$ et $b=2$
  - Cela implique que $a$ et $b$ ne sont pas pair tous les deux
    - Sinon $2$ est un facteur commun
- $\sqrt{2} = \frac{a}{b} \iff 2 = \frac{a^2}{b^2}  \iff a^2 = 2b^2$
- Donc $a^2$ est pair ce qui implique $a$ pair. On peut donc trouver $k$ tel que $a = 2k$
- $a^2 = 2b^2 \iff 4k^2 = 2b^2 \iff 2k^2 = b^2$
- Donc $b^2$ est pair ce qui implique $b$ pair. Contradiction avec "$a$ et $b$ ne sont pas pair tous les deux", donc $\sqrt{2}$ ne peut s’écrire comme fraction de 2 nombres entiers

---

# Création des nombres réels

- Un ensemble nettement plus compliqué à définir formellement que ce qu’on a vu jusqu’à présent
- Géométriquement, l’ensemble des longueurs de segment, des aires, …
- Numériquement, plusieurs définitions avancées possibles
  - Coupures de Dedekind, un réel = l’ensemble des rationnels qui lui sont strictement inferieurs
  - Les suites de Cauchy, un réel = une suite de rationnels convergeant vers lui
  - Approche axiomatique, série de définitions caractérisant l’ensemble en question
  - https://www.wikiwand.com/fr/Construction_des_nombres_r%C3%A9els

---
layout: intro
class: text-center
---

# Représentation informatique

---

# Représentation binaire

- Les nombres sont représenté en base 2 au niveau machine
- En électronique numérique on travaille directement avec des composants implémentant un calcul binaire
- Les processeurs implémentent matériellement les opérations classiques sur les int et les float de tailles 8, 16, 32, 64, 128, 256

---

# Nombres entiers

- Le type int décliné sous ses formes int8 (char, 8 bits, un octet), int16 (short, 16 bits, un mot), int32 (int, 32 bits, 4 octets, deux mots), int64 (long long int, 64 bits, 8 octets, 4 mots)
- En version non signée: unsigned int
  - Peut représenter les nombres de $0$ à $2^n - 1$ ou n est le nombre de bits
  - On représente un nombre par sa notation en base 2
    - $14786528 \rightarrow 00000000111000011001111111100000$
- En version signée:
  - On utilise un bit pour le signe

---

# Positifs et négatifs

- Plusieurs manières possibles de représenter des positifs et négatifs
  - Signe + Magnitude
  - Complément à un
  - Complément à deux
    - La méthode utilisée sur les CPU modernes

---

# Signe + Magnitude

- Méthode la plus naive
- Un bit pour le signe (0 = positif, 1 = negatif)
- Le reste on écrit le nombre en valeur absolue en base 2
  - $58 = 00111010$
  - $-58 = 10111010$
- On peut représenter les nombre de $-2^{n - 1} -1$ à $2^{n - 1} -1$
- Problèmes:
  - 2 représentations pour zéro
    - $0 = 00000000 = 10000000$
  - Arithmétique compliquée

---

# Complément à un

- On inverse tous les bits de la représentation binaire du positif
  - $58 = 00111010$
  - $-58 = 11000101$
- On peut représenter les nombre de $-2^{n - 1}-1$ à $2^{n - 1}-1$
- L’arithmétique est simple
  - On fait une addition « classique » avec retenue
  - S’il y a une retenue à la fin on la rajoute à droite
- Problèmes:
  - 2 représentations pour zéro
    - $0 = 00000000 = 11111111$

---

# Complément à deux

- On inverse tous les bits de la représentation binaire du positif et on ajoute un
  - $58 = 00111010$
  - $-58 = 11000101 + 1 = 11000110$
- On peut représenter les nombre de $- 2^{n - 1}$  à $2^{n - 1}-1$
- Une seule représentation pour zéro
  - En effet, si on essaye de faire $-0 = - 00000000 = 11111111 + 1 = 00000000$
- Arithmétique ultra simple
  - Addition « classique » avec retenue
  - Si retenue à la fin, on l’ignore
  - Soustraction = ajout du négatif

---

# Complément à deux sur 32 bits

- On doit complémenter tous les bits
  - $58 = 00000000000000000000000000111010$
  - $-58 = 11111111111111111111111111000110$
- En code, on a `–n == ~n + 1`

---

# Overflow/underflow

- La représentation finie + arithmétique implique du danger:
  - $2^{31}-1 = 2147483647 = 01111111111111111111111111111111$
  - $2147483647 + 1 = 10000000000000000000000000000000$
    - $= - 2^{31} = -2147483648$

---

# Trick

- On peut obtenir `MAX_UINT` en faisant `(unsigned int)-1`
  - En effet en int $-1 = 11111111111111111111111111111111$
  - Mais c’est aussi $2^{32}-1$ en unsigned int
  - Le cast des int vers uint ne change pas la représentation (c’est gratuit)

---

# Remarque en base 10

- Notez qu’en base 10 on pourrait aussi représenter les négatifs en complément à 10
  - On fait le complément à 9 de chaque chiffre et on ajoute 1
  - C’est comme avoir une infinité de 9 à gauche sur les négatifs
  - Comme on a une infinité virtuelle de 0 à gauche sur les positifs
- $-58 \rightarrow ...941 + 1 \rightarrow ...942$
- Essayons $58 + -58$
  - $...058 + ...942 = ...000$
- $-1 \rightarrow ...98 + 1 = ...9$
- Cela donne une belle symétrie
  - $...81 (-19)$, $...82 (-18)$, ..., $...89 (-11)$, $...90 (-10)$, $...91 (-9)$, ..., $...98 (-2)$ $...99 (-1)$, $...0$, $...01$, $...02$
  - Cela permet d’étendre la notation en base 10 sans introduire de symbole supplémentaire

---

# Little endian / Big endian

- On est habitué à se représenter les nombres de gauche à droite:
  - 58 = 00111010
  - On s’attendrait a avoir: 00000000 00000000 00000000 00111010 sur 32 bits
- Cela dépend du processeur
  - Little endian = 00111010 00000000 00000000 00000000
  - Les octets sont inversé par rapport à notre représentation classique
- Mnémotechnique: Little = petit bouts d’abord

---

# Code

- Voir le fichier [integers.cpp](/integers.cpp)

---

# Nombre flottants

- On pourrait représenter les nombres décimaux simplement
  - Un int pour la partie entière
  - Un uint pour la partie décimale
  - Une représentation en point fixe => un nombre de chiffres après la virgule, et on peut tout représenter en int
- Problème: même résolution pour toutes les tailles de nombre
- Or on manipule plus souvent des petits nombres
  - => besoin de plus de précision proche de zéro

---

# Norme IEEE-754

- Sur 32 bits:`seeeeeeeemmmmmmmmmmmmmmmmmmmmmmm`
  - `s`:le bit de signe
  - `e`:un exposant biaisé, encodé en uint8
  - `m`:une mantisse, encodé en uint23
- La valeur du nombre est $(-1)^s2^{e - bias}(1 + 0.m)$
  - Ou $0.m$ est le nombre dont la partie décimale écrit en binaire est $m$
  - Ou $bias$ est $2^{8−1}−1=127$
  - On utilise le nombre de bit de l’exposant pour calculer le biais

---

# Remarque sur puissance négative

- On a $x^{-n} = \frac{1}{x^n}$
- En effet: $1 = x^{0} = x^{n + -n} = x^nx^{-n} \iff x^{-n} = \frac{1}{x^n}$
- Donc $2^{-n} = \frac{1}{2^n}$ ce qui nous permet des facteurs de plus en plus précis dans dans $(-1)^{s}2^{e - bias}(1 + 0.m)$

---

# Notation décimale binaire

- Le nombre noté en binaire $0.m_1m_2...m_k$ à pour valeur:
  - $m_1 2^{-1} + m_2 2^{-2} + ... + m_k 2^{-k} = \frac{m_1}{2} + \frac{m_2}{2^2} + ... + \frac{m_k}{2^k}$

---

# Expérimentation sur 4 bits positif

- Sur la représentation `eemm`, le biais est $2^{2−1}−1=  1$
- Commençons par $1 + 0.mm$
  - $mm = 00$ => $1 + 0.00 = 1$
  - $mm = 01$ => $1 + 0.01 = 1 + 0.25 = 1.25$
  - $mm = 10$ => $1 + 0.10 = 1 + 0.5 = 1.5$
  - $mm = 11$ => $1 + 0.11 = 1 + 0.5 + 0.25 = 1.75$
- Et $2 ^{e - bias} = 2^{e - 1}$
  - $ee = 00$ (0), on a $2^{0−1}=0.5$ (0.5, 0.625, 0.75, 0.875)
  - $ee = 01$ (1), on a $2^{1−1}=1$ (1, 1.25, 1.5, 1.75)
  - $ee = 10$ (2), on a $2^{2−1}=2$ (2, 2.5, 3, 3.5)
  - $ee = 11$ (3), on a $2^{3−1}=4$ (4, 5, 6, 7)
- => On obtient assez peu de nombres, avec des trous
- Ou est 0 ?

---

# Rajout de cas particuliers

- si l'exposant biaisé et la mantisse sont tous deux nuls, le nombre est ±0 (selon le bit de signe)
- si l'exposant biaisé est égal à $2^8−1=255$, et si la mantisse est nulle, le nombre est ±infini (selon le bit de signe)
- si l'exposant biaisé est égal à $2^8−1=255$, mais que la mantisse n'est pas nulle, le nombre est NaN (not a number : pas un nombre)

---

# Représentation en Level of Detail

- Sur 32 bits: `seeeeeeeemmmmmmmmmmmmmmmmmmmmmmm`
- On a $2^{23}$ combinaison possible de mantisse, qui représente des nombres à virgule fixe de la forme $1 + m_1 2^{-1} + m_2 2^{-2} + ... + m_{23} 2^{-23}$
- `eeeeeeee` permet de scaler tous ces nombres de $2^{−126}$ à $2^{127}$
- Lorsque `eeeeeeee` augmente, l’écart entre toutes les combinaisons augmente également
- A partir de $2^{23}$ on a même plus de virgule
- A partir de $2^{24}$ on avance de 2 en 2

---

# Avantages et Limites

- Limites
  - Très peu de précision pour les grands nombres
  - Représentation ambigüe, cas particuliers
- Avantages
  - Très grande précision pour les petits nombres
  - Calcul scientifique à petite échelle
- Conclusion
  - Si besoin de manipuler des grand nombres, les floats ne sont pas adapté
  - Ou alors changer d’espace via scale

---

# Code

- Voir le fichier [floats.cpp](/floats.cpp)

---

# Document "Binary Fundamentals"

- Un pdf récapitulatif sur la représentation et les opérations binaire: [Binary Fundamentals](/binary_fund.pdf)

---
layout: intro
class: text-center
---

# TP: Algorithmique numérique

---

# Itératif, récursif

- Juste un point pour être sur que tout le monde est ok
- En gros itératif = algos avec des boucles
- récursif = algos avec des fonctions qui se rappelle
  - C’est ce qu’on a fait pour définir addition, multiplication, …
    - $n + 0 \rightarrow n$
    - $n + Sm \rightarrow S(n + m)$
    - `plus(n, 0) = n`
    - `plus(n, m+1) = plus(n, m)+1`

---

# Calcul de factorielle

- La fonction factorielle de $n$ notée $n!$ est définie par:
  - $0! \rightarrow 1$
  - $n! \rightarrow 1 \times 2 \times ...  \times n$ pour $n > 0$
- On remarque que $n! = n \times (n - 1)!$
- Ecrire la fonction `facto_ite(n)` qui calcule la factorielle en itératif
- Ecrire la fonction `facto_rec(n)` qui calcule la factorielle en récursif

---

# Suite de Fibonacci

- La suite de Fibonacci est définie par:
  - $F_0 \rightarrow 0$
  - $F_1 \rightarrow 1$
  - $F_n \rightarrow F_{n-1} + F_{n-2}$ pour $n > 1$
- Ecrire la fonction `fibo_rec(n)` qui calcule un élement de la suite en récursif
- Ecrire la fonction `fibo_ite(n)` qui calcule un élement de la suite en itératif
- Comparez les performances, comment expliquer une telle différence ?

---

# Calcul du nombre d’or et $\sqrt{5}$

- On peut utiliser des définitions de suites et leur limites pour calculer des nombres irrationnels
- Le nombre d’or est défini par:
  - $\phi = \lim_{n \rightarrow \infty} \frac{F_{n+1}}{F_n}$
  - L'opérateur limite $\lim_{n \rightarrow \infty}$ indique que plus $n$ augmente, plus $\frac{F_{n+1}}{F_n}$ s'approche du nombre d'or
- Ecrire une fonction `golden_phi(n)` qui calcule une approximation du nombre d’or (plus n est élevé, plus l’approximation doit être précise)
- On a également:
  - $\phi = \frac{1 + \sqrt{5}}{2}$
- Ecrire une fonction `sqrt5(n)` qui calcule une approximation de $\sqrt{5}$. Comment vérifier la qualité de l’approximation ?

---

# Elévation à la puissance

- Trouver un algorithme efficace pour implémenter une fonction `my_pow(a, n)` (avec a flottant, n entier) calculant $a^n$

---
layout: intro
class: text-center
---

# Projet 1 – Arithmatoy

---

# Sujet

- L'objectif de ce projet est d'implémenter en C les algorithmes d'addition, soustraction et multiplication vu à l'école primaire.
- Vous trouverez le sujet et les instructions dans le [README du projet](https://gitlab.com/maths-2600/monorepo/-/blob/main/apps/arithmatoy/README.md?ref_type=heads).
