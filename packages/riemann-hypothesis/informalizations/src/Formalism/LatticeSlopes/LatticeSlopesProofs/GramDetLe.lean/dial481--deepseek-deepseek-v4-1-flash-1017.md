---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/GramDetLe.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a Gram determinant comparison for finite families of vectors in real inner product spaces. The central idea is to view a finite family of vectors as a linear map from a Euclidean coordinate space into the ambient space. The determinant of the Gram matrix of the family is the square of the determinant norm of that linear map, and the determinant norm is controlled by a uniform norm bound. The main results are a general determinant-norm estimate, the identity expressing a Gram determinant as a squared determinant norm, and the resulting inequality comparing two Gram determinants under a pointwise norm comparison of all linear combinations.

Throughout, all vector spaces are real, and all inner products are real inner products. For a real-linear map $A:V\to W$ whose domain $V$ is finite-dimensional and carries a real inner product, its determinant norm $\operatorname{dnorm}(A)$ is the norm of the top exterior power $\wedge^{\dim V}A$. Equivalently, if $\operatorname{rank}A<\dim V$, then $\operatorname{dnorm}(A)=0$; if $\operatorname{rank}A=\dim V$, then $\operatorname{dnorm}(A)$ is the absolute determinant of $A$ after identifying its range isometrically with $V$. In the full-rank case it is also the product of the singular values of $A$. For a finite family $x_i$ in a real inner product space, its Gram matrix has $(i,j)$-entry $\langle x_i,x_j\rangle$, and its determinant is written $\det\operatorname{Gram}(x)$.

<!-- lean: Formalism.F.normDet_le_pow_finrank -->
**Theorem 1 (Determinant norm bound).** Let $V$ be a finite-dimensional real inner product space, let $W$ be a real inner product space, and let $A:V\to W$ be real-linear. Let $\kappa\ge0$, and suppose that
$$ \lVert A(v)\rVert\le \kappa\lVert v\rVert $$
for every $v\in V$. Then
$$ \operatorname{dnorm}(A)\le \kappa^{\dim V}. $$

Proof. If $\operatorname{rank}A<\dim V$, then by definition $\operatorname{dnorm}(A)=0$, while $\kappa^{\dim V}\ge0$ because $\kappa\ge0$. This proves the claim in the rank-deficient case.

Assume now that $A$ has full rank. Identify the range of $A$ isometrically with $V$, and let $U:V\to V$ be the resulting endomorphism obtained from $A$ by restricting its codomain to its range and then applying this isometry. Then $\lVert U(v)\rVert=\lVert A(v)\rVert$ for all $v$, so $U$ satisfies the same norm bound as $A$. In particular, $U$ maps the open unit ball $B$ of $V$ into the closed ball of radius $\kappa$. By the standard Haar-volume scaling formula for a linear endomorphism of a finite-dimensional real vector space, the volume of $U(B)$ is $\lvert\det U\rvert$ times the volume of $B$. Also, because $\kappa\ge0$, the closed ball of radius $\kappa$ has volume $\kappa^{\dim V}$ times the volume of $B$. Thus
$$ \lvert\det U\rvert\,\operatorname{vol}(B)\le \kappa^{\dim V}\operatorname{vol}(B). $$
The unit ball has positive finite volume, so cancellation gives $\lvert\det U\rvert\le\kappa^{\dim V}$. Since the isometry used to form $U$ preserves the determinant norm, $\operatorname{dnorm}(A)=\lvert\det U\rvert$, and the desired inequality follows. The finite-dimensionality of $V$ is used to define the determinant and the volume scaling; the inner product is used to choose the isometry identifying the range with $V$; the hypothesis $\kappa\ge0$ is used in the closed-ball volume formula and in the rank-deficient case; and the norm bound is used to place $U(B)$ inside the closed ball of radius $\kappa$.

