---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldLinearOfPrimitiveRootStatement.lean"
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

The main result is a primitive-root criterion for a linear character to be a character over a subfield. Let $K$ and $L$ be fields with $L$ a $K$-algebra, let $G$ be a group, let $m$ be a positive integer, and let $\zeta\in K$ be a primitive $m$-th root of unity. If a multiplicative character $\lambda:G\to L^\times$ takes values in the group of units of $L$, and if every element of $G$ has order dividing $m$, then the underlying $L$-valued function $\chi(g)=\lambda(g)$ is a character over $K$. The central idea is that the exponent condition forces every $\chi(g)$ to be an $m$-th root of unity in $L$; since $K$ contains a primitive $m$-th root, all such roots already lie in the image of $K$. Hence $\chi$ is obtained from a one-dimensional representation over $K$.

A function $\phi:G\to L$ is called a character over $K$ if there exist a nonnegative integer $d$ and a representation $\sigma:G\to \operatorname{GL}_d(K)$ such that

$$
\phi(g)=\iota\bigl(\operatorname{tr}\sigma(g)\bigr)
$$

for every $g\in G$, where $\iota:K\to L$ is the algebra structure map and $\operatorname{tr}$ denotes the trace of the corresponding $K$-linear automorphism.

## Lemma

Let $m$ be a positive integer, let $\zeta\in K$ be a primitive $m$-th root of unity, and let $\iota:K\to L$ be the algebra map. If $y\in L$ satisfies $y^m=1$, then $y=\iota(\zeta^j)$ for some $j\in\{0,1,\dots,m-1\}$.

**Proof.** The algebra map $\iota$ is injective because it is a nonzero ring homomorphism from a field $K$ to the nonzero field $L$. Since $\zeta$ has exact order $m$, the elements $\zeta^0,\zeta^1,\dots,\zeta^{m-1}$ are distinct, so their images under $\iota$ are $m$ distinct elements of $L$. Each image satisfies

$$
\iota(\zeta^j)^m=\iota(\zeta^{jm})=\iota(1)=1,
$$

so these are $m$ distinct roots of the polynomial $T^m-1$ in $L$. Because $m\neq 0$, this polynomial is nonzero of degree $m$, and hence a field contains at most $m$ roots of it. Therefore the images $\iota(\zeta^j)$, $0\le j<m$, are exactly all $m$-th roots of unity in $L$. Since $y^m=1$, it follows that $y=\iota(\zeta^j)$ for some $j$. $\square$

<!-- lean: GlobalTheory.T.isCharacterOverSubfield_linear_of_primitiveRoot -->
## Theorem

Let $K$ and $L$ be fields with $L$ a $K$-algebra, let $G$ be a group, let $m$ be a positive integer, let $\zeta\in K$ be a primitive $m$-th root of unity, and let $\lambda:G\to L^\times$ be a group homomorphism. Suppose that $g^m=1$ for every $g\in G$. Then the function $\chi:G\to L$ defined by $\chi(g)=\lambda(g)$, the underlying element of the unit $\lambda(g)$, is a character over $K$.

**Proof.** For every $g\in G$, the hypothesis $g^m=1$ gives

$$
\chi(g)^m=\lambda(g)^m=\lambda(g^m)=\lambda(1)=1.
$$

By the lemma, for each $g$ there is a unique element $a_g\in K$ such that $\iota(a_g)=\chi(g)$. Uniqueness follows from injectivity of $\iota$. Since $\chi(g)$ is a unit of $L$, it is nonzero, so $a_g\neq 0$.

We claim that $g\mapsto a_g$ is a group homomorphism into $K^\times$. For $g,h\in G$,

$$
\iota(a_{gh})=\chi(gh)=\chi(g)\chi(h)
=\iota(a_g)\iota(a_h)=\iota(a_g a_h).
$$

Injectivity of $\iota$ yields $a_{gh}=a_g a_h$. Also $\iota(a_1)=\chi(1)=1=\iota(1)$, hence $a_1=1$. Thus $g\mapsto a_g$ is a homomorphism $G\to K^\times$.

Define a one-dimensional representation $\rho$ of $G$ on the $K$-vector space $K$ by

$$
\rho(g)(x)=a_g x.
$$

Because $g\mapsto a_g$ is multiplicative, this is a representation. Its trace at $g$ is the scalar $a_g$, since the matrix of multiplication by $a_g$ on a one-dimensional space is $(a_g)$. Therefore

$$
\chi(g)=\iota(a_g)=\iota(\operatorname{tr}\rho(g))
$$

for every $g\in G$. Hence $\chi$ is a character over $K$, as required. $\square$
