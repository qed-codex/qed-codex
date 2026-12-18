---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/GramBlock.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves three results in real inner-product geometry. The first is Pythagoras’ identity for pairwise orthogonal families. The second is the coordinate-change formula for Gram matrices under linear combinations. The third proves the Gram block determinant inequality: for a finite orthogonal block decomposition of a subspace, a linear map whose restriction to each block is bounded by a nonnegative constant contracts the Gram determinant by at most the product of the squared constants raised to the block dimensions, and equality holds when each restriction scales the inner product by the square of its constant. The proof uses the first two results together with a spectral estimate for Gram matrices.

<!-- lean: Formalism.HN.gramBlock_norm_sum_sq -->
**Theorem 1 (Pythagorean identity for orthogonal families).** Let $S$ be a finite set, let $V$ be a real inner product space, and let $y_s\in V$ for $s\in S$. If $\langle y_s,y_t\rangle=0$ whenever $s\ne t$, then
\[
\left\lVert \sum_{s\in S} y_s \right\rVert^2
=
\sum_{s\in S}\lVert y_s\rVert^2.
\]
Indeed,
\[
\left\lVert \sum_{s\in S} y_s \right\rVert^2
=
\left\langle \sum_{s\in S} y_s,\sum_{t\in S} y_t \right\rangle
=
\sum_{s,t\in S}\langle y_s,y_t\rangle.
\]
The off-diagonal terms vanish by the orthogonality hypothesis, while the diagonal terms are $\langle y_s,y_s\rangle=\lVert y_s\rVert^2$.

For a finite family of vectors $v_j$ in a real inner product space, write $\operatorname{Gram}(v)$ for the matrix whose $(j,l)$-entry is $\langle v_j,v_l\rangle$.

<!-- lean: Formalism.HN.gramBlock_gram_comb -->
**Theorem 2 (Gram matrix under a linear change of coordinates).** Let $J$ be a finite set, let $X$ and $Y$ be real inner product spaces, let $L:X\to Y$ be real-linear, let $e_j\in X$ for $j\in J$, and let $Q=(q_{i j})$ be a real $J\times J$ matrix. Define
\[
\zeta_j=L\left(\sum_{i\in J} q_{i j}e_i\right).
\]
Then
\[
\operatorname{Gram}(\zeta)
=
Q^{\mathsf T}\operatorname{Gram}(L e)Q,
\]
where $\operatorname{Gram}(L e)$ is the Gram matrix of the family $i\mapsto L(e_i)$. Indeed, the $(j,l)$-entry of the left-hand side is
\[
\langle \zeta_j,\zeta_l\rangle
=
\sum_{i,k\in J} q_{i j}q_{k l}\langle L(e_i),L(e_k)\rangle,
\]
which is exactly the $(j,l)$-entry of $Q^{\mathsf T}\operatorname{Gram}(L e)Q$, using linearity of $L$ and bilinearity of the inner product.

We shall use the following elementary estimate. Let $K$ be a finite set, let $U$ be a real inner product space, and let $\omega_k\in U$ for $k\in K$. Suppose that for every choice of real coefficients $\alpha_k$,
\[
\left\lVert \sum_{k\in K}\alpha_k\omega_k \right\rVert^2
\le
\sum_{k\in K}\alpha_k^2.
\]
Then $\det\operatorname{Gram}(\omega)\le 1$. To see this, note that $\operatorname{Gram}(\omega)$ is real symmetric and positive semidefinite. It therefore has an orthonormal eigenbasis with nonnegative eigenvalues $\lambda_r$. If the eigenvector for $\lambda_r$ has coordinates $\beta_k$, then
\[
\lambda_r
=
\left\lVert \sum_{k\in K}\beta_k\omega_k \right\rVert^2
\le
\sum_{k\in K}\beta_k^2
=
1.
\]
Hence $\det\operatorname{Gram}(\omega)=\prod_r\lambda_r\le 1$.

