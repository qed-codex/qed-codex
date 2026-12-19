---
module: "src/Formalism/GL3MeanSquares/FourierTransformKernelSurjective.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module defines auxiliary operators and states a network of named propositions (without proving them) that support a Fourier-transform surjectivity result for product-first kernels over finite fields. Each named condition below is packaged as a proposition rather than proved here. The main target is the proposition that, for a nontrivial additive character of a finite field, the additive Fourier transform maps the vanishing locus of one product-first transform onto the vanishing locus of the other on nonzero vectors. The supporting propositions are of several kinds: explicit zero-sum lattice bases and slope additivity; symmetrization and twist estimates; coset and integrality structure for modular row-combination maps; indicator-kernel cardinalities; exponent bookkeeping; Hecke-kernel scalar invariance and iterated Hecke chains; quotient-length formulas; character-sum cancellation; uniqueness of primitive orbit functionals; a commutation identity for Fourier and Hecke operators; a quotient-length embedding bound; and a final joint coefficient inequality.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.SumZeroLatticeSpanning -->
**Definition 1 (Zero-sum lattice spanning).** This proposition asserts that for every natural number \(N\), the integer vectors \(v\in\mathbb Z^{N+1}\) whose coordinates sum to zero are spanned by the \(N\) vectors \(e_i-e_{N+1}\), \(i=1,\dots,N\), with the explicit representation
\[
v=\sum_{i=1}^{N} v_i\,(e_i-e_{N+1}).
\]
Moreover, the Gram matrix of these spanning vectors with respect to the rational dot product has determinant \(N+1\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.SlopeTensorProductAdditive -->
**Definition 2 (Slope additivity under tensor products).** This proposition asserts that for finite nonempty index sets \(I,J\), and real matrices \(A\) on \(I\times I\) and \(B\) on \(J\times J\) with positive determinants, the slope of the Kronecker product is additive:
\[
-\frac{\log\det(A\otimes B)}{|I|\,|J|}
=
-\frac{\log\det A}{|I|}
-
\frac{\log\det B}{|J|}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.LemmaB'_avg -->
**Definition 3 (Symmetrized coordinate average).** Let \(k,n\) be natural numbers, let \(S\) be a finite set of \(k\)-tuples of natural numbers, and let \(m\) be a multiplicity function on those tuples. Assume both \(S\) and \(m\) are invariant under permuting the coordinates, and assume every \(w\in S\) satisfies \(\sum_i w_i=n\). Then for every coordinate \(j\),
\[
k\sum_{w\in S} m(w)\,w_j
=
n\sum_{w\in S} m(w).
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.LemmaB'_twist -->
**Definition 4 (Twist estimate).** Let \(k\) be a natural number, let \(\lambda:\{0,\dots,k+1\}\to\mathbb Q\), and let \(a,W,b\in\mathbb Q\). If \(\lambda_0=a\), \(|\lambda_i|\le W\) for every \(i\ne0\), and \(\lambda_{k+1}=-b\), then
\[
\frac{\sum_{i=0}^{k+1}(\lambda_i+b)}{k+2}
\le
\frac{a}{k+2}+2W.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.compF -->
**Definition 5 (Modular row combination).** Let \(q,n,n'\) be natural numbers, let \(g\in(\mathbb Z/q\mathbb Z)^{n'}\) be a row vector, and let \(X\) be an \(n'\times n\) integer matrix. The modular row combination \(C_{g}(X)\in(\mathbb Z/q\mathbb Z)^{n}\) is defined by
\[
C_{g}(X)_j=\sum_{i=1}^{n'} g_{i}\,X_{ij}
\pmod{q},
\qquad j=1,\dots,n.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.SupportCosetStructure -->
**Definition 6 (Coset structure of supports).** Let \(q\) be prime, let \(n,n'\) be natural numbers, let \(g\in(\mathbb Z/q\mathbb Z)^{n'}\) be nonzero, and let \(f\in(\mathbb Z/q\mathbb Z)^{n}\). There exists an integer matrix \(X_{0}\) of size \(n'\times n\) such that, for every integer matrix \(X\) of the same size,
\[
C_{g}(X)=f
\iff
C_{g}(X-X_{0})=0.
\]
Also \(C_{g}(qX_{0})=0\). Moreover, whenever \(C_{g}(X)=f\) and \(l\in\mathbb Z^{n}\) satisfies
\[
\sum_j f_{j}l_{j}=0\pmod{q},
\]
one has
\[
\sum_i g_{i}\,(X l)_i=0\pmod{q}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.LinearFormIntegralityOnSupport -->
**Definition 7 (Integrality on the support).** Let \(q\) be prime, let \(n,n'\) be natural numbers, let \(g\in(\mathbb Z/q\mathbb Z)^{n'}\), and let \(f\in(\mathbb Z/q\mathbb Z)^{n}\). Put
\[
K_{g}=\left\{\mu\in\mathbb Z^{n'}:\sum_i g_{i}\mu_i=0\pmod{q}\right\}.
\]
For every integer matrix \(X\) with \(C_{g}(X)=f\), every integer vector \(l\) with \(\sum_j f_{j}l_{j}=0\pmod{q}\), and every rational vector \(\eta\) such that \(\sum_i \eta_{i}\mu_i\in\mathbb Z\) for all \(\mu\in K_{g}\), one has
\[
\sum_i \eta_{i}(X l)_i\in\mathbb Z.
\]
Conversely, if \(2\le n\), \(g\ne0\), and \(f\ne0\), then there exist an integer matrix \(X\), an integer vector \(l\), and a rational vector \(\eta\) satisfying the same two conditions on \(l\) and \(\eta\), but with
\[
\sum_i \eta_{i}(X l)_i\notin\mathbb Z.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.ExponentLossPerEmbedding -->
**Definition 8 (Exponent loss per embedding).** This proposition asserts that for any index set \(\iota\), finite subset \(\Psi\subseteq\iota\), predicate \(\mathsf P\) on \(\iota\), functions \(W,\nu:\iota\to\mathbb R\), and reals \(C,N,t\in\mathbb R\), if \(W(\tau)\ge0\) for \(\tau\in\Psi\), \(0\le t\le N\), and \(\nu(\tau)\le 2W(\tau)+t\) whenever \(\tau\in\Psi\) and \(\mathsf P(\tau)\) holds, then
\[
\sum_{\tau\in\Psi}\left(2W(\tau)+CN+
\begin{cases}
\nu(\tau),&\mathsf P(\tau),\\
0,&\neg\mathsf P(\tau),
\end{cases}\right)
\le
4\sum_{\tau\in\Psi}W(\tau)+(C+1)|\Psi|N.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.IndicatorKernelSum -->
**Definition 9 (Indicator kernel-sum identity).** Let \(q\) be prime, let \(n,n'\) be natural numbers, let \(g\in\mathbb Z^{n'}\), and let \(a\in\mathbb Z^{n}\) have nonzero reduction modulo \(q\). Let \(X\) be a rational \(n'\times n\) matrix, and put \(e=a/q\). Let \(\mathcal I(X)\) mean that all entries of \(X\) are integers. Let \(\mathcal R\) be the condition that \(\mathcal I(X)\) holds and there exists \(z\in\mathbb Z\) with
\[
\sum_i g_{i}(X a)_i=z
\quad\text{and}\quad
z\equiv1\pmod{q}.
\]
For \(x\in(\mathbb Z/q\mathbb Z)^{n'}\), let \(\mathcal U(x)\) mean:
1. \(\sum_i \overline{g_{i}}x_i=1\) in \(\mathbb Z/q\mathbb Z\);
2. \(\mathcal I(X)\);
3. for every \(i\), \((X e)_i-\widehat{x_i}/q\in\mathbb Z\), where \(\widehat{x_i}\in\{0,\dots,q-1\}\) represents \(x_i\);
4. for every integer vector \(l\in\mathbb Z^{n}\) and integer \(c\in\mathbb Z\), there exist an integer vector \(\mu\in\mathbb Z^{n'}\) and an integer \(d\in\mathbb Z\) such that, for every \(i\),
\[
(X(l+c e))_i=\mu_i+d\,\widehat{x_i}/q.
\]
For \(f\in(\mathbb Z/q\mathbb Z)^{n}\), let \(\mathcal K(f)\) mean:
1. \(\sum_j f_j\overline{a_{j}}=1\) in \(\mathbb Z/q\mathbb Z\);
2. \(\mathcal I(X)\);
3. for every \(j\), there exists \(z\in\mathbb Z\) with
\[
\sum_i g_{i}X_{ij}=z
\quad\text{and}\quad
z\equiv f_j\pmod{q}.
\]
Then
\[
|\{x:\mathcal U(x)\}|=|\{f:\mathcal K(f)\}|.
\]
If \(\mathcal R\) holds, the second set has cardinality one; if \(\mathcal R\) fails, it has cardinality zero.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.NonintegralMatrixPreservesThirdOverlattice -->
**Definition 10 (Nonintegral matrix preserving a third-overlattice condition).** Let
\[
X=\begin{pmatrix}1&1/3\end{pmatrix},
\qquad
e=\begin{pmatrix}1/3\\0\end{pmatrix}.
\]
Then for every integer vector \(l\in\mathbb Z^2\) and integer \(c\), there exist \(\mu\in\mathbb Z\) and \(d\in\mathbb Z\) such that
\[
X(l+ce)=\mu+d/3.
\]
Also \(Xe-1/3\in\mathbb Z\). Finally, \(X\) is not an integer matrix.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.SupportVolumeIndex -->
**Definition 11 (Support volume index).** Let \(q\) be prime, and let \(n,n'\) be natural numbers. For every nonzero \(a\in(\mathbb Z/q\mathbb Z)^{n}\),
\[
|\{X\in\operatorname{Mat}_{n'\times n}(\mathbb Z/q\mathbb Z):Xa=0\}|\cdot q^{n'}
=
q^{n'n}.
\]
For every nonzero \(g\in(\mathbb Z/q\mathbb Z)^{n'}\),
\[
|\{X\in\operatorname{Mat}_{n'\times n}(\mathbb Z/q\mathbb Z):g^{\mathsf T}X=0\}|\cdot q^{n}
=
q^{n'n}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.OddHalfShiftSignDichotomyBound -->
**Definition 12 (Odd half-shift sign dichotomy).** Let \(t\) be a nonnegative odd integer, let \(\varepsilon\in\{1,-1\}\), and let \(\nu,W,C,N\in\mathbb R\). If
\[
|\nu|\le 2W+CN,
\]
then with
\[
A=\frac{t+1}{2}+\varepsilon\frac{t+1}{2}
\]
one has \(A\in\{0,t+1\}\) and
\[
|A+\nu|\le t+1+2W+CN.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.kerK -->
**Definition 13 (Hecke kernel pairing).** Let \(q\) be a nonzero modulus, let \(n,n'\) be natural numbers, let \(w\) be a complex-valued weight on \(n'\times n\) matrices over \(\mathbb Z/q\mathbb Z\), let \(\phi\) be a complex-valued function on \((\mathbb Z/q\mathbb Z)^{n}\), and let \(g\in(\mathbb Z/q\mathbb Z)^{n'}\). Define
\[
\mathcal K(w,\phi)(g)
=
\sum_{X} w(X)\,\phi(g^{\mathsf T}X),
\]
where \((g^{\mathsf T}X)_j=\sum_i g_{i}X_{ij}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.HeckeKernelScalarInvariance -->
**Definition 14 (Scalar invariance of the Hecke kernel).** In the setting of Definition 13, for every unit \(c\in(\mathbb Z/q\mathbb Z)^\times\) and every \(g\),
\[
\mathcal K(w,\phi(c\cdot-))(g)
=
\mathcal K(w,\phi)(cg).
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.chainK -->
**Definition 15 (Iterated chain).** Let \(R\) be a commutative ring, let \(M_{j}\) be \(R\)-modules for \(j\ge0\), and let \(K_{j}:M_{j}\to M_{j+1}\) be linear maps. Define \(C_{j}:M_{0}\to M_{j}\) recursively by
\[
C_{0}=\operatorname{id},
\qquad
C_{j+1}=K_{j}\circ C_{j}.
\]
Thus \(C_{j}\) applies \(K_{0},K_{1},\dots,K_{j-1}\) in order.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.chainUK -->
**Definition 16 (Iterated chain with endomorphisms).** With the same module chain, let \(U_{j}\) be endomorphisms of \(M_{j}\) and let \(K_{j}:M_{j}\to M_{j+1}\) be linear maps. Define \(D_{j}:M_{0}\to M_{j}\) recursively by
\[
D_{0}=\operatorname{id},
\qquad
D_{j+1}=U_{j+1}\circ K_{j}\circ D_{j}.
\]
Thus \(D_{j+1}\) applies \(D_{j}\), then \(K_{j}\), then \(U_{j+1}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.HeckeProductCommutation -->
**Definition 17 (Hecke product commutation).** Let \(R\) be a commutative ring, let \(M_{j}\) be \(R\)-modules, let \(U_{j}\) be endomorphisms of \(M_{j}\), let \(K_{j}:M_{j}\to M_{j+1}\) be linear maps, and let \(c_{j}\in R^\times\). Assume that for every \(j\),
\[
U_{j+1}\circ K_{j}=c_{j}\,(K_{j}\circ U_{j}).
\]
Then for every \(m\),
\[
C_{m}\circ U_{0}^{\,m}
=
\left(\prod_{j=0}^{m-1} c_{j}^{-(m-j)}\right)D_{m},
\]
where \(C_{m}\) and \(D_{m}\) are the chains of Definitions 15 and 16.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.LengthQuotientPowerInjective -->
**Definition 18 (Length quotient for powers of an injective endomorphism).** Let \(R\) be a commutative ring, let \(M\) be an \(R\)-module, and let \(U\) be an injective endomorphism of \(M\). For every natural number \(m\),
\[
\operatorname{length}_{R}\!\left(M/U^{\,m}M\right)
=
m\,\operatorname{length}_{R}\!\left(M/UM\right).
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.LengthQuotientTwistFormula -->
**Definition 19 (Length quotient for an iterated twist).** Let \(R\) be a commutative ring, let \(M\) be an \(R\)-module, and let \(T\in R\). Assume multiplication by \(T\) on \(M\) is injective. For every submodule \(N\subseteq M\) and every natural number \(c\),
\[
\operatorname{length}_{R}\!\left(M/T^{c}N\right)
=
\operatorname{length}_{R}\!\left(M/N\right)
+
c\,\operatorname{length}_{R}\!\left(N/TN\right),
\]
where \(T^{c}N\) and \(TN\) are the images under multiplication by the indicated scalar.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.ConsecutiveRatioPowerBound -->
**Definition 20 (Consecutive ratio power bound).** Let \(q,f,N\) be natural numbers. If \(2\le N\), \(1\le f\), and \(2fN+1<q\), then
\[
\left(\frac{q-1}{q-2}\right)^{f}
\le
1+\frac{2f}{q}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.ExponentTotalBound -->
**Definition 21 (Exponent total bound).** This proposition asserts that for any index set \(\iota\), finite subsets \(\Psi,T,V\subseteq\iota\) with \(V\subseteq T\), functions \(W,bp:\iota\to\mathbb R\), and reals \(m,t,f,N,C_1,C_2,e_1\in\mathbb R\), if
\[
1\le m,\quad 0\le t,\quad t+1\le N,\quad 0\le f,
\]
\[
0\le C_1,\quad 0\le C_2,
\]
\(W(\tau)\ge0\) for \(\tau\in\Psi\), \(bp(\tau)\ge0\) for \(\tau\in T\), \(W(\tau)\le2bp(\tau)\) for \(\tau\in V\), and
\[
e_1\le4\sum_{\tau\in\Psi}W(\tau)+C_1fN.
\]
Then
\[
\begin{aligned}
&me_1
+
\left(\sum_{\tau\in V}(t+1+2W(\tau)+C_2N)\right)
\frac{m(m+1)}2
\\
&\qquad\le
(C_1+C_2+9)m
\left(
\sum_{\tau\in\Psi}W(\tau)
+
fmN
+
m\sum_{\tau\in T}(bp(\tau)+N)
\right).
\end{aligned}
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.KroneckerRootOfUnity -->
**Definition 22 (Kronecker root-of-unity statement).** Let \(K\) be a number field and let \(\alpha\in K\) be a nonzero algebraic integer. Assume that \(|\sigma(\alpha)|\le1\) for every complex embedding \(\sigma\) of \(K\), and that every root of unity in \(K\) is \(1\) or \(-1\). Then \(\alpha=1\) or \(\alpha=-1\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.InterlacingDegreeDifference -->
**Definition 23 (Interlacing degree difference).** Let \(n\) be a natural number, let \(\lambda:\{0,\dots,n\}\to\mathbb Z\), and let \(\sigma:\{0,\dots,n-1\}\to\mathbb Z\). Assume
\[
\sigma_{i}\le\lambda_{i},
\qquad
\lambda_{i+1}\le\sigma_{i}
\qquad (i=0,\dots,n-1).
\]
Set
\[
D=\sum_{i=0}^{n}\lambda_{i}-\sum_{i=0}^{n-1}\sigma_{i}.
\]
Then
\[
D\le\lambda_{0},
\qquad
\lambda_{n}\le D.
\]
If \(n>0\), \(W\in\mathbb Z\), \(\sigma_{0}\le W\), and \(-W\le\lambda_{n}\), then
\[
\lambda_{0}-2W\le D.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.Uc -->
**Definition 24 (Auxiliary submodule \(U_c\)).** Let \(K\) be a field, let \(f:K^{\,n}\to K\) be a linear functional, let \(e\in K^{\,n}\), and let \(c\in K\). Define \(U(f,e,c)\subseteq K^{\,n}\times K\) by
\[
U(f,e,c)
=
\{(l,0):f(l)=0\}
+
\operatorname{span}_{K}\{(-ce,1)\}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.fjCount -->
**Definition 25 (Fiber count \(fjCount\)).** Let \(K\) be a field, let \(n,g\) be natural numbers, let \(f:K^{\,n}\to K\) be a linear functional, let \(e\in K^{\,n}\), let \(x':K^{\,n}\times K\to K^{\,n+g}\) be a linear map, and let \(c\in K\). Let \(N(f,e,x',c)\in\mathbb N\) be the natural-number cardinality (defined to be \(0\) when the solution set is infinite) of the set of vectors \(v\in K^{\,n+g}\) such that
\[
v\cdot x'(l,0)=0\quad\text{for all }l\in\ker f,
\]
\[
v\cdot x'(e,0)=1,
\qquad
v\cdot x'(0,1)=c,
\]
where the dot product is the standard bilinear pairing on \(K^{\,n+g}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.KernelDimensionCount -->
**Definition 26 (Kernel dimension count).** Let \(K\) be a finite field, let \(n,g\) be natural numbers with \(g\ge1\), let \(f:K^{\,n}\to K\) be a linear functional, let \(e\in K^{\,n}\) satisfy \(f(e)=1\), let \(x':K^{\,n}\times K\to K^{\,n+g}\) be a linear map, and let \(c\in K\). With \(U=U(f,e,c)\),
\[
N(f,e,x',c)\,(|K|-1)
=
|K|^{\,g+\dim_{K}(U\cap\ker x')}
-
|K|^{\,g-1+\dim_{K}(\ker x')}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.CharacterSumCancellation -->
**Definition 27 (Character-sum cancellation).** Let \(K\) be a finite field, let \(n,g\) be natural numbers with \(g\ge1\), let \(f:K^{\,n}\to K\) be a linear functional, let \(e\in K^{\,n}\) satisfy \(f(e)=1\), let \(x':K^{\,n}\times K\to K^{\,n+g}\) be a linear map, and let \(\chi:K\to\mathbb C\) be a nontrivial additive character. Then
\[
\sum_{c\in K}\chi(c)\,N(f,e,x',c)
=
|K|^g
\sum_{e'\in K^{\,n}}\chi(f(e'))\,
\mathbf 1_{\{x'(-e',1)=0\}}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.PrimitiveOrbitFunctionalUnique -->
**Definition 28 (Uniqueness of primitive orbit functional).** Let \(K\) be a field, let \(n\) be a natural number, and let \(f,g,e\in K^{\,n}\). If \(f\cdot e=1\), then
\[
\bigl(\forall l,\ f\cdot l=0\Rightarrow g\cdot l=0\bigr)
\ \text{and}\ 
g\cdot e=1
\iff
g=f.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.FourierCommutesHeckeScalar -->
**Definition 29 (Fourier commutes with a Hecke scalar).** Let \(R\) be a commutative ring, let \(M,M'\) be \(R\)-modules, let \(U,D,G\) be endomorphisms of \(M\), let \(U',D',G'\) be endomorphisms of \(M'\), let \(K:M\to M'\) be linear, and let \(c,a,a'\in R\). Assume
\[
U'\circ K=c(K\circ U),
\]
\[
D'\circ U'=a'\operatorname{id},
\qquad
U\circ D=a\operatorname{id},
\qquad
K\circ G=G'\circ K.
\]
Then
\[
a'\,(K\circ D\circ G)
=
(ca)\,(D'\circ G'\circ K),
\]
where \(K\circ D\circ G\) means first apply \(G\), then \(D\), then \(K\), and \(D'\circ G'\circ K\) means first apply \(K\), then \(G'\), then \(D'\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.FourierTransformKernelSurjective -->
**Definition 30 (Fourier-transform kernel surjectivity).** This proposition asserts the following. Let \(k\) be a finite field, let \(r\) be a natural number, and let \(\chi:k\to\mathbb C\) be a nontrivial additive character. Define the norm-sum transforms \(V\) and \(\mathcal P\) on functions \(k^r\to\mathbb C\) by
\[
(V\psi_v)(x)=\sum_{c\in k^\times}\psi_v(c^{-1}x),
\qquad
(\mathcal P\phi)(f)=\sum_{c\in k^\times}\phi(cf),
\]
and let \(\mathcal F_\chi\) be the additive Fourier transform
\[
(\mathcal F_\chi\phi)(x)=\sum_{f\in k^r,\ f\ne0}\chi(\langle f,x\rangle)\phi(f),
\]
where \(\langle f,x\rangle=\sum_{i=1}^{r} f_i x_i\) is the standard bilinear pairing on \(k^r\).
For every function \(\psi_v:k^r\to\mathbb C\) satisfying \((V\psi_v)(x)=0\) for all nonzero \(x\), there exists \(\phi:k^r\to\mathbb C\) such that \((\mathcal P\phi)(f)=0\) for all nonzero \(f\) and
\[
(\mathcal F_\chi\phi)(x)=\psi_v(x)
\qquad\text{for all }x\ne0.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.QuotientLengthEmbeddingBound -->
**Definition 31 (Quotient length embedding bound).** Let \(R\) be a ring, let \(M\) be an \(R\)-module, and let \(A,N\subseteq M\) be submodules. Then
\[
\operatorname{length}_{R}\!\left(A/(A\cap N)\right)
\le
\operatorname{length}_{R}\!\left(M/N\right).
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.Joint_coef -->
**Definition 32 (Joint coefficient inequality).** This proposition asserts that for any index set \(\iota\), finite subset \(T\subseteq\iota\), functions \(a,W:\iota\to\mathbb R\), and reals
\[
L,k,m,f,q,e,\ell,\mu_0,\mu_{\mathrm{ram}},\mu_N,E_P,E_0,E_{\mathrm{price}}\in\mathbb R.
\]
Assume
\[
0<L,\qquad 2\le k,\qquad 0\le m,\qquad 0\le f,\qquad 0<q,
\]
\[
0\le a(\tau),\qquad 4a(\tau)<q
\qquad(\tau\in T),
\]
\[
0\le W(\tau)
\qquad(\tau\in T),
\]
\[
\ell\le -\left(\sum_{\tau\in T}a(\tau)\right)L+E_P,
\]
\[
-\mu_0\le \frac{\sum_{\tau\in T}a(\tau)}{k}L+E_0,
\]
\[
\mu_0-\mu_{\mathrm{ram}}\le f,
\]
and
\[
\mu_{\mathrm{ram}}-\mu_N+2eL
\le
\left(\sum_{\tau\in T}m\left(\frac{a(\tau)}k+3W(\tau)+k\right)\left(1+\frac{2f}{q}\right)\right)L
+E_{\mathrm{price}}.
\]
Then
\[
\begin{aligned}
&\ell-\mu_N+2eL
\\
&\qquad\le
-\left(1-\frac{m+1}{k}\right)
\left(\sum_{\tau\in T}a(\tau)\right)L
\\
&\qquad\qquad
+
\left(\sum_{\tau\in T}
\left[
m(3W(\tau)+k)\left(1+\frac{2f}{q}\right)
+
\frac{m f}{2k}
\right]\right)L
+
(E_P+E_0+f+E_{\mathrm{price}}).
\end{aligned}
\]
