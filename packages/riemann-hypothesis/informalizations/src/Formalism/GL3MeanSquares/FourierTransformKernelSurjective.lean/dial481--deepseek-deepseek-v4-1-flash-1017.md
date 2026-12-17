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
**Definition 1 (Zero-sum lattice spanning).** This proposition asserts that for every natural number \(N_1\), the integer vectors \(v\in\mathbb Z^{N_1+1}\) whose coordinates sum to zero are spanned by the \(N_1\) vectors \(e_i-e_{N_1+1}\), \(i=1,\dots,N_1\), with the explicit representation
\[
v=\sum_{i=1}^{N_1} v_i\,(e_i-e_{N_1+1}).
\]
Moreover, the Gram matrix of these spanning vectors with respect to the rational dot product has determinant \(N_1+1\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.SlopeTensorProductAdditive -->
**Definition 2 (Slope additivity under tensor products).** This proposition asserts that for finite nonempty index sets \(I_2,J_2\), and real matrices \(A_2\) on \(I_2\times I_2\) and \(B_2\) on \(J_2\times J_2\) with positive determinants, the slope of the Kronecker product is additive:
\[
-\frac{\log\det(A_2\otimes B_2)}{|I_2|\,|J_2|}
=
-\frac{\log\det A_2}{|I_2|}
-
\frac{\log\det B_2}{|J_2|}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.LemmaB'_avg -->
**Definition 3 (Symmetrized coordinate average).** Let \(k_3,n_3\) be natural numbers, let \(S_3\) be a finite set of \(k_3\)-tuples of natural numbers, and let \(m_3\) be a multiplicity function on those tuples. Assume both \(S_3\) and \(m_3\) are invariant under permuting the coordinates, and assume every \(w\in S_3\) satisfies \(\sum_i w_i=n_3\). Then for every coordinate \(j\),
\[
k_3\sum_{w\in S_3} m_3(w)\,w_j
=
n_3\sum_{w\in S_3} m_3(w).
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.LemmaB'_twist -->
**Definition 4 (Twist estimate).** Let \(k_4\) be a natural number, let \(\lambda:\{0,\dots,k_4+1\}\to\mathbb Q\), and let \(a_4,W_4,b_4\in\mathbb Q\). If \(\lambda_0=a_4\), \(|\lambda_i|\le W_4\) for every \(i\ne0\), and \(\lambda_{k_4+1}=-b_4\), then
\[
\frac{\sum_{i=0}^{k_4+1}(\lambda_i+b_4)}{k_4+2}
\le
\frac{a_4}{k_4+2}+2W_4.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.compF -->
**Definition 5 (Modular row combination).** Let \(q_5,n_5,n'_5\) be natural numbers, let \(g_5\in(\mathbb Z/q_5\mathbb Z)^{n'_5}\) be a row vector, and let \(X_5\) be an \(n'_5\times n_5\) integer matrix. The modular row combination \(C_{g_5}(X_5)\in(\mathbb Z/q_5\mathbb Z)^{n_5}\) is defined by
\[
C_{g_5}(X_5)_j=\sum_{i=1}^{n'_5} g_{5,i}\,X_{5,ij}
\pmod{q_5},
\qquad j=1,\dots,n_5.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.SupportCosetStructure -->
**Definition 6 (Coset structure of supports).** Let \(q_6\) be prime, let \(n_6,n'_6\) be natural numbers, let \(g_6\in(\mathbb Z/q_6\mathbb Z)^{n'_6}\) be nonzero, and let \(f_6\in(\mathbb Z/q_6\mathbb Z)^{n_6}\). There exists an integer matrix \(X_{6,0}\) of size \(n'_6\times n_6\) such that, for every integer matrix \(X_6\) of the same size,
\[
C_{g_6}(X_6)=f_6
\iff
C_{g_6}(X_6-X_{6,0})=0.
\]
Also \(C_{g_6}(q_6X_{6,0})=0\). Moreover, whenever \(C_{g_6}(X_6)=f_6\) and \(l_6\in\mathbb Z^{n_6}\) satisfies
\[
\sum_j f_{6,j}l_{6,j}=0\pmod{q_6},
\]
one has
\[
\sum_i g_{6,i}\,(X_6 l_6)_i=0\pmod{q_6}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.LinearFormIntegralityOnSupport -->
**Definition 7 (Integrality on the support).** Let \(q_7\) be prime, let \(n_7,n'_7\) be natural numbers, let \(g_7\in(\mathbb Z/q_7\mathbb Z)^{n'_7}\), and let \(f_7\in(\mathbb Z/q_7\mathbb Z)^{n_7}\). Put
\[
K_{g_7}=\left\{\mu\in\mathbb Z^{n'_7}:\sum_i g_{7,i}\mu_i=0\pmod{q_7}\right\}.
\]
For every integer matrix \(X_7\) with \(C_{g_7}(X_7)=f_7\), every integer vector \(l_7\) with \(\sum_j f_{7,j}l_{7,j}=0\pmod{q_7}\), and every rational vector \(\eta_7\) such that \(\sum_i \eta_{7,i}\mu_i\in\mathbb Z\) for all \(\mu\in K_{g_7}\), one has
\[
\sum_i \eta_{7,i}(X_7 l_7)_i\in\mathbb Z.
\]
Conversely, if \(2\le n_7\), \(g_7\ne0\), and \(f_7\ne0\), then there exist an integer matrix \(X_7\), an integer vector \(l_7\), and a rational vector \(\eta_7\) satisfying the same two conditions on \(l_7\) and \(\eta_7\), but with
\[
\sum_i \eta_{7,i}(X_7 l_7)_i\notin\mathbb Z.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.ExponentLossPerEmbedding -->
**Definition 8 (Exponent loss per embedding).** This proposition asserts that for any index set \(\iota_8\), finite subset \(\Psi_8\subseteq\iota_8\), predicate \(\mathsf P_8\) on \(\iota_8\), functions \(W_8,\nu_8:\iota_8\to\mathbb R\), and reals \(C_8,N_8,t_8\in\mathbb R\), if \(W_8(\tau)\ge0\) for \(\tau\in\Psi_8\), \(0\le t_8\le N_8\), and \(\nu_8(\tau)\le 2W_8(\tau)+t_8\) whenever \(\tau\in\Psi_8\) and \(\mathsf P_8(\tau)\) holds, then
\[
\sum_{\tau\in\Psi_8}\left(2W_8(\tau)+C_8N_8+
\begin{cases}
\nu_8(\tau),&\mathsf P_8(\tau),\\
0,&\neg\mathsf P_8(\tau),
\end{cases}\right)
\le
4\sum_{\tau\in\Psi_8}W_8(\tau)+(C_8+1)|\Psi_8|N_8.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.IndicatorKernelSum -->
**Definition 9 (Indicator kernel-sum identity).** Let \(q_9\) be prime, let \(n_9,n'_9\) be natural numbers, let \(g_9\in\mathbb Z^{n'_9}\), and let \(a_9\in\mathbb Z^{n_9}\) have nonzero reduction modulo \(q_9\). Let \(X_9\) be a rational \(n'_9\times n_9\) matrix, and put \(e_9=a_9/q_9\). Let \(\mathcal I_9(X_9)\) mean that all entries of \(X_9\) are integers. Let \(\mathcal R_9\) be the condition that \(\mathcal I_9(X_9)\) holds and there exists \(z\in\mathbb Z\) with
\[
\sum_i g_{9,i}(X_9 a_9)_i=z
\quad\text{and}\quad
z\equiv1\pmod{q_9}.
\]
For \(x\in(\mathbb Z/q_9\mathbb Z)^{n'_9}\), let \(\mathcal U_9(x)\) mean:
1. \(\sum_i \overline{g_{9,i}}x_i=1\) in \(\mathbb Z/q_9\mathbb Z\);
2. \(\mathcal I_9(X_9)\);
3. for every \(i\), \((X_9 e_9)_i-\widehat{x_i}/q_9\in\mathbb Z\), where \(\widehat{x_i}\in\{0,\dots,q_9-1\}\) represents \(x_i\);
4. for every integer vector \(l\in\mathbb Z^{n_9}\) and integer \(c\in\mathbb Z\), there exist an integer vector \(\mu\in\mathbb Z^{n'_9}\) and an integer \(d\in\mathbb Z\) such that, for every \(i\),
\[
(X_9(l+c e_9))_i=\mu_i+d\,\widehat{x_i}/q_9.
\]
For \(f\in(\mathbb Z/q_9\mathbb Z)^{n_9}\), let \(\mathcal K_9(f)\) mean:
1. \(\sum_j f_j\overline{a_{9,j}}=1\) in \(\mathbb Z/q_9\mathbb Z\);
2. \(\mathcal I_9(X_9)\);
3. for every \(j\), there exists \(z\in\mathbb Z\) with
\[
\sum_i g_{9,i}X_{9,ij}=z
\quad\text{and}\quad
z\equiv f_j\pmod{q_9}.
\]
Then
\[
|\{x:\mathcal U_9(x)\}|=|\{f:\mathcal K_9(f)\}|.
\]
If \(\mathcal R_9\) holds, the second set has cardinality one; if \(\mathcal R_9\) fails, it has cardinality zero.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.NonintegralMatrixPreservesThirdOverlattice -->
**Definition 10 (Nonintegral matrix preserving a third-overlattice condition).** Let
\[
X_{10}=\begin{pmatrix}1&1/3\end{pmatrix},
\qquad
e_{10}=\begin{pmatrix}1/3\\0\end{pmatrix}.
\]
Then for every integer vector \(l_{10}\in\mathbb Z^2\) and integer \(c_{10}\), there exist \(\mu_{10}\in\mathbb Z\) and \(d_{10}\in\mathbb Z\) such that
\[
X_{10}(l_{10}+c_{10}e_{10})=\mu_{10}+d_{10}/3.
\]
Also \(X_{10}e_{10}-1/3\in\mathbb Z\). Finally, \(X_{10}\) is not an integer matrix.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.SupportVolumeIndex -->
**Definition 11 (Support volume index).** Let \(q_{11}\) be prime, and let \(n_{11},n'_{11}\) be natural numbers. For every nonzero \(a_{11}\in(\mathbb Z/q_{11}\mathbb Z)^{n_{11}}\),
\[
|\{X_{11}\in\operatorname{Mat}_{n'_{11}\times n_{11}}(\mathbb Z/q_{11}\mathbb Z):X_{11}a_{11}=0\}|\cdot q_{11}^{n'_{11}}
=
q_{11}^{n'_{11}n_{11}}.
\]
For every nonzero \(g_{11}\in(\mathbb Z/q_{11}\mathbb Z)^{n'_{11}}\),
\[
|\{X_{11}\in\operatorname{Mat}_{n'_{11}\times n_{11}}(\mathbb Z/q_{11}\mathbb Z):g_{11}^{\mathsf T}X_{11}=0\}|\cdot q_{11}^{n_{11}}
=
q_{11}^{n'_{11}n_{11}}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.OddHalfShiftSignDichotomyBound -->
**Definition 12 (Odd half-shift sign dichotomy).** Let \(t_{12}\) be a nonnegative odd integer, let \(\varepsilon_{12}\in\{1,-1\}\), and let \(\nu_{12},W_{12},C_{12},N_{12}\in\mathbb R\). If
\[
|\nu_{12}|\le 2W_{12}+C_{12}N_{12},
\]
then with
\[
A_{12}=\frac{t_{12}+1}{2}+\varepsilon_{12}\frac{t_{12}+1}{2}
\]
one has \(A_{12}\in\{0,t_{12}+1\}\) and
\[
|A_{12}+\nu_{12}|\le t_{12}+1+2W_{12}+C_{12}N_{12}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.kerK -->
**Definition 13 (Hecke kernel pairing).** Let \(q_{13}\) be a nonzero modulus, let \(n_{13},n'_{13}\) be natural numbers, let \(w_{13}\) be a complex-valued weight on \(n'_{13}\times n_{13}\) matrices over \(\mathbb Z/q_{13}\mathbb Z\), let \(\phi_{13}\) be a complex-valued function on \((\mathbb Z/q_{13}\mathbb Z)^{n_{13}}\), and let \(g_{13}\in(\mathbb Z/q_{13}\mathbb Z)^{n'_{13}}\). Define
\[
\mathcal K_{13}(w_{13},\phi_{13})(g_{13})
=
\sum_{X_{13}} w_{13}(X_{13})\,\phi_{13}(g_{13}^{\mathsf T}X_{13}),
\]
where \((g_{13}^{\mathsf T}X_{13})_j=\sum_i g_{13,i}X_{13,ij}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.HeckeKernelScalarInvariance -->
**Definition 14 (Scalar invariance of the Hecke kernel).** In the setting of Definition 13, for every unit \(c_{14}\in(\mathbb Z/q_{13}\mathbb Z)^\times\) and every \(g_{13}\),
\[
\mathcal K_{13}(w_{13},\phi_{13}(c_{14}\cdot-))(g_{13})
=
\mathcal K_{13}(w_{13},\phi_{13})(c_{14}g_{13}).
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.chainK -->
**Definition 15 (Iterated chain).** Let \(R_{15}\) be a commutative ring, let \(M_{15,j}\) be \(R_{15}\)-modules for \(j\ge0\), and let \(K_{15,j}:M_{15,j}\to M_{15,j+1}\) be linear maps. Define \(C_{15,j}:M_{15,0}\to M_{15,j}\) recursively by
\[
C_{15,0}=\operatorname{id},
\qquad
C_{15,j+1}=K_{15,j}\circ C_{15,j}.
\]
Thus \(C_{15,j}\) applies \(K_{15,0},K_{15,1},\dots,K_{15,j-1}\) in order.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.chainUK -->
**Definition 16 (Iterated chain with endomorphisms).** With the same module chain, let \(U_{16,j}\) be endomorphisms of \(M_{15,j}\) and let \(K_{16,j}:M_{15,j}\to M_{15,j+1}\) be linear maps. Define \(D_{16,j}:M_{15,0}\to M_{15,j}\) recursively by
\[
D_{16,0}=\operatorname{id},
\qquad
D_{16,j+1}=U_{16,j+1}\circ K_{16,j}\circ D_{16,j}.
\]
Thus \(D_{16,j+1}\) applies \(D_{16,j}\), then \(K_{16,j}\), then \(U_{16,j+1}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.HeckeProductCommutation -->
**Definition 17 (Hecke product commutation).** Let \(R_{17}\) be a commutative ring, let \(M_{17,j}\) be \(R_{17}\)-modules, let \(U_{17,j}\) be endomorphisms of \(M_{17,j}\), let \(K_{17,j}:M_{17,j}\to M_{17,j+1}\) be linear maps, and let \(c_{17,j}\in R_{17}^\times\). Assume that for every \(j\),
\[
U_{17,j+1}\circ K_{17,j}=c_{17,j}\,(K_{17,j}\circ U_{17,j}).
\]
Then for every \(m\),
\[
C_{17,m}\circ U_{17,0}^{\,m}
=
\left(\prod_{j=0}^{m-1} c_{17,j}^{-(m-j)}\right)D_{17,m},
\]
where \(C_{17,m}\) and \(D_{17,m}\) are the chains of Definitions 15 and 16.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.LengthQuotientPowerInjective -->
**Definition 18 (Length quotient for powers of an injective endomorphism).** Let \(R_{18}\) be a commutative ring, let \(M_{18}\) be an \(R_{18}\)-module, and let \(U_{18}\) be an injective endomorphism of \(M_{18}\). For every natural number \(m\),
\[
\operatorname{length}_{R_{18}}\!\left(M_{18}/U_{18}^{\,m}M_{18}\right)
=
m\,\operatorname{length}_{R_{18}}\!\left(M_{18}/U_{18}M_{18}\right).
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.LengthQuotientTwistFormula -->
**Definition 19 (Length quotient for an iterated twist).** Let \(R_{19}\) be a commutative ring, let \(M_{19}\) be an \(R_{19}\)-module, and let \(T_{19}\in R_{19}\). Assume multiplication by \(T_{19}\) on \(M_{19}\) is injective. For every submodule \(N_{19}\subseteq M_{19}\) and every natural number \(c_{19}\),
\[
\operatorname{length}_{R_{19}}\!\left(M_{19}/T_{19}^{c_{19}}N_{19}\right)
=
\operatorname{length}_{R_{19}}\!\left(M_{19}/N_{19}\right)
+
c_{19}\,\operatorname{length}_{R_{19}}\!\left(N_{19}/T_{19}N_{19}\right),
\]
where \(T_{19}^{c_{19}}N_{19}\) and \(T_{19}N_{19}\) are the images under multiplication by the indicated scalar.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.ConsecutiveRatioPowerBound -->
**Definition 20 (Consecutive ratio power bound).** Let \(q_{20},f_{20},N_{20}\) be natural numbers. If \(2\le N_{20}\), \(1\le f_{20}\), and \(2f_{20}N_{20}+1<q_{20}\), then
\[
\left(\frac{q_{20}-1}{q_{20}-2}\right)^{f_{20}}
\le
1+\frac{2f_{20}}{q_{20}}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.ExponentTotalBound -->
**Definition 21 (Exponent total bound).** This proposition asserts that for any index set \(\iota_{21}\), finite subsets \(\Psi_{21},TT_{21},VV_{21}\subseteq\iota_{21}\) with \(VV_{21}\subseteq TT_{21}\), functions \(W_{21},bp_{21}:\iota_{21}\to\mathbb R\), and reals \(m_{21},t_{21},f_{21},N_{21},C_{21,1},C_{21,2},e_{21,1}\in\mathbb R\), if
\[
1\le m_{21},\quad 0\le t_{21},\quad t_{21}+1\le N_{21},\quad 0\le f_{21},
\]
\[
0\le C_{21,1},\quad 0\le C_{21,2},
\]
\(W_{21}(\tau)\ge0\) for \(\tau\in\Psi_{21}\), \(bp_{21}(\tau)\ge0\) for \(\tau\in TT_{21}\), \(W_{21}(\tau)\le2bp_{21}(\tau)\) for \(\tau\in VV_{21}\), and
\[
e_{21,1}\le4\sum_{\tau\in\Psi_{21}}W_{21}(\tau)+C_{21,1}f_{21}N_{21}.
\]
Then
\[
\begin{aligned}
&m_{21}e_{21,1}
+
\left(\sum_{\tau\in VV_{21}}(t_{21}+1+2W_{21}(\tau)+C_{21,2}N_{21})\right)
\frac{m_{21}(m_{21}+1)}2
\\
&\qquad\le
(C_{21,1}+C_{21,2}+9)m_{21}
\left(
\sum_{\tau\in\Psi_{21}}W_{21}(\tau)
+
f_{21}m_{21}N_{21}
+
m_{21}\sum_{\tau\in TT_{21}}(bp_{21}(\tau)+N_{21})
\right).
\end{aligned}
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.KroneckerRootOfUnity -->
**Definition 22 (Kronecker root-of-unity statement).** Let \(K_{22}\) be a number field and let \(\alpha_{22}\in K_{22}\) be a nonzero algebraic integer. Assume that \(|\sigma(\alpha_{22})|\le1\) for every complex embedding \(\sigma\) of \(K_{22}\), and that every root of unity in \(K_{22}\) is \(1\) or \(-1\). Then \(\alpha_{22}=1\) or \(\alpha_{22}=-1\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.InterlacingDegreeDifference -->
**Definition 23 (Interlacing degree difference).** Let \(n_{23}\) be a natural number, let \(\lambda_{23}:\{0,\dots,n_{23}\}\to\mathbb Z\), and let \(\sigma_{23}:\{0,\dots,n_{23}-1\}\to\mathbb Z\). Assume
\[
\sigma_{23,i}\le\lambda_{23,i},
\qquad
\lambda_{23,i+1}\le\sigma_{23,i}
\qquad (i=0,\dots,n_{23}-1).
\]
Set
\[
D_{23}=\sum_{i=0}^{n_{23}}\lambda_{23,i}-\sum_{i=0}^{n_{23}-1}\sigma_{23,i}.
\]
Then
\[
D_{23}\le\lambda_{23,0},
\qquad
\lambda_{23,n_{23}}\le D_{23}.
\]
If \(n_{23}>0\), \(W_{23}\in\mathbb Z\), \(\sigma_{23,0}\le W_{23}\), and \(-W_{23}\le\lambda_{23,n_{23}}\), then
\[
\lambda_{23,0}-2W_{23}\le D_{23}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.Uc -->
**Definition 24 (Auxiliary submodule \(U_c\)).** Let \(K_{24}\) be a field, let \(f_{24}:K_{24}^{\,n}\to K_{24}\) be a linear functional, let \(e_{24}\in K_{24}^{\,n}\), and let \(c_{24}\in K_{24}\). Define \(U_{24}(f_{24},e_{24},c_{24})\subseteq K_{24}^{\,n}\times K_{24}\) by
\[
U_{24}(f_{24},e_{24},c_{24})
=
\{(l,0):f_{24}(l)=0\}
+
\operatorname{span}_{K_{24}}\{(-c_{24}e_{24},1)\}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.fjCount -->
**Definition 25 (Fiber count \(fjCount\)).** Let \(K_{25}\) be a field, let \(n,g\) be natural numbers, let \(f_{25}:K_{25}^{\,n}\to K_{25}\) be a linear functional, let \(e_{25}\in K_{25}^{\,n}\), let \(x'_{25}:K_{25}^{\,n}\times K_{25}\to K_{25}^{\,n+g}\) be a linear map, and let \(c_{25}\in K_{25}\). Let \(N_{25}(f_{25},e_{25},x'_{25},c_{25})\in\mathbb N\) be the natural-number cardinality (defined to be \(0\) when the solution set is infinite) of the set of vectors \(g_{25}\in K_{25}^{\,n+g}\) such that
\[
g_{25}\cdot x'_{25}(l,0)=0\quad\text{for all }l\in\ker f_{25},
\]
\[
g_{25}\cdot x'_{25}(e_{25},0)=1,
\qquad
g_{25}\cdot x'_{25}(0,1)=c_{25},
\]
where the dot product is the standard bilinear pairing on \(K_{25}^{\,n+g}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.KernelDimensionCount -->
**Definition 26 (Kernel dimension count).** Let \(K_{26}\) be a finite field, let \(n,g\) be natural numbers with \(g\ge1\), let \(f_{26}:K_{26}^{\,n}\to K_{26}\) be a linear functional, let \(e_{26}\in K_{26}^{\,n}\) satisfy \(f_{26}(e_{26})=1\), let \(x'_{26}:K_{26}^{\,n}\times K_{26}\to K_{26}^{\,n+g}\) be a linear map, and let \(c_{26}\in K_{26}\). With \(U_{26}=U_{24}(f_{26},e_{26},c_{26})\) and \(N_{26}=N_{25}(f_{26},e_{26},x'_{26},c_{26})\),
\[
N_{26}\,(|K_{26}|-1)
=
|K_{26}|^{\,g+\dim_{K_{26}}(U_{26}\cap\ker x'_{26})}
-
|K_{26}|^{\,g-1+\dim_{K_{26}}(\ker x'_{26})}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.CharacterSumCancellation -->
**Definition 27 (Character-sum cancellation).** Let \(K_{27}\) be a finite field, let \(n,g\) be natural numbers with \(g\ge1\), let \(f_{27}:K_{27}^{\,n}\to K_{27}\) be a linear functional, let \(e_{27}\in K_{27}^{\,n}\) satisfy \(f_{27}(e_{27})=1\), let \(x'_{27}:K_{27}^{\,n}\times K_{27}\to K_{27}^{\,n+g}\) be a linear map, and let \(\chi_{27}:K_{27}\to\mathbb C\) be a nontrivial additive character. Then
\[
\sum_{c\in K_{27}}\chi_{27}(c)\,N_{25}(f_{27},e_{27},x'_{27},c)
=
|K_{27}|^g
\sum_{e'\in K_{27}^{\,n}}\chi_{27}(f_{27}(e'))\,
\mathbf 1_{\{x'_{27}(-e',1)=0\}}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.PrimitiveOrbitFunctionalUnique -->
**Definition 28 (Uniqueness of primitive orbit functional).** Let \(K_{28}\) be a field, let \(n\) be a natural number, and let \(f_{28},g_{28},e_{28}\in K_{28}^{\,n}\). If \(f_{28}\cdot e_{28}=1\), then
\[
\bigl(\forall l,\ f_{28}\cdot l=0\Rightarrow g_{28}\cdot l=0\bigr)
\ \text{and}\ 
g_{28}\cdot e_{28}=1
\iff
g_{28}=f_{28}.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.FourierCommutesHeckeScalar -->
**Definition 29 (Fourier commutes with a Hecke scalar).** Let \(R_{29}\) be a commutative ring, let \(M_{29},M'_{29}\) be \(R_{29}\)-modules, let \(U_{29},D_{29},G_{29}\) be endomorphisms of \(M_{29}\), let \(U'_{29},D'_{29},G'_{29}\) be endomorphisms of \(M'_{29}\), let \(K_{29}:M_{29}\to M'_{29}\) be linear, and let \(c_{29},a_{29},a'_{29}\in R_{29}\). Assume
\[
U'_{29}\circ K_{29}=c_{29}(K_{29}\circ U_{29}),
\]
\[
D'_{29}\circ U'_{29}=a'_{29}\operatorname{id},
\qquad
U_{29}\circ D_{29}=a_{29}\operatorname{id},
\qquad
K_{29}\circ G_{29}=G'_{29}\circ K_{29}.
\]
Then
\[
a'_{29}\,(K_{29}\circ D_{29}\circ G_{29})
=
(c_{29}a_{29})\,(D'_{29}\circ G'_{29}\circ K_{29}),
\]
where \(K_{29}\circ D_{29}\circ G_{29}\) means first apply \(G_{29}\), then \(D_{29}\), then \(K_{29}\), and \(D'_{29}\circ G'_{29}\circ K_{29}\) means first apply \(K_{29}\), then \(G'_{29}\), then \(D'_{29}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.FourierTransformKernelSurjective -->
**Definition 30 (Fourier-transform kernel surjectivity).** This proposition asserts the following. Let \(k\) be a finite field, let \(r\) be a natural number, and let \(\chi:k\to\mathbb C\) be a nontrivial additive character. Define the norm-sum transforms \(V\) and \(\mathcal P\) on functions \(k^r\to\mathbb C\) by
\[
(V\psi_v)(x)=\sum_{c\in k^\times}\psi_v(c^{-1}x),
\qquad
(\mathcal P\phi)(f)=\sum_{c\in k^\times}\phi(cf),
\]
and let \(\mathcal F_\chi\) be the additive Fourier transform
\[
(\mathcal F_\chi\phi)(x)=\sum_{f\in k^r,\ f\ne0}\chi(\langle f,x\rangle)\phi(f).
\]
For every function \(\psi_v:k^r\to\mathbb C\) satisfying \((V\psi_v)(x)=0\) for all nonzero \(x\), there exists \(\phi:k^r\to\mathbb C\) such that \((\mathcal P\phi)(f)=0\) for all nonzero \(f\) and
\[
(\mathcal F_\chi\phi)(x)=\psi_v(x)
\qquad\text{for all }x\ne0.
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.QuotientLengthEmbeddingBound -->
**Definition 31 (Quotient length embedding bound).** Let \(R_{31}\) be a ring, let \(M_{31}\) be an \(R_{31}\)-module, and let \(A_{31},N_{31}\subseteq M_{31}\) be submodules. Then
\[
\operatorname{length}_{R_{31}}\!\left(A_{31}/(A_{31}\cap N_{31})\right)
\le
\operatorname{length}_{R_{31}}\!\left(M_{31}/N_{31}\right).
\]

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.Joint_coef -->
**Definition 32 (Joint coefficient inequality).** This proposition asserts that for any index set \(\iota_{32}\), finite subset \(TT_{32}\subseteq\iota_{32}\), functions \(a_{32},W_{32}:\iota_{32}\to\mathbb R\), and reals
\[
L,k,m,f,q,e,\ell,\mu_0,\mu_{\mathrm{ram}},\mu_N,E_P,E_0,E_{\mathrm{price}}\in\mathbb R.
\]
Assume
\[
0<L,\qquad 2\le k,\qquad 0\le m,\qquad 0\le f,\qquad 0<q,
\]
\[
0\le a_{32}(\tau),\qquad 4a_{32}(\tau)<q
\qquad(\tau\in TT_{32}),
\]
\[
0\le W_{32}(\tau)
\qquad(\tau\in TT_{32}),
\]
\[
\ell\le -\left(\sum_{\tau\in TT_{32}}a_{32}(\tau)\right)L+E_P,
\]
\[
-\mu_0\le \frac{\sum_{\tau\in TT_{32}}a_{32}(\tau)}{k}L+E_0,
\]
\[
\mu_0-\mu_{\mathrm{ram}}\le f,
\]
and
\[
\mu_{\mathrm{ram}}-\mu_N+2eL
\le
\left(\sum_{\tau\in TT_{32}}m\left(\frac{a_{32}(\tau)}k+3W_{32}(\tau)+k\right)\left(1+\frac{2f}{q}\right)\right)L
+E_{\mathrm{price}}.
\]
Then
\[
\begin{aligned}
&\ell-\mu_N+2eL
\\
&\qquad\le
-\left(1-\frac{m+1}{k}\right)
\left(\sum_{\tau\in TT_{32}}a_{32}(\tau)\right)L
\\
&\qquad\qquad
+
\left(\sum_{\tau\in TT_{32}}
\left[
m(3W_{32}(\tau)+k)\left(1+\frac{2f}{q}\right)
+
\frac{m f}{2k}
\right]\right)L
+
(E_P+E_0+f+E_{\mathrm{price}}).
\end{aligned}
\]
