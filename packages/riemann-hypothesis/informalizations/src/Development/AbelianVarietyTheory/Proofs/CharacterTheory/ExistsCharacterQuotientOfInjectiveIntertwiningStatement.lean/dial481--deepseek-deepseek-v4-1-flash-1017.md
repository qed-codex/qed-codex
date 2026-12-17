---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsCharacterQuotientOfInjectiveIntertwiningStatement.lean"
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

The module proves a character-theoretic consequence of an injective equivariant linear map between finite-dimensional representations over a field. The central idea is to regard the source representation as a subrepresentation of the target and pass to the quotient representation. The resulting quotient character explains the difference between the two original characters after scalar extension to a larger field. No external sources are cited in the module.

## Definitions

Let $K$ be a field. For a finite-dimensional $K$-vector space $V$ and a representation $\rho:G\to \mathrm{GL}_K(V)$ of a group $G$, its character is the function

$$
\chi_\rho:G\to K,\qquad \chi_\rho(g)=\operatorname{tr}_K(\rho(g)).
$$

Let $L$ be a field equipped with a $K$-algebra structure, with algebra map $\iota:K\to L$. A function $\phi:G\to L$ is called an extended character if there exist an integer $n\ge 0$ and a $K$-linear representation $\tau:G\to \mathrm{GL}_K(K^n)$ such that

$$
\phi(g)=\iota\bigl(\operatorname{tr}_K(\tau(g))\bigr)
$$

for every $g\in G$. Thus an extended character is the scalar extension to $L$ of the character of some finite-dimensional $K$-representation.

## Theorem

<!-- lean: GlobalTheory.T.exists_character_quotient_of_injective_intertwining -->
Let $K$ and $L$ be fields, let $\iota:K\to L$ be the algebra map making $L$ a $K$-algebra, and let $G$ be a group. Let $V$ and $W$ be finite-dimensional $K$-vector spaces, and let

$$
\rho:G\to \mathrm{GL}_K(V),\qquad \sigma:G\to \mathrm{GL}_K(W)
$$

be $K$-linear representations. Let $f:W\to V$ be a $K$-linear intertwining map, meaning

$$
f(\sigma(g)w)=\rho(g)f(w)
$$

for all $g\in G$ and $w\in W$. If $f$ is injective, then there exists a function $c:G\to L$ such that $c$ is an extended character and, for every $g\in G$,

$$
\iota(\chi_\rho(g))=\iota(\chi_\sigma(g))+c(g).
$$

## Proof

Let $U=f(W)\subseteq V$. Since $f$ is injective, it gives a linear isomorphism $W\cong U$. The intertwining property shows that $U$ is invariant under $\rho$: for $w\in W$ and $g\in G$,

$$
\rho(g)f(w)=f(\sigma(g)w)\in U.
$$

Under the identification $W\cong U$, the restriction of $\rho$ to $U$ corresponds to $\sigma$. Hence

$$
\operatorname{tr}_K(\rho(g)|_U)=\chi_\sigma(g)
$$

for every $g\in G$. This is where injectivity of $f$ and the intertwining property are used.

Form the quotient vector space $Q=V/U$. Because $U$ is $\rho$-invariant, the formula

$$
\bar\rho(g)(v+U)=\rho(g)v+U
$$

is well defined and gives a representation $\bar\rho:G\to \mathrm{GL}_K(Q)$. Since $V$ is finite-dimensional, $Q$ is finite-dimensional. For each $g\in G$, choose a basis of $U$ and extend it to a basis of $V$. In this basis the matrix of $\rho(g)$ is block upper triangular, with diagonal blocks representing $\rho(g)|_U$ and $\bar\rho(g)$. Therefore

$$
\chi_\rho(g)
=\operatorname{tr}_K(\rho(g)|_U)+\operatorname{tr}_K(\bar\rho(g))
=\chi_\sigma(g)+\operatorname{tr}_K(\bar\rho(g)).
$$

This uses finite-dimensionality of $W$ and $V$ to make the traces and the quotient finite-dimensional.

Define

$$
c(g)=\iota\bigl(\operatorname{tr}_K(\bar\rho(g))\bigr)
$$

for $g\in G$. Since $Q$ is finite-dimensional, choose $n=\dim_K Q$ and a $K$-linear isomorphism $Q\cong K^n$. Transporting $\bar\rho$ across this isomorphism gives a representation $\tau:G\to \mathrm{GL}_K(K^n)$ with

$$
c(g)=\iota\bigl(\operatorname{tr}_K(\tau(g))\bigr)
$$

for all $g\in G$. Thus $c$ is an extended character. Applying the algebra map $\iota$ to the trace identity above yields

$$
\iota(\chi_\rho(g))=\iota(\chi_\sigma(g))+c(g)
$$

for every $g\in G$, as required.