<!-- lean: Formalism.F.linearCombinationMap -->
**Definition 1 (Linear combination map).** Let $X$ be a real inner product space, let $I$ be a finite index set, and let $x:I\to X$ be a family of vectors. Let $\mathbb R^I$ denote the Euclidean coordinate space of real functions on $I$, with the standard inner product. The linear combination map
$$ \operatorname{comb}_x:\mathbb R^I\to X $$
is the real-linear map defined by
$$ \operatorname{comb}_x(c)=\sum_{i\in I} c_i x_i. $$
It is real-linear because addition and scalar multiplication in $X$ distribute over finite sums.

<!-- lean: Formalism.F.linearCombinationMap_apply -->
**Lemma 1 (Coordinate formula).** For every coefficient vector $c\in\mathbb R^I$, one has
$$ \operatorname{comb}_x(c)=\sum_{i\in I} c_i x_i. $$
This is the defining formula of the linear combination map.

<!-- lean: Formalism.F.det_gram_eq_normDet_sq -->
**Theorem 2 (Gram determinant as a squared determinant norm).** Let $Y$ be a real inner product space, let $J$ be a finite index set, and let $y:J\to Y$ be a family of vectors. Then
$$ \det\operatorname{Gram}(y)=\operatorname{dnorm}(\operatorname{comb}_y)^2. $$

Proof. Suppose first that $\operatorname{comb}_y$ has a nontrivial kernel. Choose a nonzero coefficient vector $\alpha$ with $\operatorname{comb}_y(\alpha)=0$. For each $k\in J$,
$$ \sum_{j\in J}\langle y_k,y_j\rangle \alpha_j
= \left\langle y_k,\sum_{j\in J}\alpha_j y_j\right\rangle
= \langle y_k,0\rangle=0. $$
Thus the Gram matrix has a nonzero kernel vector, so it is singular and $\det\operatorname{Gram}(y)=0$. On the other hand, the map $\operatorname{comb}_y$ is rank-deficient, so by definition $\operatorname{dnorm}(\operatorname{comb}_y)=0$. Hence the desired equality holds in this case.

Now suppose that $\operatorname{comb}_y$ is injective. Then its range has dimension $\lvert J\rvert$. Choose an orthonormal basis of this range and let $A$ be the square matrix whose columns are the coordinates of the vectors $y_j$ in that basis. Since the basis is orthonormal, the Gram matrix of the family $y$ is exactly $A^{T}A$. Therefore
$$ \det\operatorname{Gram}(y)=\det(A^{T}A)=\det(A)^2. $$
Because $\operatorname{comb}_y$ is full-rank and the chosen bases are orthonormal, $\operatorname{dnorm}(\operatorname{comb}_y)=\lvert\det A\rvert$. Thus $\det\operatorname{Gram}(y)=\operatorname{dnorm}(\operatorname{comb}_y)^2$. This completes the proof.

<!-- lean: Formalism.F.gram_det_le -->
**Theorem 3 (Gram determinant comparison).** Let $P$ and $Q$ be real inner product spaces, let $I_0$ be a finite index set, let $p:I_0\to P$ and $q:I_0\to Q$ be families of vectors, and let $\gamma\in\mathbb R$. Suppose that for every coefficient family $a:I_0\to\mathbb R$,
$$ \left\lVert\sum_{i\in I_0} a_i q_i\right\rVert
\le \gamma\left\lVert\sum_{i\in I_0} a_i p_i\right\rVert. $$
Then
$$ \det\operatorname{Gram}(q)
\le \gamma^{2\lvert I_0\rvert}\det\operatorname{Gram}(p). $$

Proof. Write $\operatorname{comb}_p:\mathbb R^{I_0}\to P$ and $\operatorname{comb}_q:\mathbb R^{I_0}\to Q$ for the associated linear combination maps. The hypothesis says that
$$ \lVert\operatorname{comb}_q(a)\rVert
\le \gamma\lVert\operatorname{comb}_p(a)\rVert $$
for every $a\in\mathbb R^{I_0}$.