Now consider the following Gram block data. Let $P$ be a finite set. Let $E$ and $E'$ be finite-dimensional real inner product spaces. For each $v\in P$, let $E_v\subseteq E$ and $E'_v\subseteq E'$ be subspaces, and let $c_v\in\mathbb R$. Let $T:E\to E'$ be real-linear. Let $W\subseteq E$ be a subspace, let $I$ be a finite set, and let $u_i\in E$ for $i\in I$. Assume:

1. for distinct $v,w\in P$, every vector of $E_v$ is orthogonal to every vector of $E_w$;
2. for distinct $v,w\in P$, every vector of $E'_v$ is orthogonal to every vector of $E'_w$;
3. $c_v\ge 0$ for every $v\in P$;
4. for every $v\in P$ and every $x\in E_v$, one has $T x\in E'_v$ and $\lVert T x\rVert\le c_v\lVert x\rVert$;
5. $W$ is the supremum, equivalently the sum, of the subspaces $W\cap E_v$;
6. the vectors $u_i$ are linearly independent over $\mathbb R$;
7. their span is $W$.

Under these hypotheses, the Gram block conclusion is the conjunction of the following two assertions:
\[
\det\operatorname{Gram}(T u)
\le
\left(\prod_{v\in P} c_v^{\,2\dim_{\mathbb R}(W\cap E_v)}\right)
\det\operatorname{Gram}(u),
\]
and if for every $v\in P$ and all $x,y\in E_v$,
\[
\langle T x,T y\rangle
=
c_v^2\langle x,y\rangle,
\]
then
\[
\det\operatorname{Gram}(T u)
=
\left(\prod_{v\in P} c_v^{\,2\dim_{\mathbb R}(W\cap E_v)}\right)
\det\operatorname{Gram}(u).
\]

<!-- lean: Formalism.HN.gram_block_determinant -->
**Theorem 3 (Gram block determinant inequality and equality).** The Gram block conclusion holds for all data satisfying the seven hypotheses above.

Fix such data. Put $k_v=\dim_{\mathbb R}(W\cap E_v)$. For each $v$, choose an orthonormal basis $B_v=(b_{v,1},\dots,b_{v,k_v})$ of $W\cap E_v$. Let $A$ be the disjoint union of the sets $\{1,\dots,k_v\}$ over $v\in P$, and for $a=(v,r)\in A$ put $f_a=b_{v,r}\in E$.

The family $f$ is orthonormal: for two indices with the same first coordinate this is the basis property, while for distinct first coordinates it follows from hypothesis 1. Its span is $W$: the inclusion $\operatorname{span}(f)\subseteq W$ is clear because each $f_a$ lies in $W$, while hypothesis 5 says that $W$ is generated by the subspaces $W\cap E_v$, and each $W\cap E_v$ is spanned by $B_v$. Thus $f$ is an orthonormal basis of $W$.

Since $f$ is orthonormal, it is linearly independent, so $|A|=\dim_{\mathbb R}W$. By hypotheses 6 and 7, the family $u$ is also a basis of $W$, so $|I|=\dim_{\mathbb R}W$. Hence $|A|=|I|$. Choose a bijection between $I$ and $A$ and relabel $f$ as $f'_i$ with $i\in I$. This family remains orthonormal and spans $W$.

