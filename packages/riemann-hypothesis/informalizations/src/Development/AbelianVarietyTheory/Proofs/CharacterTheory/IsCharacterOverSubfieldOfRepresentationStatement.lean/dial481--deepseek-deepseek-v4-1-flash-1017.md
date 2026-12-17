---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldOfRepresentationStatement.lean"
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

Let $K$ and $L$ be fields, with $L$ equipped with a $K$-algebra structure, and let $\iota:K\to L$ be the corresponding structure map. For a group $G$ and a finite-dimensional $K$-representation $\rho$ of $G$ on a vector space $V$, let $\chi_\rho(g)=\operatorname{tr}(\rho(g))$ be its character. The main result says that the $L$-valued function

$$
\phi(g)=\iota(\chi_\rho(g))
$$

is a character over the subfield $K$ after scalar extension to $L$: there is a natural number $n$ and a $K$-representation $\sigma$ of $G$ on $K^n$ such that $\phi(g)=\iota(\chi_\sigma(g))$ for every $g\in G$. Moreover, if $\rho$ is irreducible, then $\sigma$ may be chosen irreducible.

The central idea is that a finite-dimensional $K$-representation is unchanged, up to isomorphism, by identifying its underlying space with a coordinate space $K^n$. Transporting $\rho$ across such an identification preserves both its character and its irreducibility.

## Definitions

For a function $\phi:G\to L$, we say that $\phi$ is a $K$-character over $L$ if there exist a natural number $n$ and a $K$-representation $\sigma$ of $G$ on $K^n$ such that

$$
\phi(g)=\iota(\chi_\sigma(g))
$$

for all $g\in G$. We say that $\phi$ is an irreducible $K$-character over $L$ if the witnessing representation $\sigma$ can be chosen irreducible, meaning that its underlying space is nonzero and it has no nonzero proper invariant linear subspace.

<!-- lean: GlobalTheory.T.isCharacterOverSubfield_of_representation -->
## Theorem

Let $K$ and $L$ be fields with a $K$-algebra structure on $L$, let $G$ be a group, let $V$ be a finite-dimensional $K$-vector space, and let $\rho:G\to \operatorname{GL}_K(V)$ be a $K$-representation. Define $\phi:G\to L$ by $\phi(g)=\iota(\chi_\rho(g))$, where $\iota:K\to L$ is the $K$-algebra structure map.

1. The function $\phi$ is a $K$-character over $L$.
2. If $\rho$ is irreducible, then $\phi$ is an irreducible $K$-character over $L$.

## Proof

Because $V$ is finite-dimensional over $K$, choose a natural number $n$ with $n=\dim_K V$ and a $K$-linear isomorphism $T:V\to K^n$. Define a representation $\sigma$ of $G$ on $K^n$ by conjugating $\rho$ with $T$:

$$
\sigma(g)=T\circ \rho(g)\circ T^{-1}.
$$

Explicitly, $\sigma(g)$ applies $T^{-1}$ first, then $\rho(g)$, then $T$. Since $T$ is $K$-linear and invertible, each $\sigma(g)$ is a $K$-linear automorphism of $K^n$, and the multiplicativity of $\rho$ gives multiplicativity of $\sigma$.

For every $g\in G$, the trace is invariant under conjugation by the invertible linear map $T$, so

$$
\chi_\sigma(g)=\operatorname{tr}(\sigma(g))
=\operatorname{tr}(T\circ \rho(g)\circ T^{-1})
=\operatorname{tr}(\rho(g))
=\chi_\rho(g).
$$

Therefore

$$
\phi(g)=\iota(\chi_\rho(g))=\iota(\chi_\sigma(g)),
$$

which proves the first assertion.

Now assume that $\rho$ is irreducible. The map $U\mapsto T(U)$ is a bijection between the $K$-linear subspaces of $V$ and those of $K^n$ (in particular, $K^n$ is nonzero because $V$ is nonzero). Moreover, a subspace $U\subseteq V$ is invariant under every $\rho(g)$ if and only if $T(U)$ is invariant under every $\sigma(g)=T\circ \rho(g)\circ T^{-1}$. Hence $\rho$ is irreducible if and only if $\sigma$ is irreducible. Thus $\sigma$ is irreducible, and it witnesses that $\phi$ is an irreducible $K$-character over $L$.

The field and algebra hypotheses provide the structure map $\iota$ used to form the $L$-valued character. The finite-dimensionality of $V$ is used to choose the coordinate identification with $K^n$. The irreducibility hypothesis on $\rho$ is used only in the second assertion.
