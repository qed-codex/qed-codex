---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldInducedClassFunction.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

The main result is that induction from a subgroup preserves the property of being a character defined over a subfield. Let $K$ and $L$ be characteristic-zero fields, with $L$ a $K$-algebra, let $G$ be a finite group, let $H\le G$, and let $\psi:H\to L$. If $\psi$ is the $L$-valued character of a finite-dimensional $K$-representation of $H$, then the induced function on $G$ is the $L$-valued character of a finite-dimensional $K$-representation of $G$.

The central idea is twofold. First, characters are constant on conjugacy classes, so $\psi(s^{-1}hs)=\psi(h)$ for all $h,s\in H$. Second, the induced function can be rewritten as a sum over cosets of conjugates of the zero extension of $\psi$. The standard induced representation realizes this coset sum as a character over $K$.

## Definitions

Let $\iota:K\to L$ be the algebra map. A function $\phi:J\to L$ on a group $J$ is a $K$-character over $L$ if there exist an integer $d\ge 0$ and a representation $\sigma:J\to GL_d(K)$ such that

$$
\phi(j)=\iota(\operatorname{tr}\sigma(j))
$$

for every $j\in J$.

Now let $G$ be finite, let $H\le G$, and let $\psi:H\to L$. Define the zero extension $\tilde\psi:G\to L$ by

$$
\tilde\psi(y)=
\begin{cases}
\psi(y), & y\in H,\\
0, & y\notin H.
\end{cases}
$$

The induced function is

$$
\operatorname{ind}_H^G\psi(g)
=
\frac{1}{|H|}\sum_{x\in G}\tilde\psi(x^{-1}gx),
$$

where $|H|$ is viewed as an element of $L$. Since $G$ is finite and $L$ has characteristic zero, the sum is finite and $|H|\neq 0$ in $L$.

## Lemma 1: Characters are class functions

If $\psi:H\to L$ is a $K$-character over $L$, then

$$
\psi(s^{-1}hs)=\psi(h)
$$

for all $h,s\in H$.

Indeed, choose a representation $\rho:H\to GL_n(K)$ with $\psi=\iota\circ\operatorname{tr}\circ\rho$. Since

$$
\rho(s^{-1}hs)=\rho(s)^{-1}\rho(h)\rho(s),
$$

the trace is unchanged by conjugation, and applying $\iota$ gives the claim.

## Lemma 2: Coset form of the induced function

Assume $\psi:H\to L$ is constant on conjugacy classes of $H$. Choose one representative $q$ from each left coset $qH$ of $H$ in $G$. Then for every $g\in G$,

$$
\operatorname{ind}_H^G\psi(g)
=
\sum_{q}\tilde\psi(q^{-1}gq),
$$

where the sum is over the chosen coset representatives.

To see this, partition $G$ into left cosets $qH$. An element of such a coset has the form $x=qt$ with $t\in H$, so

$$
x^{-1}gx=t^{-1}q^{-1}gqt.
$$

If $q^{-1}gq\notin H$, then $t^{-1}q^{-1}gqt\notin H$ as well, and both sides are zero. If $q^{-1}gq\in H$, then $t^{-1}q^{-1}gqt\in H$, and the class-function property gives

$$
\psi(t^{-1}q^{-1}gqt)=\psi(q^{-1}gq).
$$

Thus every element of the coset $qH$ contributes the same value $\tilde\psi(q^{-1}gq)$. There are $|H|$ elements in the coset, so the factor $1/|H|$ in the definition cancels, yielding the displayed coset sum.

<!-- lean: GlobalTheory.BI.isChar_ind -->
## Theorem: Induction preserves characters over a subfield

Let $K$ and $L$ be characteristic-zero fields, let $L$ be a $K$-algebra, let $G$ be a finite group, let $H\le G$, and let $\psi:H\to L$. If $\psi$ is a $K$-character over $L$, then $\operatorname{ind}_H^G\psi$ is a $K$-character over $L$.

Proof. By Lemma 1, $\psi$ is a class function on $H$, so Lemma 2 applies. Choose a representation $\rho:H\to GL_d(K)$ such that $\psi=\iota\circ\chi_\rho$ on $H$, where $\chi_\rho(h)=\operatorname{tr}\rho(h)$. Let $V=K^d$, and form the induced representation

$$
W=K[G]\otimes_{K[H]}V,
$$

where $K[G]$ is the group algebra of $G$ over $K$. The group $G$ acts on $W$ by left multiplication on $K[G]$. Since $G$ is finite and $V$ is finite-dimensional, $W$ is finite-dimensional over $K$.

The character $\chi_W$ of $W$ is given by

$$
\chi_W(g)=\sum_{q}\widetilde{\chi_\rho}(q^{-1}gq),
$$

where the sum is over representatives $q$ of the left cosets of $H$ in $G$, and $\widetilde{\chi_\rho}$ denotes the zero extension of $\chi_\rho$ from $H$ to $G$. Indeed, after choosing coset representatives, the induced module is a direct sum of copies of $V$ indexed by the left cosets. The trace at $g$ receives a contribution from the coset $qH$ exactly when $g qH=qH$, and on that summand the action is given by $\rho(q^{-1}gq)$.

Applying $\iota$, and using $\psi=\iota\circ\chi_\rho$ on $H$ together with $\iota(0)=0$, gives

$$
\iota(\chi_W(g))
=
\sum_{q}\tilde\psi(q^{-1}gq)
=
\operatorname{ind}_H^G\psi(g),
$$

where the last equality is Lemma 2. Therefore $\operatorname{ind}_H^G\psi$ is the $L$-valued character of the finite-dimensional $K$-representation $W$. Hence $\operatorname{ind}_H^G\psi$ is a $K$-character over $L$.

The characteristic-zero assumptions make $|H|$ invertible in both $K$ and $L$, so the averaged formulas are legitimate, and the algebra structure on $L$ provides the map $\iota$ from $K$-valued traces to $L$-valued characters.
