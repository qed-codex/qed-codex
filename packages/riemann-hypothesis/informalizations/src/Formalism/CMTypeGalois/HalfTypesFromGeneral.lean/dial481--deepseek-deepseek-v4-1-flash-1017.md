---
module: "src/Formalism/CMTypeGalois/HalfTypesFromGeneral.lean"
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

This module collects eight consequences of an underlying multiquadratic–Galois theorem. The first two statements concern general multiquadratic number fields: a Kummer-type description of which rational numbers become squares, and a description of Frobenius signs in terms of Jacobi symbols. The remaining six statements specialize to “host” number fields, giving their Galois structure, their Frobenius elements via quadratic characters, their complex conjugation and maximal real subfield, their inertia at the three primes $q_0,q_1,q_2$, their roots of unity, and the correspondence between sign vectors and CM types of embeddings. The central idea is specialization: the imported reductions turn the general multiquadratic theorem into these eight structural facts.

## Preliminaries and Notation

Let $I_k=\{0,\dots,k-1\}$ and $\mathbb Z^\times=\{\pm1\}$, with coordinatewise multiplication in $(\mathbb Z^\times)^k$. For a number field $E$ with ring of integers $\mathcal O_E$, a pair $(a,\alpha)$ with $a=(a_i)_{i\in I_k}\in\mathbb Z^k$ and $\alpha=(\alpha_i)_{i\in I_k}\in E^k$ is a *multiquadratic datum* if $\alpha_i^2=a_i$ for every $i\in I_k$ and $E=\mathbb Q(\alpha_0,\dots,\alpha_{k-1})$. The *sign map* $\operatorname{sgn}_\alpha:\operatorname{Gal}(E/\mathbb Q)\to(\mathbb Z^\times)^k$ is defined coordinatewise by $\operatorname{sgn}_\alpha(\sigma)_i=1$ if $\sigma(\alpha_i)=\alpha_i$ and $-1$ otherwise.

A prime ideal $P\subset\mathcal O_E$ lies over a rational prime $p$ if $P\cap\mathbb Z=p\mathbb Z$. An automorphism $\sigma\in\operatorname{Gal}(E/\mathbb Q)$ is an *arithmetic Frobenius at $P$* (over $\mathbb Z$) if $\sigma(x)-x^{|\mathbb Z/(P\cap\mathbb Z)|}\in P$ for all $x\in\mathcal O_E$.

A triple $q=(q_0,q_1,q_2)\in\mathbb N^3$ satisfies the *admissibility hypothesis* if each $q_i$ is prime, $q_i\equiv 3\pmod 4$, and $q_0,q_1,q_2$ are pairwise distinct. A triple $\alpha=(\alpha_0,\alpha_1,\alpha_2)\in E^3$ is a *host datum* for $q$ in $E$ if $((-q_0,-q_1,-q_2),\alpha)$ is a multiquadratic datum. For $q,n$ with $q\in\mathbb N$ and $n\in\mathbb Z$, we write $\chi(q,n)=\left(\frac{n}{q}\right)$ for the Jacobi symbol. In $(\mathbb Z^\times)^3$, write $\gamma=(-1,-1,-1)$ for the constant $-1$ vector, $\mathbf 1=(1,1,1)$, and $\epsilon_i$ for the vector with $-1$ in coordinate $i$ and $+1$ in the other two coordinates. A finite subset $\Phi\subseteq(\mathbb Z^\times)^3$ is a *CM type relative to $\gamma$* if $g\in\Phi\iff \gamma g\notin\Phi$ for all $g\in(\mathbb Z^\times)^3$. A finite set $S$ of embeddings $E\to\mathbb C$ is a *CM type of embeddings* if $\psi\in S\iff \overline{\psi}\notin S$ for every embedding $\psi:E\to\mathbb C$.

## Statements

<!-- lean: Formalism.Q3.mqKummer -->
**Theorem 1 (Kummer description of multiquadratic fields).** Let $k$ be a natural number, write $I_k=\{0,\dots,k-1\}$, let $E$ be a number field, and let $a_i\in\mathbb{Z}$ and $\alpha_i\in E$ for $i\in I_k$. Suppose $(a,\alpha)$ is a multiquadratic datum, and suppose that for every nonempty finite subset $S\subseteq I_k$ the product $\prod_{i\in S}a_i$ is not a square in $\mathbb{Q}$. Then
1. $[E:\mathbb{Q}]=2^k$;
2. the sign map $\operatorname{sgn}_\alpha$ is bijective;
3. for every $d\in\mathbb{Q}$, the element $d$ viewed in $E$ is a square in $E$ if and only if there is a finite subset $S\subseteq I_k$ such that $d\prod_{i\in S}a_i$ is a square in $\mathbb{Q}$.

<!-- lean: Formalism.Q3.mqFrob -->
**Theorem 2 (Frobenius signs in the multiquadratic case).** Let $k$, $E$, $a_i$, $\alpha_i$ be as in Theorem 1, with $(a,\alpha)$ a multiquadratic datum and with $a_i\neq0$ for every $i\in I_k$. Let $p$ be a prime, let $P$ be a prime ideal of the ring of integers of $E$ lying over $p$, and let $\sigma\in\operatorname{Gal}(E/\mathbb{Q})$ be an arithmetic Frobenius at $P$. Then for every $i\in I_k$:
- if $p$ does not divide $2a_i$, then the $i$-th sign of $\sigma$, regarded as an integer $\pm1$, equals the Jacobi symbol $\left(\frac{a_i}{p}\right)$;
- if $p=2$ and $a_i\equiv1\pmod4$, then the $i$-th sign of $\sigma$ is $+1$ if and only if $a_i\equiv1\pmod8$.

