---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/TraceReal.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the trace-realization theorem for positive definite Hermitian forms on finite-dimensional vector spaces over number fields. The central result constructs a Euclidean embedding that realizes the trace of the Hermitian form as an inner product, makes multiplication by field elements bounded, and sends every algebraic lattice to a discrete full lattice in Euclidean space. The final theorem states the universal form of this result.

Throughout, \(K\) is a number field, meaning a finite extension of \(\mathbb Q\), equipped with an involutive star automorphism \(\sigma\). The field trace is written \(\operatorname{tr}_{K/\mathbb Q}:K\to\mathbb Q\). The ring of integers of \(K\) is denoted \(\mathcal O_K\); it is the integral closure of \(\mathbb Z\) in \(K\). For a rational number \(r\), we write \(r_{\mathbb R}\) for its image in \(\mathbb R\).

<!-- lean: Formalism.HermitianLatticesTheory.traceReal_star -->
**Lemma 1 (Invariance of the field trace under star).** For every \(z\in K\),
\[
\operatorname{tr}_{K/\mathbb Q}(\sigma(z))=\operatorname{tr}_{K/\mathbb Q}(z).
\]

Indeed, \(\sigma\) is an automorphism of the field \(K\). Every ring automorphism of a field fixes its prime subfield, so \(\sigma\) fixes \(\mathbb Q\) and is therefore a \(\mathbb Q\)-algebra automorphism. The field trace is invariant under every \(\mathbb Q\)-algebra automorphism of a finite extension, hence \(\operatorname{tr}_{K/\mathbb Q}(\sigma(z))=\operatorname{tr}_{K/\mathbb Q}(z)\). The number-field hypothesis supplies the finite extension over which the trace is defined, and the star hypothesis supplies the automorphism \(\sigma\).

<!-- lean: Formalism.HermitianLatticesTheory.traceReal_star_rat -->
**Lemma 2 (Star fixes rational scalars).** For every \(q\in\mathbb Q\),
\[
\sigma(q\cdot 1_K)=q\cdot 1_K.
\]

The element \(q\cdot 1_K\) is the image of \(q\) under the canonical ring homomorphism \(\mathbb Q\to K\). Since \(\sigma\) is a ring homomorphism fixing \(1_K\), it fixes every rational constant, because rational constants are obtained from \(1_K\) by addition, subtraction, multiplication, and division by nonzero integers.

<!-- lean: Formalism.HermitianLatticesTheory.traceReal_trace_smul -->
**Lemma 3 (\(\mathbb Q\)-linearity of the trace).** For every \(q\in\mathbb Q\) and \(z\in K\),
\[
\operatorname{tr}_{K/\mathbb Q}(q z)=q\,\operatorname{tr}_{K/\mathbb Q}(z),
\]
where \(q z\) means multiplication of \(z\) by the rational scalar \(q\) inside \(K\).

The trace of a finite field extension is \(\mathbb Q\)-linear. The scalar action of \(q\in\mathbb Q\) on \(K\) is multiplication by the rational constant \(q\).

<!-- lean: Formalism.HermitianLatticesTheory.traceReal_den -->
**Lemma 4 (Common denominator in the ring of integers).** For every \(a\in K\) there exist a nonzero integer \(k\) and an element \(\alpha\in\mathcal O_K\) such that
\[
k a=\alpha
\]
inside \(K\).

Since \(K\) is a number field, every element of \(K\) has a nonzero integer multiple that is integral over \(\mathbb Z\). By definition of \(\mathcal O_K\) as the integral closure of \(\mathbb Z\) in \(K\), that multiple lies in \(\mathcal O_K\).

For the next results, let \(V\) be a \(K\)-vector space equipped with a compatible \(\mathcal O_K\)-module structure: for \(r\in\mathcal O_K\), \(a\in K\), and \(x\in V\), one has \(r\cdot(a\cdot x)=(r a)\cdot x\), where \(r a\) is the product in \(K\). An \(\mathcal O_K\)-submodule \(M\subseteq V\) is called a \(K\)-lattice if it is finitely generated as an \(\mathcal O_K\)-module and its \(K\)-span is all of \(V\).

<!-- lean: Formalism.HermitianLatticesTheory.traceReal_mult -->
**Lemma 5 (Lattices are full after integer scaling).** Let \(M\subseteq V\) be a \(K\)-lattice. For every \(x\in V\) there exists a nonzero integer \(n\) such that
\[
n x\in M.
\]

