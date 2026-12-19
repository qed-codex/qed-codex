---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterFinsumConjSubgroupFunctionExtendByZer.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $G$ be a group and let $H\le G$. The main result of this module is the following character-theoretic construction. Suppose $G$ is finite, $K$ and $L$ are fields, $L$ is a $K$-algebra with structure map $\iota:K\to L$, and $\psi:H\to L$ is a $K$-character of $H$. Then the function on $G$ defined by the finite orbit sum

$$
\chi(g)=\sum_{q\in G/H} E_H(\psi)\bigl(r(q)^{-1}g\,r(q)\bigr)
$$

is a $K$-character of $G$, where $q$ ranges over the left coset space $G/H$, $r(q)$ is a chosen representative of the coset $q$, and $E_H(\psi):G\to L$ is the extension of $\psi$ by zero off $H$. The central idea is to construct an induced representation of $G$ from a representation of $H$ using a coset cocycle, and then to compute its character by a block-permutation trace formula. The orbit sum is exactly the scalar extension of that induced character.

Throughout the preliminary sections, $G$ is an arbitrary group and $H\le G$ (finiteness of $G$ is assumed only in the final section). Write $G/H$ for the space of left cosets of $H$, with $G$ acting on $G/H$ by left multiplication. For each coset $q\in G/H$, choose a representative $r(q)\in G$ with $r(q)H=q$.

For a group $\Gamma$, a field $K$, and a finite-dimensional $K$-vector space $V$, a $K$-representation $\rho$ of $\Gamma$ on $V$ is a group homomorphism $\rho:\Gamma\to \operatorname{GL}_K(V)$, and its character is the function $g\mapsto \operatorname{tr}(\rho(g))$. A function $\chi:\Gamma\to L$ is a $K$-character if there exist a natural number $n$ and a $K$-representation $\rho$ of $\Gamma$ on $K^n$ such that

$$
\chi(g)=\iota(\operatorname{tr}\rho(g))
$$

for every $g\in\Gamma$. For a subgroup $H\le G$ and a function $\psi:H\to L$, the zero extension $E_H(\psi):G\to L$ is defined by

$$
E_H(\psi)(g)=
\begin{cases}
\psi(g), & g\in H,\\
0, & g\notin H.
\end{cases}
$$

## The coset cocycle

For $g\in G$ and $q\in G/H$, define

$$
a(g,q)=r(q)^{-1}g\,r(g^{-1}q).
$$

<!-- lean: GlobalTheory.BI.cosetCocycle_mem -->
**Lemma.** For every $g\in G$ and $q\in G/H$, the element $a(g,q)$ belongs to $H$.

Indeed, the elements $g^{-1}r(q)$ and $r(g^{-1}q)$ represent the same left coset, because

$$
g^{-1}r(q)H=g^{-1}q=r(g^{-1}q)H.
$$

For left cosets, $xH=yH$ is equivalent to $x^{-1}y\in H$. Hence

$$
(g^{-1}r(q))^{-1}r(g^{-1}q)=r(q)^{-1}g\,r(g^{-1}q)\in H.
$$

Thus $a(g,q)\in H$.

<!-- lean: GlobalTheory.BI.cosetCocycle -->
This lemma allows us to define the coset cocycle $c_H(g,q)\in H$ by

$$
c_H(g,q)=r(q)^{-1}g\,r(g^{-1}q).
$$

<!-- lean: GlobalTheory.BI.cosetCocycle_one -->
**Lemma.** For every $q\in G/H$,

$$
c_H(1,q)=1.
$$

Indeed, $1^{-1}q=q$, so

$$
c_H(1,q)=r(q)^{-1}\,1\,r(q)=1.
$$

<!-- lean: GlobalTheory.BI.cosetCocycle_mul -->
**Lemma.** For all $a,b\in G$ and $q\in G/H$,

$$
c_H(ab,q)=c_H(a,q)\,c_H(b,a^{-1}q).
$$

Using the definition and $(ab)^{-1}q=b^{-1}a^{-1}q$, the left-hand side is

