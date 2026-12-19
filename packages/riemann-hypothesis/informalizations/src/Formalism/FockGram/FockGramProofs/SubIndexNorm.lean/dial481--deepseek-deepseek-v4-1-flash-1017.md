---
module: "src/Formalism/FockGram/FockGramProofs/SubIndexNorm.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the submodule index formula: for a finite free module over a commutative ring that is itself finite free over the integers, a submodule free of the same rank has index equal to the absolute algebra norm of the determinant of its basis relative to a basis of the ambient module. The proof matches the two bases by an isomorphism, views this isomorphism followed by the inclusion as an endomorphism, and compares determinants before and after forgetting scalars to the integers.

<!-- lean: Formalism.E.indexEqNormDet -->
**Theorem 1 (Submodule index formula).** Let $R$ be a commutative ring and let $M$ be an additive abelian group with an $R$-module structure. Assume $R$ is free and finite as a $\mathbb Z$-module. Let $I$ be a finite set, let $B=(b_i)_{i\in I}$ be an $R$-basis of $M$, let $P\subseteq M$ be an $R$-submodule, and let $C=(c_i)_{i\in I}$ be an $R$-basis of $P$. Write

$$
c_j=\sum_{i\in I} a_{i j} b_i \qquad (j\in I),
$$

with $a_{i j}\in R$, and set $D=\det(a_{i j})\in R$. Then

$$
\#(M/P)=\left|\operatorname{N}_{R/\mathbb Z}(D)\right|,
$$

where $\operatorname{N}_{R/\mathbb Z}$ is the algebra norm of the finite free $\mathbb Z$-algebra $R$, i.e. the determinant of multiplication by $D$ on $R$ viewed as a $\mathbb Z$-module, and $|\cdot|$ is the usual absolute value on $\mathbb Z$.

Proof. Since $B$ and $C$ are bases indexed by the same set $I$, there is a unique $R$-linear isomorphism $E:M\to P$ sending $b_i$ to $c_i$ for each $i\in I$. Let $\iota:P\to M$ be the inclusion and define $T:M\to M$ by $T=\iota\circ E$, so $E$ is applied first and then $\iota$. For every $j\in I$,

$$
T(b_j)=c_j=\sum_{i\in I} a_{i j} b_i.
$$

Thus the matrix of $T$ relative to $B$ is $A=(a_{i j})$, and $\det_R(T)=D$.

Because $R$ is finite free over $\mathbb Z$ and $M$ is free over $R$ with finite basis $B$, $M$ is finite free over $\mathbb Z$. Forgetting the $R$-module structure makes $T$ a $\mathbb Z$-linear endomorphism of $M$. The determinant–norm formula for restriction of scalars, which applies because $R$ is finite free over $\mathbb Z$ and $M$ is finite free over $R$, gives

$$
\det_{\mathbb Z}(T)=\operatorname{N}_{R/\mathbb Z}(\det_R T)=\operatorname{N}_{R/\mathbb Z}(D).
$$

Now regard $P$ as the $\mathbb Z$-submodule $P_{\mathbb Z}$ of $M$. The same map $E$ is a $\mathbb Z$-linear isomorphism $E_{\mathbb Z}:M\to P_{\mathbb Z}$. Let $\iota_{\mathbb Z}:P_{\mathbb Z}\to M$ be the inclusion. The composite $\iota_{\mathbb Z}\circ E_{\mathbb Z}$ is precisely $T$ viewed as a $\mathbb Z$-linear endomorphism. The index formula for finite free $\mathbb Z$-modules states that if $M$ is finite free over $\mathbb Z$ and $E_{\mathbb Z}:M\to P_{\mathbb Z}$ is a $\mathbb Z$-linear isomorphism onto a submodule $P_{\mathbb Z}$, then

$$
\#(M/P_{\mathbb Z})=\left|\det_{\mathbb Z}(\iota_{\mathbb Z}\circ E_{\mathbb Z})\right|.
$$

Indeed, choosing a $\mathbb Z$-basis of $M$, its image under $E_{\mathbb Z}$ is a $\mathbb Z$-basis of $P_{\mathbb Z}$, and the index is the absolute determinant of the matrix expressing that basis of $P_{\mathbb Z}$ in the basis of $M$. Applying this formula and the determinant computation above yields

$$
\#(M/P_{\mathbb Z})=\left|\operatorname{N}_{R/\mathbb Z}(D)\right|.
$$

Finally, $P$ and $P_{\mathbb Z}$ have the same underlying additive subgroup of $M$, so $M/P$ and $M/P_{\mathbb Z}$ have the same underlying additive quotient group. Hence their cardinalities are equal, and therefore

$$
\#(M/P)=\left|\operatorname{N}_{R/\mathbb Z}(D)\right|.
$$

This completes the proof.