For each $j\in I$, write
\[
u_j=\sum_{i\in I} m_{i j}f'_i
\]
with $m_{i j}\in\mathbb R$; such coefficients exist because $u_j\in W=\operatorname{span}(f')$. Let $M=(m_{i j})$. Apply Theorem 2 twice, once to the identity map of $E$ and once to $T$, with input family $f'$ and matrix $M$. Since $\operatorname{Gram}(f')$ is the identity matrix, we obtain
\[
\operatorname{Gram}(u)=M^{\mathsf T}M,
\qquad
\operatorname{Gram}(T u)=M^{\mathsf T}\operatorname{Gram}(T f')M.
\]
Therefore
\[
\det\operatorname{Gram}(u)=(\det M)^2,
\qquad
\det\operatorname{Gram}(T u)=(\det M)^2\det\operatorname{Gram}(T f').
\]
Reindexing $f'$ back to $A$ only permutes rows and columns of $\operatorname{Gram}(T f')$, so its determinant equals $\det\operatorname{Gram}(T f)$. Since $(\det M)^2\ge 0$, it is enough to prove
\[
\det\operatorname{Gram}(T f)
\le
\prod_{a=(v,r)\in A} c_v^2.
\]
The product on the right equals $\prod_{v\in P} c_v^{\,2k_v}$.

By hypothesis 4 and the fact that each $f_a$ is a unit vector, for $a=(v,r)$ we have $T f_a\in E'_v$ and $\lVert T f_a\rVert\le c_v$.

Suppose first that $c_v=0$ for some $a=(v,r)\in A$. Then $T f_a=0$. The row and column of $\operatorname{Gram}(T f)$ indexed by $a$ vanish, so $\det\operatorname{Gram}(T f)=0$. By hypothesis 3 the right-hand product is nonnegative, and the desired inequality follows.

Assume now that $c_v>0$ for every $a=(v,r)\in A$. Define
\[
\eta_a=c_v^{-1}T f_a.
\]
Let $D$ be the diagonal matrix with diagonal entries $c_v$, indexed by $A$. Then
\[
\operatorname{Gram}(T f)=D\operatorname{Gram}(\eta)D,
\]
hence
\[
\det\operatorname{Gram}(T f)
=
\left(\prod_{a=(v,r)\in A}c_v^2\right)
\det\operatorname{Gram}(\eta).
\]
It remains to show $\det\operatorname{Gram}(\eta)\le 1$.

Take any real coefficients $\xi_a$ for $a\in A$. For each $v$ define
\[
z_v=\sum_{r=1}^{k_v}\xi_{v,r}f_{v,r}\in E_v.
\]
Define $\gamma_v=c_v^{-1}T z_v$ when $c_v>0$; if $c_v=0$, then necessarily $k_v=0$ in the present situation, and we set $\gamma_v=0$. Then
\[
\sum_{a\in A}\xi_a\eta_a=\sum_{v\in P}\gamma_v.
\]
By hypothesis 4, $\lVert\gamma_v\rVert\le\lVert z_v\rVert$, and also $\gamma_v\in E'_v$. By hypothesis 2 and Theorem 1 applied to the family $\gamma_v$,
\[
\left\lVert\sum_{v\in P}\gamma_v\right\rVert^2
=
\sum_{v\in P}\lVert\gamma_v\rVert^2.
\]
Similarly, $z_v\in E_v$, and by hypothesis 1 and Theorem 1,
\[
\sum_{v\in P}\lVert z_v\rVert^2
=
\left\lVert\sum_{v\in P}z_v\right\rVert^2.
\]
Since $\sum_{v\in P}z_v=\sum_{a\in A}\xi_a f_a$ and $f$ is orthonormal,
\[
\left\lVert\sum_{v\in P}z_v\right\rVert^2
=
\sum_{a\in A}\xi_a^2.
\]
Combining these identities gives
\[
\left\lVert\sum_{a\in A}\xi_a\eta_a\right\rVert^2
\le
\sum_{a\in A}\xi_a^2.
\]
By the auxiliary estimate, $\det\operatorname{Gram}(\eta)\le 1$. Therefore
\[
\det\operatorname{Gram}(T f)
\le
\prod_{a=(v,r)\in A}c_v^2,
\]
and the inequality is proved.

For the equality assertion, assume
\[
\langle T x,T y\rangle=c_v^2\langle x,y\rangle
\]
for every $v\in P$ and all $x,y\in E_v$. For $a=(v,r)$ and $b=(w,s)$, if $v=w$, then
\[
\langle T f_a,T f_b\rangle
=
c_v^2\langle f_a,f_b\rangle
=
c_v^2\delta_{r s}.
\]
If $v\ne w$, then $T f_a\in E'_v$ and $T f_b\in E'_w$, so hypothesis 2 gives $\langle T f_a,T f_b\rangle=0$. Thus $\operatorname{Gram}(T f)$ is diagonal with diagonal entries $c_v^2$, and hence
\[
\det\operatorname{Gram}(T f)
=
\prod_{a=(v,r)\in A}c_v^2
=
\prod_{v\in P}c_v^{\,2k_v}.
\]
Substituting this into the determinant formulas above gives equality in the Gram block conclusion.
