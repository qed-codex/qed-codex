---
module: "src/Formalism/SuccessiveMinima/DefsMink.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the geometric and measure-theoretic objects used in a Minkowski-type successive-minima formalism. It defines a truncated integer lattice in $\mathbb R^n$, a half-open box depending on a level $j$, and the Lebesgue measure of the intersection of that box with integer translates of a set. The main formal statements are six named propositions: a unit-cube bound, a level-monotonicity inequality, a scaling inequality, a Minkowski core volume bound, a collection of successive-minima facts, and the existence of an integral basis adapted to a given real linearly independent tuple. The module contains no proofs; the six proposition-valued definitions are statements only, not established theorems.

For $n,j\in\mathbb N$, identify the index set with $\{0,\dots,n-1\}$, and write $x_i$ for the $i$-th coordinate of $x\in\mathbb R^n$.

<!-- lean: Formalism.FN.latJ -->
**Definition 1 (Truncated integer lattice).** For $n,j\in\mathbb N$, let
$$
\Lambda_{n,j}
=
\{k\in\mathbb R^n : \text{every }k_i\in\mathbb Z,\ \text{and }k_i=0\text{ whenever }j\le i\}.
$$
Thus $\Lambda_{n,j}$ consists of integer vectors supported only in the coordinates $i<j$.

<!-- lean: Formalism.FN.boxJ -->
**Definition 2 (Half-open box with unrestricted tail).** For $n,j\in\mathbb N$, let
$$
B_{n,j}
=
\{u\in\mathbb R^n : 0\le u_i<1\text{ for every }i<j\}.
$$
Coordinates with $i\ge j$ are unrestricted.

<!-- lean: Formalism.FN.Gj -->
**Definition 3 (Box-lattice intersection measure).** For $n,j\in\mathbb N$ and $A\subseteq\mathbb R^n$, let
$$
G_{n,j}(A)
=
\operatorname{vol}_n\bigl(B_{n,j}\cap(A+\Lambda_{n,j})\bigr),
$$
where $\operatorname{vol}_n$ is Lebesgue measure on $\mathbb R^n$, taking values in the extended nonnegative reals, and $A+\Lambda_{n,j}$ is the pointwise sum.

<!-- lean: Formalism.FN.GjTop -->
**Named Proposition 4 (Unit-cube bound).** For every $n\in\mathbb N$ and every $A\subseteq\mathbb R^n$,
$$
G_{n,n}(A)\le 1.
$$

<!-- lean: Formalism.FN.GjLevel -->
**Named Proposition 5 (Level monotonicity).** Let $n,j\in\mathbb N$ with $j<n$, and let $A\subseteq\mathbb R^n$ be open. Suppose that whenever $x,y\in A$ and every coordinate difference $x_i-y_i$ is an integer, then $x_i=y_i$ for all $i\ge j$. Then
$$
G_{n,j}(A)\le G_{n,j+1}(A).
$$

<!-- lean: Formalism.FN.GjScale -->
**Named Proposition 6 (Scaling inequality).** Let $n,j\in\mathbb N$ with $j\le n$. Let $C\subseteq\mathbb R^n$ be open, convex, symmetric in the sense that $x\in C$ implies $-x\in C$, and bounded. Let $t,t'\in\mathbb R$ with $0<t\le t'$. Then
$$
\left(\frac{t'}{t}\right)^{n-j}G_{n,j}(tC)\le G_{n,j}(t'C),
$$
where the factor is interpreted as a nonnegative extended-real multiplier and $tC=\{tc:c\in C\}$.

<!-- lean: Formalism.FN.MinkCore -->
**Named Proposition 7 (Minkowski core volume bound).** Let $n\in\mathbb N$, let $C\subseteq\mathbb R^n$ be open, convex, symmetric, and bounded, and let $\lambda_0,\dots,\lambda_{n-1}$ be positive real numbers with $\lambda_0\le\cdots\le\lambda_{n-1}$. Suppose that for every $r\in\{0,\dots,n-1\}$, any two points $x,y\in\lambda_r C$ whose coordinate differences $x_i-y_i$ are all integers satisfy $x_i=y_i$ for every $i\ge r$. Then
$$
\operatorname{vol}_n(C)\prod_{i=0}^{n-1}\lambda_i\le 1,
$$
where $\operatorname{vol}_n(C)$ denotes the real-valued Lebesgue volume of $C$.

For the successive-minima statement, recall the imported quantity
$$
\operatorname{succMin}(L,K,i)
=
\inf\{t\ge 0 : i\le \dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L\cap tK)\},
$$
where $E$ is a real normed vector space, $L\subseteq E$ is a $\mathbb Z$-submodule, $K\subseteq E$, $i\in\mathbb N$, and $tK=\{tk:k\in K\}$.

<!-- lean: Formalism.FN.SuccMinFacts -->
**Named Proposition 8 (Successive-minima facts).** Let $E$ be a finite-dimensional real normed vector space, let $L\subseteq E$ be a discrete $\mathbb Z$-submodule whose $\mathbb R$-span is all of $E$ (a full $\mathbb Z$-lattice in $E$), and let $K\subseteq E$ be compact, convex, symmetric, and satisfy $0\in K^\circ$. Put $d=\dim_{\mathbb R}E$ and $\mu_i=\operatorname{succMin}(L,K,i+1)$ for $i=0,\dots,d-1$. Then there exist $v_0,\dots,v_{d-1}\in E$ such that:
- $v_0,\dots,v_{d-1}$ are linearly independent over $\mathbb R$;
- $v_i\in L$ for every $i$;
- $v_i\in \mu_i K$ for every $i$;
- $\mu_i>0$ for every $i$;
- $\mu_0\le\mu_1\le\cdots\le\mu_{d-1}$;
- for every $i$ and every $u\in L$ with $u\in \mu_i K^\circ$, one has
$$
u\in\operatorname{span}_{\mathbb R}\{v_0,\dots,v_{i-1}\}.
$$

<!-- lean: Formalism.FN.AdaptedBasis -->
**Named Proposition 9 (Adapted integral basis).** Let $E$ be a finite-dimensional real normed vector space, let $L\subseteq E$ be a discrete $\mathbb Z$-submodule whose $\mathbb R$-span is all of $E$ (a full $\mathbb Z$-lattice in $E$), and put $d=\dim_{\mathbb R}E$. Let $v_0,\dots,v_{d-1}\in L$ be linearly independent over $\mathbb R$. Then there exists a $\mathbb Z$-basis $b_0,\dots,b_{d-1}$ of $L$ such that, for every $s\in\{0,\dots,d-1\}$,
$$
\operatorname{span}_{\mathbb R}\{b_i:i\le s\}
=
\operatorname{span}_{\mathbb R}\{v_i:i\le s\},
$$
where each $b_i$ is viewed as an element of $E$ via the inclusion $L\subseteq E$.