$$
r(q)^{-1}ab\,r(b^{-1}a^{-1}q).
$$

The right-hand side is

$$
r(q)^{-1}a\,r(a^{-1}q)\cdot r(a^{-1}q)^{-1}b\,r(b^{-1}a^{-1}q),
$$

and the middle terms cancel.

<!-- lean: GlobalTheory.BI.inv_smul_eq_iff_conj_mem -->
**Lemma.** For every $g\in G$ and $q\in G/H$,

$$
g^{-1}q=q
\quad\Longleftrightarrow\quad
r(q)^{-1}g\,r(q)\in H.
$$

Indeed, $g^{-1}q=q$ is equivalent to

$$
g^{-1}r(q)H=r(q)H.
$$

By the left-coset equality criterion, this is equivalent to

$$
(g^{-1}r(q))^{-1}r(q)=r(q)^{-1}g\,r(q)\in H.
$$

In particular, when $g^{-1}q=q$, the cocycle value satisfies

$$
c_H(g,q)=r(q)^{-1}g\,r(q)
$$

as an element of $H$, because $r(g^{-1}q)=r(q)$.

## A trace formula for block permutations

The proof of the main theorem uses the following auxiliary trace computation.

*Lemma.* Let $X$ be a finite set, let $U$ be a finite-dimensional $K$-vector space, let $\pi:X\to X$ be a map, and for each $x\in X$ let $A_x:U\to U$ be a $K$-linear endomorphism. Define a $K$-linear endomorphism $F$ of the function space $U^X$ by

$$
(Ff)(x)=A_x\bigl(f(\pi(x))\bigr).
$$

Then

$$
\operatorname{tr}(F)
=
\sum_{\substack{x\in X\\ \pi(x)=x}}
\operatorname{tr}(A_x).
$$

Indeed, $U^X$ decomposes as the direct sum of the coordinate blocks $U_x$, where $U_x$ consists of functions supported at $x$. For each $x$, let $B_x$ be the operator sending $f$ to the function whose value at $y$ is $A_x(f(\pi(x)))$ if $y=x$, and $0$ otherwise. Then $F=\sum_x B_x$. Let $j_x:U\to U^X$ be the inclusion of the $x$-th coordinate, so that $(j_x u)(y)=u$ if $y=x$ and $0$ otherwise, and let $\varepsilon_y:U^X\to U$ be evaluation at $y$. Then

$$
B_x=j_x\circ A_x\circ\varepsilon_{\pi(x)},
$$

where $\varepsilon_{\pi(x)}$ is applied first, then $A_x$, then $j_x$. By cyclic invariance of trace,

$$
\operatorname{tr}(B_x)
=
\operatorname{tr}\bigl(A_x\circ\varepsilon_{\pi(x)}\circ j_x\bigr).
$$

The composite $\varepsilon_{\pi(x)}\circ j_x:U\to U$ is the identity when $\pi(x)=x$, and is zero otherwise. Therefore $\operatorname{tr}(B_x)=\operatorname{tr}(A_x)$ when $\pi(x)=x$, and $\operatorname{tr}(B_x)=0$ otherwise.

## The induced representation

<!-- lean: GlobalTheory.BI.cosetIndRep -->
Let $V$ be a $K$-vector space and let $\sigma$ be a $K$-representation of $H$ on $V$. Define, for each $g\in G$, a linear endomorphism $T_g$ of the function space $V^{G/H}$ by

$$
(T_g f)(q)=\sigma(c_H(g,q))\bigl(f(g^{-1}q)\bigr).
$$

Then $T$ is a representation of $G$ on $V^{G/H}$. For $g=1$, the identity $c_H(1,q)=1$ gives

$$
(T_1f)(q)=\sigma(1)\bigl(f(q)\bigr)=f(q).
$$

For $a,b\in G$, applying $T_b$ first and then $T_a$, we get

$$
(T_a(T_bf))(q)
=
\sigma(c_H(a,q))\sigma(c_H(b,a^{-1}q))
\bigl(f(b^{-1}a^{-1}q)\bigr).
$$

