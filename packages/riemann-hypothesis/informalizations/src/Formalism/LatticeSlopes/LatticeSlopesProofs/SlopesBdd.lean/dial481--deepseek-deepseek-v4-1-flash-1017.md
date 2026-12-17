---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/SlopesBdd.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves three results used to show that a uniform Gram determinant inequality implies boundedness of the slopes of discrete integer lattices in finite-dimensional real inner product spaces. The central idea is to fix a \(\mathbb Z\)-basis of a discrete lattice, use it to construct an injective linear map from a Euclidean coordinate space into the ambient space, and then compare Gram matrices of sublattices through integer coordinate matrices. The main theorem is that the Gram determinant inequality forces the slope set of every discrete lattice to be bounded above. 

## Lemma (rank of a discrete integer lattice)

Let \(V\) be a finite-dimensional real inner product space, and let \(A\subseteq V\) be a \(\mathbb Z\)-submodule whose inherited topology is discrete. Then
\[
\operatorname{rank}_{\mathbb Z}(A)=\dim_{\mathbb R}\bigl(\operatorname{span}_{\mathbb R}A\bigr).
\]

Indeed, identify \(A\) with the same lattice inside \(V_0=\operatorname{span}_{\mathbb R}A\). The inherited topology on this lattice is discrete, and it spans \(V_0\) over \(\mathbb R\). The standard rank theorem for a discrete \(\mathbb Z\)-lattice spanning a finite-dimensional real vector space gives that its rank over \(\mathbb Z\) equals the real dimension of its span. The identification with the original \(A\) is \(\mathbb Z\)-linear, so it preserves rank. Finite dimensionality is used for the dimension and rank theorem, and discreteness is used to make \(A\) a lattice in its real span.

## Theorem (real linear independence of an integral basis)

Let \(W\) be a finite-dimensional real inner product space, let \(B\subseteq W\) be a discrete \(\mathbb Z\)-submodule, let \(I\) be a finite index set, and let \(\{b_i\}_{i\in I}\) be a \(\mathbb Z\)-basis of \(B\). Then the vectors \(b_i\), regarded in \(W\), are linearly independent over \(\mathbb R\).

Let \(S=\operatorname{span}_{\mathbb Z}\{b_i\}\). Since the \(b_i\) form a \(\mathbb Z\)-basis of \(B\), we have \(S=B\). Taking real spans gives
\[
\operatorname{span}_{\mathbb R}\{b_i\}
=
\operatorname{span}_{\mathbb R}\bigl(\operatorname{span}_{\mathbb Z}\{b_i\}\bigr)
=
\operatorname{span}_{\mathbb R}B.
\]
By the preceding lemma,
\[
\dim_{\mathbb R}\operatorname{span}_{\mathbb R}B
=
\operatorname{rank}_{\mathbb Z}B
=
|I|.
\]
Thus the span of the \(b_i\)'s has dimension \(|I|\). For a finite family in a real vector space, linear independence is equivalent to the cardinality of the family being equal to the dimension of its span. Hence the \(b_i\)'s are linearly independent over \(\mathbb R\). The finiteness of \(I\), the finite dimensionality of \(W\), and the discreteness of \(B\) are all used here.

## Theorem (Gram matrix of integer columns)

Let \(Q=(q_{ij})\) be an integer matrix with \(m\) rows and with columns indexed by a finite set \(J\). For each \(j\in J\), let
\[
u_j=(q_{1j},\dots,q_{mj})\in\mathbb R^m
\]
be the \(j\)-th column, regarded as a real vector. Then for all \(j,k\in J\),
\[
\langle u_j,u_k\rangle
=
\sum_{i=1}^m q_{ij}q_{ik}.
\]
Consequently the Gram matrix \(\operatorname{Gram}(u_j)_{j\in J}\) is exactly the real matrix obtained by applying the integer-to-real cast entrywise to \(Q^{T}Q\).

This is a direct computation in Euclidean space: the inner product is the sum over the \(m\) coordinates, and the \((j,k)\)-entry of \(Q^{T}Q\) is precisely the dot product of the \(j\)-th and \(k\)-th columns.

## Theorem (boundedness of slopes)

