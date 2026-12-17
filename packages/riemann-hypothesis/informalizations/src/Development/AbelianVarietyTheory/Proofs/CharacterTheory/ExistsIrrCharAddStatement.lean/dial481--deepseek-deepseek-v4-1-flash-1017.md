---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsIrrCharAddStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module establishes a character-decomposition theorem. Let $K$ and $L$ be fields, let $L$ be equipped with a $K$-algebra structure, and let $G$ be a group. Write $\sigma:K\to L$ for the canonical structure map. For a finite-dimensional $K$-representation $\rho$ of $G$ on $K^n$, let $\theta_\rho(g)=\operatorname{tr}(\rho(g))$ be its character. A function $\chi:G\to L$ is a $K$-character over $L$ if there exist an integer $n\ge 0$ and a $K$-representation $\rho$ of $G$ on $K^n$ such that

$$
\chi(g)=\sigma(\theta_\rho(g))
$$

for every $g\in G$. It is an irreducible $K$-character over $L$ if, in addition, $\rho$ may be chosen irreducible.

<!-- lean: GlobalTheory.T.exists_isIrrChar_add_isChar_of_ne_zero -->
The main theorem is the following decomposition statement. If $a:G\to L$ is a $K$-character over $L$ and $a$ is not the zero function, then there exist functions $\varphi:G\to L$ and $c:G\to L$ such that $\varphi$ is an irreducible $K$-character over $L$, $c$ is a $K$-character over $L$, and

$$
a(g)=\varphi(g)+c(g)
$$

for every $g\in G$. In other words, every nonzero finite-dimensional character of $G$ over $K$, after extension of scalars to $L$, is the pointwise sum of an irreducible character and a character.

The proof applies the established nonzero-character decomposition result: every nonzero character admits an irreducible character as one summand, with the complementary summand still a character. The hypothesis that $a$ is nonzero is precisely what allows this decomposition to be invoked. The conclusion is an existence statement; the irreducible summand $\varphi$ and the residual character $c$ are produced by that decomposition.