<!-- lean: Formalism.Q3.hostGalois -->
**Theorem 3 (Galois structure of host fields).** Let $q=(q_0,q_1,q_2)$ be a triple of natural numbers satisfying the admissibility hypothesis, let $E$ be a number field, and let $\alpha=(\alpha_0,\alpha_1,\alpha_2)$ be a host datum for $q$ in $E$. Then $E/\mathbb{Q}$ is Galois, $[E:\mathbb{Q}]=8$, the sign map $\operatorname{sgn}_\alpha$ is bijective, and for all $\sigma,\tau\in\operatorname{Gal}(E/\mathbb{Q})$ one has

$$
\operatorname{sgn}_\alpha(\sigma\tau)=\operatorname{sgn}_\alpha(\sigma)\operatorname{sgn}_\alpha(\tau).
$$

<!-- lean: Formalism.Q3.hostFrob -->
**Theorem 4 (Frobenius in host fields).** Let $q$, $E$, $\alpha$ be as in Theorem 3. Let $p$ be a prime such that $p\neq q_i$ for all $i=0,1,2$, and let $P$ be a prime ideal of the ring of integers of $E$ lying over $p$. Then there exists an arithmetic Frobenius at $P$ in $\operatorname{Gal}(E/\mathbb{Q})$, and for any $\sigma\in\operatorname{Gal}(E/\mathbb{Q})$, $\sigma$ is an arithmetic Frobenius at $P$ if and only if for every $i=0,1,2$ the $i$-th sign of $\sigma$ equals the quadratic character $\chi(q_i,p)$.

<!-- lean: Formalism.Q3.hostConj -->
**Theorem 5 (Complex conjugation and the maximal real subfield).** Let $q$, $E$, $\alpha$ be as in Theorem 3. Let $\gamma$ denote the sign vector corresponding to complex conjugation. Then:
1. For every ring homomorphism $\varphi:E\to\mathbb{C}$ and every $\sigma\in\operatorname{Gal}(E/\mathbb{Q})$, the identity $\varphi(\sigma x)=\overline{\varphi(x)}$ holds for all $x\in E$ if and only if $\operatorname{sgn}_\alpha(\sigma)=\gamma$.
2. $E$ is a CM field.
3. For any CM-field structure on $E$, its complex conjugation automorphism, viewed as an element of $\operatorname{Gal}(E/\mathbb{Q})$, has sign $\gamma$.
4. The maximal real subfield $K$ of $E$ has degree $4$ over $\mathbb{Q}$.
5. For $x\in E$, one has $x\in K$ if and only if $\sigma x=x$ for every $\sigma\in\operatorname{Gal}(E/\mathbb{Q})$ with $\operatorname{sgn}_\alpha(\sigma)=\gamma$.
6. The subfield of $E$ generated over $\mathbb{Q}$ by $\alpha_0\alpha_1$ and $\alpha_1\alpha_2$ is exactly $K$.

<!-- lean: Formalism.Q3.hostInertia -->
**Theorem 6 (Inertia at the three primes).** Let $q$, $E$, $\alpha$ be as in Theorem 3. Fix $i\in\{0,1,2\}$, let $P$ be a prime ideal of the ring of integers of $E$ lying over $q_i$, and let $\sigma\in\operatorname{Gal}(E/\mathbb{Q})$. Let $\epsilon_i\in(\mathbb Z^\times)^3$ be the sign vector with $-1$ in the $i$-th coordinate and $+1$ in the other two coordinates. Then $\sigma$ acts trivially modulo $P$, that is, $\sigma x-x\in P$ for every $x$ in the ring of integers of $E$, if and only if

$$
\operatorname{sgn}_\alpha(\sigma)=1
\quad\text{or}\quad
\operatorname{sgn}_\alpha(\sigma)=\epsilon_i.
$$

<!-- lean: Formalism.Q3.hostMu -->
**Theorem 7 (Roots of unity in host fields).** Let $q$, $E$, $\alpha$ be as in Theorem 3, and assume in addition that $q_i\neq3$ for all $i=0,1,2$. Then every root of unity in $E$ is equal to $1$ or $-1$; that is, if $\zeta\in E$ and $\zeta^n=1$ for some positive integer $n$, then $\zeta=\pm1$.

<!-- lean: Formalism.Q3.hostEmb -->
**Theorem 8 (Embeddings and CM types).** Let $q$, $E$, $\alpha$ be as in Theorem 3, and let $\varphi_0:E\to\mathbb{C}$ be a ring homomorphism. Then:
1. The map $\sigma\mapsto\varphi_0\circ\sigma$ is a bijection from $\operatorname{Gal}(E/\mathbb{Q})$ to the set of ring homomorphisms $E\to\mathbb{C}$.
2. For all $\sigma,\tau\in\operatorname{Gal}(E/\mathbb{Q})$ with $\operatorname{sgn}_\alpha(\tau)=\gamma$, where $\gamma$ is the complex conjugation sign vector from Theorem 5, one has

$$
\varphi_0\circ(\tau\sigma)=\overline{\varphi_0\circ\sigma}.
$$

3. For every finite set $\Phi$ of sign vectors, $\Phi$ is a CM type relative to $\gamma$ if and only if the finite set of embeddings

$$
\{\varphi_0\circ\sigma : \sigma\in\operatorname{Gal}(E/\mathbb{Q}),\ \operatorname{sgn}_\alpha(\sigma)\in\Phi\}
$$

is a CM type of embeddings.
