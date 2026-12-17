---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/LinearMapShortExactCommuteStatement.lean"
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

The main result is the additivity of the trace along a short exact sequence of finite-dimensional vector spaces over an arbitrary field. If

$$
0 \to U \xrightarrow{i} V \xrightarrow{p} W \to 0
$$

is exact, and endomorphisms $a$ of $U$, $b$ of $V$, and $c$ of $W$ satisfy the natural compatibility relations

$$
b(i(u))=i(a(u)) \quad (u\in U),
\qquad
p(b(v))=c(p(v)) \quad (v\in V),
$$

then

$$
\operatorname{tr}_V(b)=\operatorname{tr}_U(a)+\operatorname{tr}_W(c).
$$

The central idea is that the exact sequence identifies $U$ with the invariant subspace $i(U)$ of $V$ and identifies $W$ with the quotient $V/i(U)$. The endomorphism $b$ preserves $i(U)$ and induces $c$ on this quotient, so its matrix is block upper triangular; its trace is the sum of the traces on the two diagonal blocks.

For a finite-dimensional vector space $X$ over a field $K$ and an endomorphism $S$ of $X$, the trace $\operatorname{tr}_X(S)$ is the sum of the diagonal entries of the matrix of $S$ relative to any basis; this sum is independent of the basis.

## Lemma

Let $K$ be a field, let $M$ be a finite-dimensional $K$-vector space, let $L$ be a linear subspace of $M$, and let $F:M\to M$ be a linear endomorphism satisfying $F(L)\subseteq L$. Let $F_L:L\to L$ be the restriction of $F$ to $L$, and let $\bar F:M/L\to M/L$ be the induced endomorphism on the quotient. Then

$$
\operatorname{tr}_M(F)=\operatorname{tr}_L(F_L)+\operatorname{tr}_{M/L}(\bar F).
$$

**Proof.** Choose a basis of $L$ and extend it to a basis of $M$. Since $F(L)\subseteq L$, the matrix of $F$ in this basis has block upper triangular form

$$
\begin{pmatrix}
A & D\\
0 & C
\end{pmatrix},
$$

where $A$ represents the restriction $F_L$ and $C$ represents the induced map $\bar F$ on $M/L$. The trace is the sum of the diagonal entries, hence equals $\operatorname{tr}(A)+\operatorname{tr}(C)$. This proves the lemma.

## Theorem

<!-- lean: GlobalTheory.T.linear_map_short_exact_commute -->
Let $K$ be a field, and let $U,V,W$ be finite-dimensional $K$-vector spaces. Let

$$
i:U\to V,\qquad p:V\to W
$$

be linear maps, and let

$$
a:U\to U,\qquad b:V\to V,\qquad c:W\to W
$$

be linear endomorphisms. Suppose that:

1. $i$ is injective;
2. $p$ is surjective;
3. $\operatorname{im} i=\ker p$;
4. $b(i(u))=i(a(u))$ for every $u\in U$;
5. $p(b(v))=c(p(v))$ for every $v\in V$.

Then

$$
\operatorname{tr}_V(b)=\operatorname{tr}_U(a)+\operatorname{tr}_W(c).
$$

**Proof.** Put $I=\operatorname{im} i$. Since $i$ is injective, it gives an isomorphism $U\cong I$. Since $\operatorname{im} i=\ker p$ and $p$ is surjective, the map

$$
\bar p:V/I\to W,\qquad \bar p(v+I)=p(v),
$$

is well defined: if $v+I$ is represented by another vector, the difference lies in $I=\ker p$, so the value of $p$ is unchanged. It is injective because $\ker p=I$, and it is surjective because $p$ is surjective. Hence $\bar p$ is an isomorphism.

For $u\in U$, the first compatibility relation gives

$$
b(i(u))=i(a(u))\in I,
$$

so $b(I)\subseteq I$. Therefore $b$ restricts to an endomorphism $b_I:I\to I$ and induces an endomorphism $\bar b:V/I\to V/I$. Under the isomorphism $i:U\to I$, the restriction $b_I$ corresponds to $a$, because $b_I(i(u))=i(a(u))$. Thus $b_I=i\circ a\circ i^{-1}$, and hence

$$
\operatorname{tr}_I(b_I)=\operatorname{tr}_U(a).
$$

Next, for every $v\in V$,

$$
\bar p\bigl(\bar b(v+I)\bigr)
=\bar p(b(v)+I)
=p(b(v))
=c(p(v))
=c\bigl(\bar p(v+I)\bigr).
$$

Thus $\bar p\circ \bar b=c\circ \bar p$. Since $\bar p$ is an isomorphism, this gives

$$
\bar b=\bar p^{-1}\circ c\circ \bar p.
$$

Hence $\bar b$ is conjugate to $c$, so their traces agree:

$$
\operatorname{tr}_{V/I}(\bar b)=\operatorname{tr}_W(c).
$$

Applying the lemma to the subspace $I\subseteq V$ and the endomorphism $b$, which preserves $I$, yields

$$
\operatorname{tr}_V(b)
=\operatorname{tr}_I(b_I)+\operatorname{tr}_{V/I}(\bar b).
$$

Substituting the two trace identities above gives

$$
\operatorname{tr}_V(b)=\operatorname{tr}_U(a)+\operatorname{tr}_W(c).
$$

This completes the proof.
