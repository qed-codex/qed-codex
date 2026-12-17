---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/CardLeCardMulCardSupport.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, $C$ is a finite abelian group, written multiplicatively, and a character is a homomorphism $\theta:C\to \mathbb C^\times$. Its value at $z\in C$ is denoted $\theta(z)$ and regarded as a nonzero complex number.

The module proves three elementary character-theoretic facts: every character value has complex modulus one; the characters satisfy the usual orthogonality relation; and any nonzero linear combination of characters has support whose size times the number of characters appearing is at least the order of the group. The support bound is obtained by combining orthogonality with a maximum-modulus argument.

**Lemma 1 (unit modulus).** For every character $\theta$ and every $z\in C$, $\lVert \theta(z)\rVert=1$.

Proof. Since $C$ is finite, every element is killed by $\lvert C\rvert$; in particular $z^{\lvert C\rvert}=e$. Hence
$$
\theta(z)^{\lvert C\rvert}=\theta(z^{\lvert C\rvert})=\theta(e)=1.
$$
Thus $\theta(z)$ is a root of unity. A complex number whose positive power is $1$ has modulus $1$, so $\lVert\theta(z)\rVert=1$. The finiteness of $C$ is used here to have a positive exponent $\lvert C\rvert$.

**Lemma 2 (orthogonality).** For characters $\theta,\eta:C\to\mathbb C^\times$,
$$
\sum_{z\in C}\theta(z)\eta(z^{-1})=
\begin{cases}
\lvert C\rvert, & \theta=\eta,\\
0, & \theta\neq\eta.
\end{cases}
$$
Proof. If $\theta=\eta$, then every summand is $\theta(z)\theta(z^{-1})=\theta(zz^{-1})=\theta(e)=1$, so the sum is $\lvert C\rvert$. If $\theta\neq\eta$, set $\chi(z)=\theta(z)\eta(z)^{-1}$. Since $\eta(z^{-1})=\eta(z)^{-1}$, the sum equals $\sum_{z\in C}\chi(z)$. The character $\chi$ is not identically $1$, because $\chi\equiv1$ would give $\theta=\eta$. Choose $w\in C$ with $\chi(w)\neq1$. Reindexing the finite sum by $z\mapsto wz$ gives
$$
\sum_{z\in C}\chi(z)=\sum_{z\in C}\chi(wz)=\chi(w)\sum_{z\in C}\chi(z).
$$
Hence $(1-\chi(w))\sum_{z\in C}\chi(z)=0$, and since $\chi(w)\neq1$, the sum is $0$. The finiteness of $C$ is used to reindex and to sum over all elements. The target $\mathbb C^\times$ is abelian, so pointwise products and inverses of characters are again characters.

**Theorem (support bound).** Let $S$ be a finite set of characters of $C$, and let $c$ be a complex-valued function on characters; write $c_\theta=c(\theta)$. Define
$$
f(z)=\sum_{\theta\in S} c_\theta\,\theta(z),\qquad z\in C,
$$
and let $T=\{z\in C: f(z)\neq0\}$ be the support of $f$. If $f$ is not identically zero, then
$$
\lvert C\rvert\le \lvert S\rvert\,\lvert T\rvert.
$$
Proof. Since $f$ is not identically zero, choose $z_1\in C$ with $f(z_1)\neq0$. Because $C$ is finite, the function $z\mapsto\lVert f(z)\rVert$ attains a maximum; choose $z_0\in C$ with $M=\lVert f(z_0)\rVert$ maximal. Then $M\ge\lVert f(z_1)\rVert>0$, so the nonzero existence hypothesis is exactly what makes $M$ positive.

Fix $\eta\in S$. Using the definition of $f$ and Lemma 2,
$$
\sum_{z\in T} f(z)\eta(z^{-1})
=\sum_{z\in C}\sum_{\theta\in S} c_\theta\,\theta(z)\eta(z^{-1})
=\sum_{\theta\in S} c_\theta\sum_{z\in C}\theta(z)\eta(z^{-1})
=\lvert C\rvert\,c_\eta .
$$
The first equality is valid because $f$ vanishes outside $T$. Taking absolute values and using Lemma 1 to get $\lVert\eta(z^{-1})\rVert=1$,
$$
\lvert C\rvert\,\lVert c_\eta\rVert
=\left\lVert\sum_{z\in T} f(z)\eta(z^{-1})\right\rVert
\le\sum_{z\in T}\lVert f(z)\rVert\,\lVert\eta(z^{-1})\rVert
\le \lvert T\rvert M .
$$
Also, by Lemma 1 applied to each $\theta(z_0)$,
$$
M=\lVert f(z_0)\rVert
\le \sum_{\theta\in S}\lVert c_\theta\rVert\,\lVert\theta(z_0)\rVert
=\sum_{\theta\in S}\lVert c_\theta\rVert .
$$
Combining these estimates,
$$
\lvert C\rvert M
\le \lvert C\rvert\sum_{\theta\in S}\lVert c_\theta\rVert
=\sum_{\theta\in S}\lvert C\rvert\,\lVert c_\theta\rVert
\le \sum_{\theta\in S}\lvert T\rvert M
=\lvert S\rvert\,\lvert T\rvert M .
$$
Since $M>0$, dividing by $M$ yields $\lvert C\rvert\le\lvert S\rvert\lvert T\rvert$. The finiteness of $C$ was used to choose the maximum, and the finiteness of $S$ to sum over the coefficients. This proves the support bound.
