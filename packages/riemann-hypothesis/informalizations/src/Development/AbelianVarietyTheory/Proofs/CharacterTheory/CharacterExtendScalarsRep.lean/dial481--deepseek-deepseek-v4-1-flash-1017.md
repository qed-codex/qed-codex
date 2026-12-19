---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/CharacterExtendScalarsRep.lean"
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

Let $K$ and $L$ be fields, and let $\alpha\colon K\to L$ be the structure homomorphism of a $K$-algebra structure on $L$. The main result is a base-change theorem for characters of group representations: if a function on a group $G$ is obtained from the character of a finite-dimensional $K$-linear representation by applying $\alpha$ to its values, then that same function is the character of an $L$-linear representation. The key computation is that the character of the extended representation at an element $g\in G$ is exactly $\alpha$ applied to the original character at $g$. The central idea is that the trace is a finite sum of diagonal matrix entries, so it commutes with the ring homomorphism $\alpha$.

## Characters over a base field

Let $K$ and $L$ be fields, let $\alpha\colon K\to L$ be the structure homomorphism of a $K$-algebra structure on $L$, and let $G$ be a group. A representation $\rho$ of $G$ on $K^n$ has character

$$
\chi_\rho(g)=\operatorname{tr}(\rho(g)).
$$

A function $\varphi\colon G\to L$ is called a $K$-character realized over $L$ if there exist a natural number $n$ and a $K$-linear representation $\rho$ of $G$ on $K^n$ such that

$$
\varphi(g)=\alpha(\chi_\rho(g))
$$

for every $g\in G$. When $K=L$ and $\alpha$ is the identity map, this is the usual notion of an $L$-character.

## Extension of scalars for a representation

<!-- lean: GlobalTheory.BI.extendScalarsRep -->
Let $K$ and $L$ be fields with the structure homomorphism $\alpha\colon K\to L$, let $G$ be a group, let $n$ be a natural number, and let $\rho$ be a $K$-linear representation of $G$ on $K^n$.

For each $g\in G$, let $A_g$ be the matrix of $\rho(g)$ in the standard basis of $K^n$. Let $\alpha(A_g)$ be the matrix over $L$ whose $(i,j)$-entry is $\alpha\bigl((A_g)_{ij}\bigr)$. Define a representation $\mathcal B(\rho)$ of $G$ on $L^n$ by declaring that $\mathcal B(\rho)(g)$ is the $L$-linear endomorphism of $L^n$ whose matrix in the standard basis is $\alpha(A_g)$.

This assignment is multiplicative and unital. Indeed, when $\rho(gh)=\rho(g)\circ\rho(h)$, the corresponding matrices satisfy $A_{gh}=A_gA_h$. Since $\alpha$ is a ring homomorphism (so it preserves finite sums, zero, and multiplication), applying $\alpha$ entrywise preserves matrix multiplication: $\alpha(A_{gh})=\alpha(A_g)\alpha(A_h)$, which is exactly the matrix relation for $\mathcal B(\rho)(gh)=\mathcal B(\rho)(g)\circ\mathcal B(\rho)(h)$. Similarly, the identity endomorphism has the identity matrix, and $\alpha$ sends the identity matrix to the identity matrix. The field structure provides the two coordinate vector spaces, the algebra structure provides the ring homomorphism $\alpha$, and the finite dimension $n$ makes the matrix description finite.

## Character of the extended representation

<!-- lean: GlobalTheory.BI.character_extendScalarsRep -->
Let $K$ and $L$ be fields with structure homomorphism $\alpha\colon K\to L$, let $G$ be a group, let $n$ be a natural number, and let $\rho$ be a $K$-linear representation of $G$ on $K^n$. For every $g\in G$,

$$
\chi_{\mathcal B(\rho)}(g)=\alpha(\chi_\rho(g)).
$$

Indeed, let $A_g$ be the matrix of $\rho(g)$ in the standard basis of $K^n$. The character $\chi_\rho(g)$ is the trace of $A_g$. By construction, the matrix of $\mathcal B(\rho)(g)$ in the standard basis of $L^n$ is $\alpha(A_g)$, so $\chi_{\mathcal B(\rho)}(g)$ is the trace of $\alpha(A_g)$. Since the trace is the sum of the diagonal entries and $n$ is finite,

$$
\operatorname{tr}(\alpha(A_g))
=
\sum_{i=1}^{n}\alpha\bigl((A_g)_{ii}\bigr)
=
\alpha\left(\sum_{i=1}^{n}(A_g)_{ii}\right)
=
\alpha(\operatorname{tr}(A_g)).
$$

Here the middle equality uses that $\alpha$ is a ring homomorphism and hence preserves finite sums and zero. Therefore $\chi_{\mathcal B(\rho)}(g)=\alpha(\chi_\rho(g))$.

## Base change of characters

<!-- lean: GlobalTheory.BI.isChar_baseChange -->
Let $K$ and $L$ be fields with structure homomorphism $\alpha\colon K\to L$, and let $G$ be a group. If a function $\varphi\colon G\to L$ is a $K$-character realized over $L$, then $\varphi$ is an $L$-character realized over $L$.

By hypothesis, there exist a natural number $n$ and a $K$-linear representation $\rho$ of $G$ on $K^n$ such that $\varphi(g)=\alpha(\chi_\rho(g))$ for every $g\in G$. Let $\sigma=\mathcal B(\rho)$ be the extended $L$-linear representation on $L^n$. The character formula gives

$$
\chi_\sigma(g)=\alpha(\chi_\rho(g))=\varphi(g)
$$

for every $g\in G$. Since the structure homomorphism $L\to L$ for the canonical $L$-algebra structure on $L$ is the identity map, this says exactly that $\varphi$ is the character of the $L$-linear representation $\sigma$. Thus $\varphi$ is an $L$-character realized over $L$, using the same dimension $n$.
