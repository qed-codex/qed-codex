---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/GroupAlgebraTraceIdempotentAndIrreducibleDegreeStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a group-algebra trace theorem for finite groups. It combines three facts: traces of idempotents against characters are nonnegative integers, irreducible characters have positive integral degree at the identity, and a normalized dual element in the group algebra extracts the trace pairing as the identity coefficient of a convolution.

Let $G$ be a finite group with identity $e$, and let $\mathbb{C}[G]$ be its complex group algebra. Write an element as

$$
a=\sum_{x\in G} a_x x,\qquad a_x\in\mathbb{C},
$$

with multiplication induced by the group law. For a function $\chi:G\to\mathbb{C}$, define the trace pairing

$$
\tau(a,\chi)=\sum_{x\in G} a_x\chi(x).
$$

A function $\chi$ is a character if there is a finite-dimensional complex representation $\rho$ of $G$ such that $\chi(x)=\operatorname{tr}\rho(x)$ for every $x\in G$. It is an irreducible character if such a representation can be chosen simple as an object of the category of finite-dimensional complex representations. For any function $\chi:G\to\mathbb{C}$, define the auxiliary group-algebra element

$$
z_\chi=\sum_{x\in G}\frac{\chi(e)}{|G|}\chi(x^{-1})\,x.
$$

<!-- lean: GlobalTheory.T.groupAlgebraTrace_idempotent_and_irreducible_degree -->
**Theorem.** Let $G$ be a finite group, let $a\in\mathbb{C}[G]$, and let $\chi:G\to\mathbb{C}$. Then:

1. If $a^2=a$ and $\chi$ is a character, then $\tau(a,\chi)$ is a nonnegative integer; that is, there exists $n\in\mathbb{N}$ such that $\tau(a,\chi)=n$.

2. If $\chi$ is irreducible, then its degree at the identity is a positive integer; that is, there exists $d\in\mathbb{N}$ with $d>0$ and $\chi(e)=d$.

3. For every $\chi$, the coefficient of the identity element $e$ in the product $a z_\chi$ is

$$
\operatorname{coeff}_e(a z_\chi)
=
\frac{\chi(e)}{|G|}\,\tau(a,\chi).
$$

For the first assertion, choose a finite-dimensional representation with character $\chi$, and let $T=\sum_{x\in G}a_x\rho(x)$ be the operator by which $a$ acts. Then $\operatorname{tr}T=\tau(a,\chi)$. The identity $a^2=a$ gives $T^2=T$, so $T$ is an idempotent finite-dimensional operator; after choosing a basis it is represented by a diagonal matrix with only $0$'s and $1$'s, hence its trace is its rank, a nonnegative integer.

For the second assertion, since $\chi$ is irreducible, choose a simple object $V$ in the category of finite-dimensional complex representations of $G$ whose character is $\chi$, and set $d=\dim_{\mathbb{C}} V\in\mathbb{N}$. Because $V$ is simple, it is not a zero object; if $d=0$ then $V$ would be the zero vector space, so its identity endomorphism would equal zero, a contradiction. Hence $d>0$. Moreover, evaluating the character at the identity gives $\chi(e)=\operatorname{tr}(\operatorname{id}_V)=\dim_{\mathbb{C}} V=d$.

For the third assertion, write $z_\chi=\sum_{y\in G}c_y y$, where

$$
c_y=\frac{\chi(e)}{|G|}\chi(y^{-1}).
$$

The coefficient of $e$ in $a z_\chi$ is

$$
\sum_{x\in G} a_x c_{x^{-1}}
=
\sum_{x\in G} a_x\frac{\chi(e)}{|G|}\chi(x)
=
\frac{\chi(e)}{|G|}\sum_{x\in G}a_x\chi(x),
$$

which is exactly $\frac{\chi(e)}{|G|}\tau(a,\chi)$.
