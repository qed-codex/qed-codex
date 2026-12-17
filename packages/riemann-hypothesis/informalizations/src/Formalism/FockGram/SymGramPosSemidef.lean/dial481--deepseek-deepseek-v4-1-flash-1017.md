---
module: "src/Formalism/FockGram/SymGramPosSemidef.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes three results: the Hermitian symmetry of the Fock pairing, a general subindex formula for finite free lattices, and a Hermitian-duality criterion for an $S$-lattice inside a $K$-vector space. The third result is deduced from the second.

<!-- lean: Formalism.E.fockHerm -->
**Theorem 1 (Hermitian symmetry of the Fock pairing).** Let $R$ be a commutative ring with involution $x\mapsto\overline{x}$. Let $\mathcal V$ be any set of variables, and for two multivariate polynomials $f,g\in R[\mathcal V]$, let

$$
\mathrm{fock}_R(f,g)
=
\sum_{m\in \operatorname{supp}(f)} f_m\,\overline{g_m}\,\prod_{v\in \mathcal V} m(v)!
$$

denote their weighted Fock pairing, where $f_m,g_m$ are the coefficients of the monomial with exponent vector $m$ and $\operatorname{supp}(f)$ is the finite support of $f$. Then for all such $f,g$,

$$
\overline{\mathrm{fock}_R(f,g)}=\mathrm{fock}_R(g,f).
$$

Thus the Fock pairing is conjugate-symmetric over an arbitrary commutative ring with involution.

<!-- lean: Formalism.E.subIndexNorm -->
**Theorem 2 (Subindex formula for finite free lattices).** Let $S$ be a commutative ring that is a finite free $\mathbb Z$-module. Let $M$ be an additive commutative group equipped with an $S$-module structure. Let $I$ be a finite index set. Let $b=(b_i)_{i\in I}$ be an $S$-basis of $M$, let $N\subseteq M$ be an $S$-submodule, and let $c=(c_i)_{i\in I}$ be an $S$-basis of $N$. Then

$$
\operatorname{card}(M/N)
=
\left|
\operatorname{Norm}_{\mathbb Z}^{S}\bigl(\det\nolimits_b(c)\bigr)
\right|,
$$

where $\det_b(c)$ is the determinant of the matrix whose $i$-th column gives the coordinates of $c_i$ in the basis $b$, and $\operatorname{Norm}_{\mathbb Z}^{S}$ is the norm from $S$ to $\mathbb Z$ determined by the finite free $\mathbb Z$-module structure on $S$. In words, the cardinality of the quotient of $M$ by $N$ is the absolute value of the $\mathbb Z$-norm of the determinant of the inclusion of $N$ into $M$, computed with respect to the chosen bases.

<!-- lean: Formalism.E.hermDual -->
**Theorem 3 (Hermitian-duality criterion).** Let $S$ be a commutative ring, let $K$ be a field with involution, and let $\alpha:S\to K$ be an $S$-algebra structure on $K$. Assume that $\alpha$ is injective and that the image $\alpha(S)$ is closed under the involution of $K$, i.e.

$$
\overline{\alpha(s)}\in \alpha(S)
\qquad\text{for all }s\in S.
$$

Let $V$ be an additive commutative group with compatible $K$-module and $S$-module structures, let $I$ be a finite index set, and let

$$
B:V\times V\to K
$$

be a form that is conjugate-linear in the first variable and linear in the second. Let $b=(b_i)_{i\in I}$ be a $K$-basis of $V$, and put

$$
L=\operatorname{span}_S\{b_i:i\in I\}.
$$

Write

$$
L^*=\operatorname{hdual}_B(L)=\{x\in V : B(y,x)\in \alpha(S)\text{ for all }y\in L\}
$$

for the Hermitian dual of $L$ with respect to $B$. Then

$$
L\subseteq L^*
\quad\Longleftrightarrow\quad
B(b_i,b_j)\in \alpha(S)
\ \text{for all }i,j\in I.
$$

Assume additionally that $S$ is a finite free $\mathbb Z$-module. Let $G=(G_{ij})$ be a matrix over $S$ such that

$$
B(b_i,b_j)=\alpha(G_{ij})
\qquad\text{for all }i,j\in I,
$$

and assume that $\det G\neq 0$. Then

$$
[L^*:L]
=
\left|
\operatorname{Norm}_{\mathbb Z}^{S}(\det G)
\right|,
$$

where $[L^*:L]$ is the relative index of $L$ in its Hermitian dual, i.e. the cardinality of $L^*/L$. Moreover,

$$
L^*=L
\quad\Longleftrightarrow\quad
\det G \text{ is a unit in } S.
$$

Thus the lattice is self-dual precisely when its Gram determinant is unimodular.