Assume the following Gram determinant inequality: for every finite index set \(\Lambda\), every pair of real inner product spaces \(X,Y\), every family \(v_\lambda\in X\), every family \(w_\lambda\in Y\), and every real constant \(C\), if
\[
\left\lVert \sum_{\lambda\in\Lambda} c_\lambda w_\lambda \right\rVert
\le
C\left\lVert \sum_{\lambda\in\Lambda} c_\lambda v_\lambda \right\rVert
\]
for all real coefficients \(c_\lambda\), then
\[
\det\bigl(\operatorname{Gram}(w_\lambda)\bigr)
\le
C^{2|\Lambda|}
\det\bigl(\operatorname{Gram}(v_\lambda)\bigr).
\]
Under this assumption, for every finite-dimensional real inner product space \(H\) and every discrete \(\mathbb Z\)-submodule \(L\subseteq H\), the source's slope set `slopes L` is bounded above. More explicitly, every slope represented by a nonzero \(\mathbb Z\)-submodule \(N\subseteq L\) as
\[
\operatorname{slope}(N)
=
-\frac{\log \operatorname{covol}(N)}{\operatorname{rank}_{\mathbb Z}N}
\]
is bounded above by a constant depending only on \(L\), not on \(N\).

The proof proceeds as follows.

Choose a \(\mathbb Z\)-basis \(e_1,\dots,e_n\) of \(L\). The finite dimensionality of \(H\) and the discreteness of \(L\) ensure that \(L\) has finite rank over \(\mathbb Z\). By the independence theorem above, the images of \(e_1,\dots,e_n\) in \(H\) are linearly independent over \(\mathbb R\). Define the real-linear map
\[
S:\mathbb R^n\to H,
\qquad
S(x_1,\dots,x_n)=\sum_{i=1}^n x_i e_i.
\]
It is injective because the \(e_i\)'s are real-linearly independent. Since its domain is finite-dimensional, an injective linear map from a finite-dimensional real normed space to a normed space is bounded below: there exists a positive constant \(K\) such that
\[
\lVert x\rVert\le K\lVert S(x)\rVert
\]
for every \(x\in\mathbb R^n\). Equivalently, \(S\) is bounded below by \(1/K\).

Now take a nonzero \(\mathbb Z\)-submodule \(N\subseteq L\), and let \(f_1,\dots,f_r\) be a \(\mathbb Z\)-basis of \(N\). Since \(N\subseteq L\) and \(L\) is discrete, \(N\) inherits the discrete topology. Write the coordinates of each \(f_j\) in the basis \(e_1,\dots,e_n\) as
\[
f_j=\sum_{i=1}^n p_{ij}e_i
\]
with \(p_{ij}\in\mathbb Z\). Let
\[
w_j=(p_{1j},\dots,p_{nj})\in\mathbb R^n
\]
be the \(j\)-th coordinate column. Then \(S(w_j)=f_j\). For any real coefficients \(c_1,\dots,c_r\),
\[
S\left(\sum_{j=1}^r c_j w_j\right)
=
\sum_{j=1}^r c_j f_j,
\]
so the bounded-below property gives
\[
\left\lVert \sum_{j=1}^r c_j w_j \right\rVert
\le
K\left\lVert \sum_{j=1}^r c_j f_j \right\rVert.
\]

Apply the Gram determinant inequality with \(v_j=f_j\), with \(w_j\) as above, and with constant \(C=K\). This yields
\[
\det\operatorname{Gram}(w_1,\dots,w_r)
\le
K^{2r}\det\operatorname{Gram}(f_1,\dots,f_r).
\]
By the integer-column Gram theorem, the left-hand side is the determinant of the realified integer matrix \(P^{T}P\), where \(P=(p_{ij})\). The vectors \(w_1,\dots,w_r\) are real-linearly independent: if \(\sum_j c_j w_j=0\), then applying \(S\) gives \(\sum_j c_j f_j=0\), and the \(f_j\)'s are real-linearly independent by the independence theorem applied to \(N\). Hence \(\operatorname{Gram}(w_1,\dots,w_r)\) is positive definite, so its determinant is positive. Since its entries are integers, that determinant is a positive integer and therefore at least \(1\). Thus, writing
\[
g=\det\operatorname{Gram}(f_1,\dots,f_r),
\]
we have
\[
1\le \det\operatorname{Gram}(w_1,\dots,w_r)
\le K^{2r}g.
\]
In particular \(g>0\), and taking logarithms gives
\[
\log g\ge -2r\log K.
\]

For the discrete lattice \(N\), the covolume is \(\operatorname{covol}(N)=\sqrt{g}\) (this is the source's value `covol N`). Since \(N\) is nonzero, its rank \(r\) is positive. Therefore
\[
\operatorname{slope}(N)
=
-\frac{\log\operatorname{covol}(N)}{r}
=
-\frac{\log g}{2r}
\le
\log K.
\]
Thus every slope arising from a nonzero submodule \(N\subseteq L\) is at most \(\log K\). The constant \(K\) was chosen from \(L\) alone and is independent of \(N\), so the slope set `slopes L` is bounded above. If \(L=0\), the slope set is empty and the assertion is vacuous.