Using multiplicativity of $\sigma$ and the cocycle identity

$$
c_H(ab,q)=c_H(a,q)c_H(b,a^{-1}q),
$$

this becomes

$$
\sigma(c_H(ab,q))\bigl(f((ab)^{-1}q)\bigr)
=
(T_{ab}f)(q).
$$

Thus $T_{ab}=T_a\circ T_b$, with $T_b$ applied first.

## The induced character sum

<!-- lean: GlobalTheory.BI.isChar_finsum_conj_ext0_of_isChar -->
Now let $G$ be finite, let $K,L$ be fields with $L$ a $K$-algebra with structure map $\iota:K\to L$, and let $\psi:H\to L$ be a $K$-character. We prove that

$$
\chi(g)=\sum_{q\in G/H} E_H(\psi)\bigl(r(q)^{-1}g\,r(q)\bigr)
$$

is a $K$-character of $G$.

Since $\psi$ is a $K$-character, there exist a natural number $n$ and a $K$-representation $\sigma$ of $H$ on $K^n$ such that

$$
\psi(h)=\iota(\operatorname{tr}\sigma(h))
$$

for every $h\in H$. Form the induced representation $T$ of $G$ on $V=(K^n)^{G/H}$. Because $G$ is finite, the coset space $G/H$ is finite, so $V$ is finite-dimensional. Hence the scalar extension $g\mapsto \iota(\operatorname{tr}(T_g))$ is a $K$-character of $G$. Thus there exist a natural number $m$ and a $K$-representation $\rho$ of $G$ on $K^m$ such that

$$
\iota(\operatorname{tr}(T_g))=\iota(\operatorname{tr}\rho(g))
$$

for all $g\in G$.

It remains to identify $\iota(\operatorname{tr}(T_g))$ with the orbit sum. Fix $g\in G$. For $q\in G/H$, set

$$
\pi_g(q)=g^{-1}q,
\qquad
A_{g,q}=\sigma(c_H(g,q)).
$$

Then

$$
(T_gf)(q)=A_{g,q}\bigl(f(\pi_g(q))\bigr).
$$

Applying the block-permutation trace lemma with $X=G/H$, $U=K^n$, $\pi=\pi_g$, and $A_q=A_{g,q}$, we obtain

$$
\operatorname{tr}(T_g)
=
\sum_{\substack{q\in G/H\\ g^{-1}q=q}}
\operatorname{tr}\bigl(\sigma(c_H(g,q))\bigr).
$$

Now compare each term with the zero extension $E_H(\psi)$. If $g^{-1}q=q$, then $r(q)^{-1}g\,r(q)\in H$ by the fixed-coset lemma, and $c_H(g,q)=r(q)^{-1}g\,r(q)$. Hence

$$
E_H(\psi)\bigl(r(q)^{-1}g\,r(q)\bigr)
=
\psi(c_H(g,q))
=
\iota\bigl(\operatorname{tr}\sigma(c_H(g,q))\bigr).
$$

If $g^{-1}q\neq q$, then $r(q)^{-1}g\,r(q)\notin H$, so

$$
E_H(\psi)\bigl(r(q)^{-1}g\,r(q)\bigr)=0,
$$

and such $q$ do not occur in the trace sum. Therefore

$$
\chi(g)
=
\sum_{\substack{q\in G/H\\ g^{-1}q=q}}
\iota\bigl(\operatorname{tr}\sigma(c_H(g,q))\bigr)
=
\iota\Bigl(
\sum_{\substack{q\in G/H\\ g^{-1}q=q}}
\operatorname{tr}\sigma(c_H(g,q))
\Bigr)
=
\iota\bigl(\operatorname{tr}(T_g)\bigr),
$$

using additivity of the algebra map $\iota$ and the trace formula. Combining this identity with the choice of $\rho$ gives

$$
\chi(g)=\iota(\operatorname{tr}\rho(g))
$$

for all $g\in G$. Thus $\chi$ is a $K$-character of $G$.