Because \(M\) spans \(V\) over \(K\), write
\[
x=\sum_i a_i m_i
\]
with \(a_i\in K\) and \(m_i\in M\). By Lemma 4, for each \(i\) choose a nonzero integer \(d_i\) such that \(d_i a_i\in\mathcal O_K\). Let \(n=\prod_i d_i\), which is a nonzero integer. Then
\[
n a_i=\Bigl(\prod_{j\ne i}d_j\Bigr)(d_i a_i)\in\mathcal O_K,
\]
so
\[
n x=\sum_i (n a_i)m_i\in M,
\]
using the \(\mathcal O_K\)-module structure of \(M\).

A sesquilinear form on \(V\) is a map \(H:V\times V\to K\) that is additive in each variable, conjugate-linear in the first variable,
\[
H(a x,y)=\sigma(a)H(x,y),
\]
and linear in the second variable,
\[
H(x,a y)=a H(x,y),
\]
for \(a\in K\). It is symmetric if
\[
H(x,y)=\sigma(H(y,x))
\]
for all \(x,y\in V\). For such an \(H\), define
\[
\tau_H(x)=\operatorname{tr}_{K/\mathbb Q}(H(x,x))\in\mathbb Q.
\]
The form is positive definite in the trace sense if \(\tau_H(x)>0\) for every nonzero \(x\in V\).

<!-- lean: Formalism.HermitianLatticesTheory.traceReal_lower -->
**Lemma 6 (Lower bound on a lattice).** Let \(H\) be a sesquilinear form on \(V\) satisfying \(\tau_H(x)>0\) for every nonzero \(x\in V\). Let \(M\subseteq V\) be a \(K\)-lattice. Then there exists a real number \(\ell>0\) such that for every nonzero \(x\in M\),
\[
\ell\le \tau_H(x)_{\mathbb R}.
\]

Because \(M\) is finitely generated over \(\mathcal O_K\) and \(\mathcal O_K\) is finitely generated over \(\mathbb Z\), \(M\) is finitely generated as a \(\mathbb Z\)-module. It is torsion-free, since it lies in the \(K\)-vector space \(V\). Hence \(M\) is a free \(\mathbb Z\)-module; choose a \(\mathbb Z\)-basis \(w_1,\dots,w_s\) of \(M\). For an integer vector \(c=(c_1,\dots,c_s)\), put \(x_c=\sum_i c_i w_i\in M\). If \(c\ne0\), then \(x_c\ne0\) by linear independence, so \(\tau_H(x_c)>0\).

Set
\[
G_{ij}=\operatorname{tr}_{K/\mathbb Q}(H(w_i,w_j))\in\mathbb Q.
\]
Using that \(\sigma\) fixes integer scalars, for integer \(c\) one has
\[
\tau_H(x_c)_{\mathbb R}
=
\sum_{i,j} c_i c_j (G_{ij})_{\mathbb R}.
\]
This quadratic expression is positive for every nonzero integer vector \(c\), and hence by clearing denominators \(w^T G w>0\) for every nonzero rational vector \(w\in\mathbb Q^s\). Let \(A=\frac{1}{2}(G+G^T)\) be the symmetric part of the rational matrix \(G\), so that \(w^T A w=w^T G w\ge 0\) for all \(w\in\mathbb Q^s\). By continuity of \(v\mapsto v^T A v\) and density of \(\mathbb Q^s\subset\mathbb R^s\), we have \(v^T A v\ge 0\) for all \(v\in\mathbb R^s\), so \(A\) is positive semidefinite over \(\mathbb R\). If \(v^T A v=0\) for some nonzero \(v\in\mathbb R^s\), then positive semidefiniteness of \(A\) implies \(A v=0\), whence \(\det A=0\). Because \(A\) has rational entries, \(\det A=0\) in \(\mathbb Q\) as well, so \(\ker_{\mathbb Q}(A)\ne 0\); choosing a nonzero rational vector in \(\ker_{\mathbb Q}(A)\) and clearing denominators produces a nonzero integer vector \(c\) with \(A c=0\) and hence \(c^T G c=c^T A c=0\), a contradiction. Thus \(A\) is positive definite over \(\mathbb R\). Consequently, by compactness of the unit sphere in \(\mathbb R^s\), there is a constant \(\ell>0\) such that
\[
\sum_{i,j} c_i c_j (A_{ij})_{\mathbb R}\ge \ell\sum_i c_i^2
\]
for all real vectors \(c\). Since \(c^T G c=c^T A c\), for every nonzero integer vector \(c\) we have \(\sum_i c_i^2\ge1\) and hence
\[
\tau_H(x_c)_{\mathbb R}\ge \ell.
\]
Every nonzero \(x\in M\) has a unique nonzero integer coordinate vector \(c\) in the chosen basis, so the same lower bound holds for all nonzero \(x\in M\).

