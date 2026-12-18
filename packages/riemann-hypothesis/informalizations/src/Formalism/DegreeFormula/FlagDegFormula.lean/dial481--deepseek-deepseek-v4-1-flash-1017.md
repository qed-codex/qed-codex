---
module: "src/Formalism/DegreeFormula/FlagDegFormula.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central object of this module is a real-valued degree functional on polynomials in variables indexed by a finite set of “blocks” and a finite position set of size $N$. The module states—without proving them—seven named propositions about this functional. The main proposition, recorded as the flag degree formula, predicts that the value of this functional on powers of a negative linear form is a factorial times a Weyl-type product. The remaining six propositions isolate structural properties of the degree functional: antisymmetry under swapping variables within a block, annihilation by positive power sums and by positive-degree elementary symmetric polynomials, a normalization at the monomial $\prod_{r\in I}\prod_{a=0}^{N-1}(-z_{r,a})^{N-1-a}$, multiplicativity over disjoint unions of blocks, and vanishing on homogeneous polynomials whose total degree differs from the dimension parameter.

<!-- lean: Formalism.DegreeFormula.dimFl -->
**Definition 1 (Dimension parameter).** Let $I$ be a finite set and let $N$ be a natural number. The dimension parameter is

$$
d_{I,N}=|I|\cdot \frac{N(N-1)}{2}.
$$

<!-- lean: Formalism.DegreeFormula.permExp -->
**Definition 2 (Permutation exponent).** For each block $r\in I$, let $\sigma_r$ be a permutation of the position set $\{0,\dots,N-1\}$. The exponent vector $e_\sigma$ on $I\times\{0,\dots,N-1\}$ is defined by

$$
e_\sigma(r,a)=N-1-\sigma_r(a),
$$

where $\sigma_r(a)$ is regarded as a natural number. Equivalently, the exponent of the variable in block $r$ and position $a$ is the number of positions strictly above $\sigma_r(a)$.

<!-- lean: Formalism.DegreeFormula.degFl -->
**Definition 3 (Degree functional).** Let $z_{r,a}$ denote the real variable indexed by a block $r\in I$ and a position $a\in\{0,\dots,N-1\}$. For a real polynomial $P$ in these variables, define

$$
D_{I,N}(P)
=
(-1)^{d_{I,N}}
\sum_{\sigma:I\to \operatorname{Sym}(\{0,\dots,N-1\})}
\left(\prod_{r\in I}\operatorname{sgn}(\sigma_r)\right)
[z^{e_\sigma}]P,
$$

where the sum runs over all families of permutations $\sigma=(\sigma_r)_{r\in I}$, and $[z^{e_\sigma}]P$ is the coefficient of the monomial with exponent vector $e_\sigma$.

<!-- lean: Formalism.DegreeFormula.linRoot -->
**Definition 4 (Linear form).** For a real array $\lambda=(\lambda_{r,a})$ indexed by $I\times\{0,\dots,N-1\}$, define the negative linear form

$$
L_\lambda
=
-\sum_{r\in I}\sum_{a=0}^{N-1}\lambda_{r,a}z_{r,a}.
$$

<!-- lean: Formalism.DegreeFormula.flagDeg -->
**Definition 5 (Flag degree).** For the same data $I,N,\lambda$, the flag degree is

$$
F_{I,N}(\lambda)=D_{I,N}\!\left(L_\lambda^{\,d_{I,N}}\right).
$$

<!-- lean: Formalism.DegreeFormula.weylProd -->
**Definition 6 (Weyl product).** For a real array $\lambda=(\lambda_{r,a})$, define

$$
W_{I,N}(\lambda)
=
\prod_{r\in I}\prod_{0\le a<b<N}
\frac{\lambda_{r,a}-\lambda_{r,b}}{b-a}.
$$

The inner product is over all ordered pairs of positions $a<b$.

<!-- lean: Formalism.DegreeFormula.FlagDegFormula -->
**Definition 7 (Flag degree formula).** The flag degree formula is the proposition that for every finite set $I$, every natural number $N$, and every real array $\lambda=(\lambda_{r,a})$,

$$
F_{I,N}(\lambda)
=
d_{I,N}!\; W_{I,N}(\lambda),
$$

where $d_{I,N}!$ is regarded as a real scalar.

<!-- lean: Formalism.DegreeFormula.DegFlAnti -->
**Definition 8 (Antisymmetry).** Let $r\in I$ and let $a,b\in\{0,\dots,N-1\}$ be distinct. Let $T_{r,a,b}$ be the variable substitution that swaps $z_{r,a}$ and $z_{r,b}$ and fixes every other variable. The antisymmetry property is the assertion that for every real polynomial $P$,

$$
D_{I,N}\!\left(T_{r,a,b}P\right)
=
-D_{I,N}(P).
$$

<!-- lean: Formalism.DegreeFormula.DegFlPowerSum -->
**Definition 9 (Power-sum annihilation).** The power-sum annihilation property is the proposition that for every finite set $I$, every natural number $N$, every block $r\in I$, every integer $m\ge 1$, and every real polynomial $P$,

$$
D_{I,N}\!\left(\left(\sum_{a=0}^{N-1}z_{r,a}^{m}\right)P\right)=0.
$$

<!-- lean: Formalism.DegreeFormula.DegFlPoint -->
**Definition 10 (Normalization).** Consider the monomial

$$
\prod_{r\in I}\prod_{a=0}^{N-1}(-z_{r,a})^{N-1-a},
$$

with exponents running from $N-1$ down to $0$. The normalization property is

$$
D_{I,N}\!\left(\prod_{r\in I}\prod_{a=0}^{N-1}(-z_{r,a})^{N-1-a}\right)=1.
$$

<!-- lean: Formalism.DegreeFormula.DegFlMul -->
**Definition 11 (Multiplicativity over disjoint unions).** Let $I$ and $J$ be finite sets. For a real polynomial $P$ in the variables with block indices in $I$, let $P^{\mathrm{left}}$ be its image in the variables with block indices in the disjoint union $I\sqcup J$, using the left inclusion $I\to I\sqcup J$. Similarly, for a real polynomial $Q$ in the variables with block indices in $J$, let $Q^{\mathrm{right}}$ be its image using the right inclusion $J\to I\sqcup J$. The multiplicativity property is

$$
D_{I\sqcup J,N}\!\left(P^{\mathrm{left}}Q^{\mathrm{right}}\right)
=
D_{I,N}(P)\,D_{J,N}(Q).
$$

<!-- lean: Formalism.DegreeFormula.DegFlEsymm -->
**Definition 12 (Elementary-symmetric annihilation).** For $r\in I$ and $k\ge 1$, let

$$
E_{r,k}
=
\sum_{\substack{S\subseteq\{0,\dots,N-1\}\\ |S|=k}}
\prod_{a\in S}z_{r,a}
$$

be the elementary symmetric polynomial of degree $k$ in the variables of block $r$. The elementary-symmetric annihilation property is the proposition that for every finite set $I$, every natural number $N$, every $r\in I$, every $k\ge 1$, and every real polynomial $P$,

$$
D_{I,N}\!\left(E_{r,k}P\right)=0.
$$

<!-- lean: Formalism.DegreeFormula.DegFlHomog -->
**Definition 13 (Homogeneity vanishing).** The homogeneity vanishing property is the proposition that for every finite set $I$, every natural number $N$, every natural number $h$, and every real polynomial $P$ that is homogeneous of total degree $h$ with $h\neq d_{I,N}$,

$$
D_{I,N}(P)=0.
$$
