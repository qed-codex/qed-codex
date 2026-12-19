---
module: "src/Formalism/FockGram/StatementSymPos.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module states (as propositions, without proofs in this file) two positivity-preservation assertions for symmetric-power Gram matrices. For a finite set $X$, a natural number $a$, and a square matrix $G$ over a commutative ring $k$ with rows and columns indexed by $X$, let $\operatorname{Sym}^a(X)$ be the set of $a$-element multisets on $X$. The $a$-th symmetric power $\operatorname{symPow}_a(G)$ is the matrix indexed by $\operatorname{Sym}^a(X)\times \operatorname{Sym}^a(X)$ whose $(s,t)$-entry is the coefficient of the monomial $\prod_{j\in X} x_j^{t(j)}$ in the polynomial $\prod_{i\in s}\sum_{j\in X} G_{ij}\,x_j$ (where $i$ runs over the multiset $s$ with multiplicity, and $t(j)$ denotes the multiplicity of $j$ in $t$). The $a$-th symmetric-power Gram matrix $\operatorname{symGram}_a(G)$ is obtained by multiplying the $t$-th column of $\operatorname{symPow}_a(G)$ by the factorial weight $\operatorname{symFact}(t)=\prod_{j\in X} t(j)!$, that is,

$$
\operatorname{symGram}_a(G)_{s,t} = \operatorname{symPow}_a(G)_{s,t}\cdot \prod_{j\in X} t(j)!.
$$

The two assertions say that this construction preserves positive semidefiniteness and, separately, positive definiteness, uniformly over all real-like fields. Here a real-like field is a complete normed field equipped with the real/complex conjugation, real and imaginary parts, and compatible order structure used for Hermitian forms—specifically, up to isometric $*$-isomorphism, either $\mathbb R$ or $\mathbb C$.

For a matrix over a real-like field, positive semidefinite means Hermitian and $u^*Gu\ge0$ for every vector $u$, while positive definite means Hermitian and $u^*Gu>0$ for every nonzero vector $u$.

<!-- lean: Formalism.E.SymGramPosSemidef -->
**Definition 1 (Positive-semidefinite preservation).** This proposition asserts that for every real-like field $k$, every finite set $X$, every natural number $a$, and every square matrix $G$ over $k$ indexed by $X$, if $G$ is positive semidefinite, then the $a$-th symmetric-power Gram matrix of $G$ is positive semidefinite.

<!-- lean: Formalism.E.SymGramPosDef -->
**Definition 2 (Positive-definite preservation).** This proposition asserts that for every real-like field $k$, every finite set $X$, every natural number $a$, and every square matrix $G$ over $k$ indexed by $X$, if $G$ is positive definite, then the $a$-th symmetric-power Gram matrix of $G$ is positive definite.