<!-- lean: Formalism.HermitianLatticesTheory.traceReal_main -->
**Theorem 7 (Euclidean realization of a positive Hermitian trace form).** Let \(V\) be finite-dimensional over \(K\), and let \(H\) be a symmetric sesquilinear form on \(V\) such that \(\tau_H(x)>0\) for every nonzero \(x\in V\). Then there exist a natural number \(N\) and an additive map
\[
\iota:V\to\mathbb R^N
\]
such that:

1. For all \(x,y\in V\),
\[
\langle \iota(x),\iota(y)\rangle
=
\bigl(\operatorname{tr}_{K/\mathbb Q}(H(x,y))\bigr)_{\mathbb R}.
\]

2. For every \(a\in K\) there exists a real constant \(C_a\) such that for all \(x\in V\),
\[
\lVert \iota(a x)\rVert\le C_a\lVert \iota(x)\rVert.
\]

3. For every \(K\)-lattice \(M\subseteq V\), if \(\iota_*M\) denotes the \(\mathbb Z\)-submodule of \(\mathbb R^N\) generated by the set \(\{\iota(m):m\in M\}\), then \(\iota_*M\) is discrete in the Euclidean topology and its real span is all of \(\mathbb R^N\).

Define
\[
B_H(x,y)=\operatorname{tr}_{K/\mathbb Q}(H(x,y))\in\mathbb Q.
\]
This is a \(\mathbb Q\)-bilinear form: additivity is inherited from \(H\) and the trace, and for \(q\in\mathbb Q\),
\[
H(qx,y)=\sigma(q)H(x,y)=qH(x,y)
\]
by Lemma 2, while \(H(x,qy)=qH(x,y)\); Lemma 3 then gives the rational scalar rule for \(B_H\). Symmetry follows from the symmetry of \(H\) and Lemma 1:
\[
B_H(x,y)
=
\operatorname{tr}_{K/\mathbb Q}(H(x,y))
=
\operatorname{tr}_{K/\mathbb Q}(\sigma(H(y,x)))
=
\operatorname{tr}_{K/\mathbb Q}(H(y,x))
=
B_H(y,x).
\]
Moreover \(B_H(x,x)=\tau_H(x)>0\) for \(x\ne0\), so \(B_H\) is positive definite. Since \(V\) is finite-dimensional over \(K\) and \(K\) is finite-dimensional over \(\mathbb Q\), \(V\) is finite-dimensional over \(\mathbb Q\).

By the standard orthogonal-basis theorem for symmetric bilinear forms over a field in which \(2\) is invertible, choose a \(B_H\)-orthogonal basis \(v_1,\dots,v_D\) of \(V\) over \(\mathbb Q\). Let
\[
\lambda_i=B_H(v_i,v_i)>0.
\]
For \(x\in V\), write \(x=\sum_i \xi_i(x)v_i\) with \(\xi_i(x)\in\mathbb Q\), and define
\[
\iota(x)=\bigl(\sqrt{\lambda_i}\,\xi_i(x)\bigr)_{i=1}^D\in\mathbb R^D.
\]
This map is additive, and in fact \(\mathbb Q\)-linear because the coordinates \(\xi_i\) are \(\mathbb Q\)-linear. For \(x,y\in V\), orthogonality gives
\[
B_H(x,y)=\sum_i \lambda_i \xi_i(x)\xi_i(y),
\]
so
\[
\langle \iota(x),\iota(y)\rangle
=
\sum_i \lambda_i \xi_i(x)\xi_i(y)
=
B_H(x,y)_{\mathbb R}
=
\bigl(\operatorname{tr}_{K/\mathbb Q}(H(x,y))\bigr)_{\mathbb R}.
\]
This proves the inner-product identity.

For boundedness, note that
\[
\lVert\iota(x)\rVert^2=\sum_i \lambda_i \xi_i(x)^2,
\]
so
\[
|\xi_i(x)|\le \frac{\lVert\iota(x)\rVert}{\sqrt{\lambda_i}}.
\]
For \(a\in K\), using the \(\mathbb Q\)-linearity of \(\iota\) and the fact that rational scalars commute with \(a\),
\[
\iota(a x)
=
\sum_i \xi_i(x)\iota(a v_i).
\]
Therefore
\[
\lVert\iota(a x)\rVert
\le
\sum_i |\xi_i(x)|\,\lVert\iota(a v_i)\rVert
\le
\Bigl(\sum_i \frac{\lVert\iota(a v_i)\rVert}{\sqrt{\lambda_i}}\Bigr)\lVert\iota(x)\rVert.
\]
Thus one may take
\[
C_a=\sum_i \frac{\lVert\iota(a v_i)\rVert}{\sqrt{\lambda_i}}.
\]

