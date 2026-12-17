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

The module states (as propositions, without proofs in this file) two positivity-preservation assertions for symmetric-power Gram matrices. For a finite set $X$, a natural number $a$, and a square matrix $G$ with rows and columns indexed by $X$, form the $a$-th symmetric-power Gram matrix: its rows and columns are indexed by the $a$-element multisets on $X$; its underlying entries are those of the $a$-th symmetric power of $G$, and the column corresponding to a multiset is multiplied by the factorial weight of that multiset, namely the product of the factorials of its multiplicities. The two assertions say that this construction preserves positive semidefiniteness and, separately, positive definiteness, uniformly over all real-like fields. Here a real-like field is one carrying the real/complex conjugation and order structure used for Hermitian forms; the principal examples are $\mathbb R$ and $\mathbb C$.

For a matrix over a real-like field, positive semidefinite means Hermitian and $u^*Gu\ge0$ for every vector $u$, while positive definite means Hermitian and $u^*Gu>0$ for every nonzero vector $u$.

<!-- lean: Formalism.E.SymGramPosSemidef -->
**Definition 1 (Positive-semidefinite preservation).** This proposition asserts that for every real-like field $k$, every finite set $X$, every natural number $a$, and every square matrix $G$ over $k$ indexed by $X$, if $G$ is positive semidefinite, then the $a$-th symmetric-power Gram matrix of $G$ is positive semidefinite.

<!-- lean: Formalism.E.SymGramPosDef -->
**Definition 2 (Positive-definite preservation).** This proposition asserts that for every real-like field $k$, every finite set $X$, every natural number $a$, and every square matrix $G$ over $k$ indexed by $X$, if $G$ is positive definite, then the $a$-th symmetric-power Gram matrix of $G$ is positive definite.