First suppose that $\operatorname{comb}_p$ is injective. If $I_0$ is empty, then both Gram determinants equal $1$ and $\gamma^{0}=1$, so the inequality is an equality. Assume therefore that $I_0$ is nonempty. We claim that $\gamma\ge0$. If $\gamma<0$, choose an index $i_0\in I_0$ and let $a$ be the coordinate vector with $a_{i_0}=1$ and all other coordinates zero. Since $\operatorname{comb}_p$ is injective and $a\ne0$, the vector $\operatorname{comb}_p(a)=p_{i_0}$ is nonzero. The hypothesis gives
$$ \lVert q_{i_0}\rVert
\le \gamma\lVert p_{i_0}\rVert<0, $$
which is impossible because a norm is nonnegative. Hence $\gamma\ge0$.

Let $e_p:\mathbb R^{I_0}\to\operatorname{range}(\operatorname{comb}_p)$ be the linear isomorphism induced by $\operatorname{comb}_p$, and let $\pi_p:P\to\operatorname{range}(\operatorname{comb}_p)$ be the orthogonal projection onto this finite-dimensional range. Define a real-linear map $H:P\to Q$ by
$$ H(x)=\operatorname{comb}_q\bigl(e_p^{-1}(\pi_p(x))\bigr). $$
Then $H$ applied after $\operatorname{comb}_p$ equals $\operatorname{comb}_q$: indeed, $\pi_p$ fixes $\operatorname{range}(\operatorname{comb}_p)$, so for every $a\in\mathbb R^{I_0}$,
$$ H(\operatorname{comb}_p(a))=\operatorname{comb}_q(a). $$
On the range of $\operatorname{comb}_p$, the restriction $H_{\mathrm{range}}$ satisfies
$$ \lVert H_{\mathrm{range}}(z)\rVert\le \gamma\lVert z\rVert $$
for all $z\in\operatorname{range}(\operatorname{comb}_p)$, by writing $z=\operatorname{comb}_p(a)$ and using the hypothesis. The range is finite-dimensional of dimension $\lvert I_0\rvert$ because $\operatorname{comb}_p$ is injective from the finite-dimensional space $\mathbb R^{I_0}$. Applying Theorem 1 to $H_{\mathrm{range}}$ with constant $\gamma\ge0$ gives
$$ \operatorname{dnorm}(H_{\mathrm{range}})
\le \gamma^{\lvert I_0\rvert}. $$
Multiplicativity of the determinant norm under composition, applied to the composition $H\circ\operatorname{comb}_p=\operatorname{comb}_q$ with $\operatorname{comb}_p$ full-rank, yields
$$ \operatorname{dnorm}(\operatorname{comb}_q)
= \operatorname{dnorm}(H_{\mathrm{range}})\,
  \operatorname{dnorm}(\operatorname{comb}_p). $$
Since $\operatorname{dnorm}(\operatorname{comb}_p)\ge0$, we obtain
$$ \operatorname{dnorm}(\operatorname{comb}_q)
\le \gamma^{\lvert I_0\rvert}
  \operatorname{dnorm}(\operatorname{comb}_p). $$
Squaring this inequality and using Theorem 2 for $p$ and $q$ gives
$$ \det\operatorname{Gram}(q)
= \operatorname{dnorm}(\operatorname{comb}_q)^2
\le \gamma^{2\lvert I_0\rvert}
  \operatorname{dnorm}(\operatorname{comb}_p)^2
= \gamma^{2\lvert I_0\rvert}
  \det\operatorname{Gram}(p). $$

It remains to consider the case in which $\operatorname{comb}_p$ is not injective. Choose a nonzero coefficient vector $a$ with $\operatorname{comb}_p(a)=0$. The hypothesis then gives
$$ \lVert\operatorname{comb}_q(a)\rVert
\le \gamma\lVert\operatorname{comb}_p(a)\rVert=0, $$
so $\operatorname{comb}_q(a)=0$. Since $a\ne0$, the Gram matrix of $q$ has a nonzero kernel vector, hence $\det\operatorname{Gram}(q)=0$. The right-hand side is nonnegative: $\gamma^{2\lvert I_0\rvert}\ge0$ because the exponent is even, and $\det\operatorname{Gram}(p)\ge0$ because every Gram matrix is positive semidefinite. Therefore
$$ 0=\det\operatorname{Gram}(q)
\le \gamma^{2\lvert I_0\rvert}\det\operatorname{Gram}(p), $$
as required.