Now let \(M\subseteq V\) be a \(K\)-lattice. First, \(\iota\) is injective: if \(\iota(x)=0\), then
\[
0=\langle\iota(x),\iota(x)\rangle=B_H(x,x)=\tau_H(x),
\]
so \(x=0\) by positivity. By Lemma 5, for every \(x\in V\) there is a nonzero integer \(n\) with \(n x\in M\). Since \(\iota\) is additive and \(n\) is an integer, \(\iota(n x)=n\iota(x)\); hence
\[
\iota(x)=n^{-1}\iota(n x).
\]
The vector \(\iota(n x)\) lies in \(\iota_*M\), so \(\iota(x)\) lies in the real span of \(\iota_*M\). In particular, every \(\iota(v_i)\) lies in that real span.

For the basis vector \(v_i\), the coordinates are \(\xi_j(v_i)=\delta_{ij}\). Therefore
\[
\iota(v_i)
=
(0,\dots,0,\sqrt{\lambda_i},0,\dots,0)
=
\sqrt{\lambda_i}\,e_i,
\]
where \(e_i\) is the \(i\)-th standard basis vector of \(\mathbb R^D\). Since \(\iota(v_i)\) lies in the real span of \(\iota_*M\) and \(\sqrt{\lambda_i}>0\), the vector
\[
e_i=(\sqrt{\lambda_i})^{-1}\iota(v_i)
\]
also lies in this real span. The vectors \(e_1,\dots,e_D\) form a basis of \(\mathbb R^D\), so the real span of \(\iota_*M\) is all of \(\mathbb R^D\).

For discreteness, apply Lemma 6 to \(H\) and \(M\). There is \(\ell>0\) such that for every nonzero \(m\in M\),
\[
\ell\le \tau_H(m)_{\mathbb R}
=
\langle\iota(m),\iota(m)\rangle
=
\lVert\iota(m)\rVert^2.
\]
Thus every nonzero point of \(\iota_*M\) has norm at least \(\sqrt{\ell}\). Hence the open ball of radius \(\sqrt{\ell}\) about \(0\) meets \(\iota_*M\) only at \(0\). Since \(\iota_*M\) is an additive subgroup, translating this ball shows that every point of \(\iota_*M\) is isolated in the subspace topology. Therefore \(\iota_*M\) is discrete. Taking \(N=D\) completes the construction.

We refer to the universal trace-realization property as the assertion that, for every number field \(K\) with star, every finite-dimensional \(K\)-vector space \(V\) with compatible \(\mathcal O_K\)-module structure, and every symmetric sesquilinear form \(H\) on \(V\) satisfying \(\tau_H(x)>0\) for every nonzero \(x\in V\), there exist a natural number \(N\) and an additive map \(\iota:V\to\mathbb R^N\) satisfying conditions (1), (2), and (3) of Theorem 7.

<!-- lean: Formalism.HermitianLatticesTheory.traceReal -->
**Theorem 8 (Universal trace-realization).** The universal trace-realization property holds: for every number field \(K\) with star, every finite-dimensional \(K\)-vector space \(V\) with compatible \(\mathcal O_K\)-module structure, and every symmetric sesquilinear form \(H\) on \(V\) satisfying \(\tau_H(x)>0\) for every nonzero \(x\in V\), there exist a natural number \(N\) and an additive map \(\iota:V\to\mathbb R^N\) such that:

1. \(\langle\iota(x),\iota(y)\rangle=\bigl(\operatorname{tr}_{K/\mathbb Q}(H(x,y))\bigr)_{\mathbb R}\) for all \(x,y\in V\);

2. for every \(a\in K\) there is a real constant \(C_a\) with \(\lVert\iota(a x)\rVert\le C_a\lVert\iota(x)\rVert\) for all \(x\in V\);

3. for every \(K\)-lattice \(M\subseteq V\), the \(\mathbb Z\)-submodule \(\iota_*M\) is discrete in \(\mathbb R^N\) and has real span equal to \(\mathbb R^N\).

This is exactly the statement of Theorem 7 with the number field, the vector space, and the positive symmetric sesquilinear form universally quantified. The proof applies Theorem 7 to arbitrary such data.
