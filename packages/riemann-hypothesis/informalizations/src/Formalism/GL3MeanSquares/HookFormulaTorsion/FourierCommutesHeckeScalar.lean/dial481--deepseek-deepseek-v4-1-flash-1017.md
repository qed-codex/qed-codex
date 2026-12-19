---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/FourierCommutesHeckeScalar.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module assembles elementary algebraic, lattice-theoretic, and operator-theoretic estimates used in a local-lattice analysis. The main structural results are the Fourier–Hecke scalar commutation, the Hecke product commutation, quotient-length formulas, the support coset and support-volume statements, and a Kronecker root-of-unity criterion. The remaining results are explicit sign, summation, coefficient, and determinant bounds. The central method is to translate operator intertwinings and lattice inclusions into exact sequences, quotient-length identities, and direct inequalities.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.odd_half_shift_sign_dichotomy_bound -->
**Lemma (odd half-shift sign dichotomy).** Let \(t\in\mathbb Z\) be odd and nonnegative, let \(\varepsilon\in\{1,-1\}\), and let \(v,W,C,N\in\mathbb R\) satisfy
\[
|v|\le 2W+CN.
\]
Put
\[
s=\frac{t+1}{2}+\varepsilon\frac{t+1}{2}.
\]
Then \(s=0\) or \(s=t+1\), and
\[
|s+v|\le t+1+2W+CN.
\]

Indeed, if \(\varepsilon=1\), then \(s=t+1\); if \(\varepsilon=-1\), then \(s=0\). Nonnegativity of \(t\) gives \(t+1\ge0\), and the triangle inequality together with \(|v|\le 2W+CN\) yields the displayed bound.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.exponent_loss_per_embedding -->
**Lemma (per-embedding exponent loss).** Let \(\Psi\) be a finite set, let \(\pi\) be a predicate on \(\Psi\), let \(W,\nu:\Psi\to\mathbb R\), and let \(C,N,t\in\mathbb R\). Assume that \(W(\tau)\ge0\) for all \(\tau\in\Psi\), that \(0\le t\le N\), and that
\[
\nu(\tau)\le 2W(\tau)+t
\]
whenever \(\pi(\tau)\) holds. Then
\[
\sum_{\tau\in\Psi}\Bigl(2W(\tau)+CN+\mathbf 1_{\pi(\tau)}\nu(\tau)\Bigr)
\le
4\sum_{\tau\in\Psi}W(\tau)+(C+1)|\Psi|N.
\]

For each summand, if \(\pi(\tau)\) holds, then \(\nu(\tau)\le2W(\tau)+t\le2W(\tau)+N\); if not, the summand is only \(2W(\tau)+CN\). In both cases the summand is at most \(4W(\tau)+(C+1)N\). Summing gives the claim.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.interlacing_degree_difference -->
**Lemma (interlacing degree difference).** Let \(n\ge0\), let \(\lambda(0),\dots,\lambda(n)\in\mathbb Z\), and let \(\sigma(0),\dots,\sigma(n-1)\in\mathbb Z\). Suppose that for every \(i=0,\dots,n-1\),
\[
\sigma(i)\le \lambda(i)
\qquad\text{and}\qquad
\lambda(i+1)\le \sigma(i).
\]
Then
\[
\sum_{i=0}^{n}\lambda(i)-\sum_{i=0}^{n-1}\sigma(i)\le \lambda(0),
\]
and
\[
\lambda(n)\le \sum_{i=0}^{n}\lambda(i)-\sum_{i=0}^{n-1}\sigma(i).
\]
Moreover, if \(n>0\) and \(W\in\mathbb Z\) satisfies \(\sigma(0)\le W\) and \(-W\le \lambda(n)\), then
\[
\lambda(0)-2W\le \sum_{i=0}^{n}\lambda(i)-\sum_{i=0}^{n-1}\sigma(i).
\]

The first two inequalities follow from writing the difference as
\[
\lambda(0)+\sum_{i=0}^{n-1}\bigl(\lambda(i+1)-\sigma(i)\bigr)
\]
and as
\[
\lambda(n)+\sum_{i=0}^{n-1}\bigl(\lambda(i)-\sigma(i)\bigr),
\]
using the interlacing inequalities termwise. For the last bound, the same summands \(\lambda(i)-\sigma(i)\) are nonnegative, and the single \(i=0\) term contributes at least \(\lambda(0)-\sigma(0)\). The hypotheses \(\sigma(0)\le W\) and \(\lambda(n)\ge -W\) give \(\lambda(n)-\sigma(0)\ge -2W\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.fourier_commutes_hecke_scalar -->
**Theorem (Fourier–Hecke scalar commutation).** Let \(R\) be a commutative ring, let \(M,M'\) be \(R\)-modules, let \(U,D,G\) be endomorphisms of \(M\), let \(U',D',G'\) be endomorphisms of \(M'\), let \(K:M\to M'\) be \(R\)-linear, and let \(c,a,a'\in R\). Assume
\[
U'\circ K=c\,(K\circ U),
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
(ca)\,(D'\circ G'\circ K).
\]

Starting from \(a'(KDG)\), the relation \(D'U'=a'\operatorname{id}\) rewrites it as \(D'U'KDG\). The intertwining relation \(U'K=cKU\) moves \(U\) past \(K\), and then \(UD=a\operatorname{id}\) replaces \(UD\) by \(a\). Finally \(KG=G'K\) moves \(G\) past \(K\), producing the right-hand side.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.hecke_kernel_scalar_invariance -->
**Theorem (Hecke kernel scalar invariance).** Let \(q\) be a nonzero natural number, let \(n,n'\ge0\), let \(w\) be a complex-valued function on \(n'\times n\) matrices over \(\mathbb Z/q\mathbb Z\), let \(\phi\) be a complex-valued function on \((\mathbb Z/q\mathbb Z)^{n}\), let \(c\in(\mathbb Z/q\mathbb Z)^\times\), and let \(r\in(\mathbb Z/q\mathbb Z)^{n'}\). For the kernel
\[
\mathcal K(w,\phi,r)=\sum_{X\in M_{n'\times n}(\mathbb Z/q\mathbb Z)} w(X)\sum_{f\in(\mathbb Z/q\mathbb Z)^{n}} \mathbf 1_{r X=f}\,\phi(f),
\]
one has
\[
\mathcal K\bigl(w,\; x\mapsto \phi(cx),\; r\bigr)
=
\mathcal K\bigl(w,\; \phi,\; cr\bigr).
\]

Unfolding \(\mathcal K\), the inner sum selects \(f=r X\), so the left-hand side is \(\sum_X w(X)\,\phi(c(r X))\) and the right-hand side is \(\sum_X w(X)\,\phi((c r)X)\). Linearity of vector-matrix multiplication gives \((c r)X=c(r X)\), establishing the identity.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.quotient_length_embedding_bound -->
**Lemma (quotient length embedding).** Let \(R\) be a ring, let \(M\) be an \(R\)-module, and let \(A,N\le M\) be submodules. Then
\[
\operatorname{length}_{R}\bigl(A/(A\cap N)\bigr)
\le
\operatorname{length}_{R}(M/N).
\]

The natural map
\[
A/(A\cap N)\longrightarrow M/N,
\qquad
a+(A\cap N)\longmapsto a+N,
\]
is injective: its kernel is exactly \((A\cap N)/(A\cap N)\). A module length cannot increase under an injective linear map.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.slope_kronecker_formula -->
**Theorem (additivity of tensor slope).** Let \(I,J\) be finite nonempty index sets, let \(A\) be a real \(I\times I\) matrix, and let \(B\) be a real \(J\times J\) matrix. Assume \(\det A>0\) and \(\det B>0\). Then
\[
-\frac{\log\det(A\otimes B)}{|I|\,|J|}
=
-\frac{\log\det A}{|I|}
-\frac{\log\det B}{|J|},
\]
where \(A\otimes B\) is the Kronecker product.

The determinant formula for Kronecker products gives
\[
\det(A\otimes B)=(\det A)^{|J|}(\det B)^{|I|}.
\]
The positivity assumptions make the logarithms well behaved, and additivity of the logarithm yields the displayed identity.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.primitive_orbit_functional_unique -->
**Lemma (uniqueness of primitive orbit functional).** Let \(F\) be a field, let \(n\ge0\), and let \(f,g,e\in F^{n}\) satisfy \(f\cdot e=1\). Then
\[
\Bigl(\bigl(\forall l\in F^{n},\ f\cdot l=0\Rightarrow g\cdot l=0\bigr)
\ \text{and}\ g\cdot e=1\Bigr)
\iff
g=f.
\]

If \(g=f\), the left-hand condition is immediate. Conversely, for each coordinate \(j\), set \(l=\delta_j-f_{j}e\), where \(\delta_j\) is the \(j\)-th standard basis vector. Then
\[
f\cdot l=f_{j}-f_{j}(f\cdot e)=0,
\]
so \(g\cdot l=0\). On the other hand,
\[
g\cdot l=g_{j}-f_{j}(g\cdot e)=g_{j}-f_{j},
\]
because \(g\cdot e=1\). Hence \(g_{j}=f_{j}\) for every \(j\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.length_bound_under_twist -->
**Lemma (length bound under a twist).** Let \(k\ge0\), let \(\lambda(0),\dots,\lambda(k+1)\in\mathbb Q\), and let \(a,W,b'\in\mathbb Q\). Suppose
\[
\lambda(0)=a,\qquad
|\lambda(i)|\le W\ \text{for } i\ne0,\qquad
\lambda(k+1)=-b'.
\]
Then
\[
\frac{\sum_{i=0}^{k+1}\bigl(\lambda(i)+b'\bigr)}{k+2}
\le
\frac{a}{k+2}+2W.
\]

The bound on the last entry gives \(W\ge0\) and \(b'\le W\). For every nonzero index \(i\), one has \(\lambda(i)+b'\le 2W\); the first summand is \(a+b'\le a+2W\). Summing over all \(k+2\) indices and dividing by \(k+2\) gives the claim.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.joint_coefficient_formula -->
**Lemma (joint coefficient formula).** Let \(\mathcal I\) be a type, let \(T\) be a finite set of indices, let \(\alpha,\omega:\mathcal I\to\mathbb R\), and let
\[
L,k,m,f,q,e,
\mathrm{logP},\mathrm{muM0},\mathrm{muRam},
\mathrm{muN},E_P,E_0,E_{\mathrm{price}}
\]
be real numbers. Assume
\[
L>0,\quad k\ge2,\quad m\ge0,\quad f\ge0,\quad q>0,
\]
that for every \(\tau\in T\),
\[
\alpha(\tau)\ge0,\qquad 4\alpha(\tau)<q,\qquad \omega(\tau)\ge0,
\]
and that
\[
\mathrm{logP}\le -\Bigl(\sum_{\tau\in T}\alpha(\tau)\Bigr)L+E_P,
\]
\[
-\mathrm{muM0}\le
\frac{\sum_{\tau\in T}\alpha(\tau)}{k}L+E_0,
\]
\[
\mathrm{muM0}-\mathrm{muRam}\le f,
\]
and
\[
\mathrm{muRam}-\mathrm{muN}+2eL
\le
\Bigl(\sum_{\tau\in T}
m\Bigl(\frac{\alpha(\tau)}{k}+3\omega(\tau)+k\Bigr)
\Bigl(1+\frac{2f}{q}\Bigr)\Bigr)L
+E_{\mathrm{price}}.
\]
Then
\[
\begin{aligned}
&\mathrm{logP}-\mathrm{muN}+2eL\\
&\le
-\Bigl(1-\frac{m+1}{k}\Bigr)
\Bigl(\sum_{\tau\in T}\alpha(\tau)\Bigr)L\\
&\quad+
\Bigl(\sum_{\tau\in T}
\Bigl(
m(3\omega(\tau)+k)
\Bigl(1+\frac{2f}{q}\Bigr)
+\frac{mf}{2k}
\Bigr)\Bigr)L\\
&\quad+E_P+E_0+f+E_{\mathrm{price}}.
\end{aligned}
\]

Since \(4\alpha(\tau)<q\), one has \(\alpha(\tau)/q<1/4\). Therefore
\[
m\Bigl(\frac{\alpha(\tau)}{k}+3\omega(\tau)+k\Bigr)
\Bigl(1+\frac{2f}{q}\Bigr)
\]
is bounded by
\[
\frac{m}{k}\alpha(\tau)
+
m(3\omega(\tau)+k)
\Bigl(1+\frac{2f}{q}\Bigr)
+
\frac{mf}{2k}.
\]
Summing over \(\tau\), multiplying by \(L>0\), and combining the four displayed upper bounds gives the result.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.exponent_total_bound -->
**Lemma (exponent total bound).** Let \(\mathcal I\) be a type, let \(\Psi,T,V\) be finite sets of indices with \(V\subseteq T\), let \(\omega,\beta:\mathcal I\to\mathbb R\), and let
\[
m,t,f,N,C_1,C_2,e_1\in\mathbb R.
\]
Assume
\[
1\le m,\quad 0\le t,\quad t+1\le N,\quad
0\le f,\quad 0\le C_1,\quad 0\le C_2,
\]
that \(\omega(\tau)\ge0\) for \(\tau\in\Psi\), that \(\beta(\tau)\ge0\) for \(\tau\in T\), that
\[
\omega(\tau)\le2\beta(\tau)\qquad(\tau\in V),
\]
and that
\[
e_1\le 4\sum_{\tau\in\Psi}\omega(\tau)+C_1fN.
\]
Then
\[
\begin{aligned}
&me_1
+
\Bigl(\sum_{\tau\in V}
\bigl(t+1+2\omega(\tau)+C_2N\bigr)\Bigr)
\frac{m(m+1)}{2}\\
&\le
(C_1+C_2+9)m
\Bigl(
\sum_{\tau\in\Psi}\omega(\tau)
+fmN
+m\sum_{\tau\in T}(\beta(\tau)+N)
\Bigr).
\end{aligned}
\]

The assumptions \(0\le t\) and \(t+1\le N\) give \(N\ge1\). For \(\tau\in V\),
\[
t+1+2\omega(\tau)+C_2N
\le
(C_2+4)(\beta(\tau)+N),
\]
using \(t+1\le N\) and \(\omega\le2\beta\). Summing over \(V\) and extending to \(T\) gives the bound \((C_2+4)\sum_{\tau\in T}(\beta(\tau)+N)\). Since \(m\ge1\), one has \(m(m+1)/2\le m^2\). The assumed bound on \(e_1\) and the nonnegativity hypotheses then yield the displayed inequality after expanding and collecting terms.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.consecutive_ratio_power_bound -->
**Lemma (consecutive ratio power bound).** Let \(q,f,N\in\mathbb N\). Assume \(N\ge2\), \(f\ge1\), and
\[
2fN+1<q.
\]
Then, with the left-hand side interpreted in \(\mathbb R\),
\[
\Bigl(\frac{q-1}{q-2}\Bigr)^{f}
\le
1+\frac{2f}{q}.
\]

From \(N\ge2\) and \(2fN+1<q\), one obtains \(4f+2\le q\). Put \(x=1/(q-2)\). Then \(0<x\le1/4\) and \((q-1)/(q-2)=1+x\). Bernoulli’s inequality gives
\[
(1-x)^{f}\ge1-fx.
\]
Also
\[
(1+x)^{f}(1-x)^{f}=(1-x^2)^{f}\le1.
\]
The elementary estimate
\[
1\le\Bigl(1+\frac{2f}{q}\Bigr)(1-fx)
\]
follows from \(4f+2\le q\). Multiplying these inequalities gives the claim.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.length_average_bound -->
**Lemma (length average).** Let \(k,n\in\mathbb N\), let \(S\) be a finite set of functions \(w:\{1,\dots,k\}\to\mathbb N\), and let \(\operatorname{mult}\) be a multiplicity function on all such functions. Assume that for every permutation \(\sigma\) of the \(k\) coordinates,
\[
w\circ\sigma\in S\quad(w\in S),
\qquad
\operatorname{mult}(w\circ\sigma)=\operatorname{mult}(w),
\]
and assume that every \(w\in S\) satisfies
\[
\sum_{i=1}^{k}w(i)=n.
\]
Then for every coordinate \(j\),
\[
k\sum_{w\in S}\operatorname{mult}(w)\,w(j)
=
n\sum_{w\in S}\operatorname{mult}(w).
\]

For any two coordinates \(i,j\), the transposition swapping \(i\) and \(j\) preserves both \(S\) and the multiplicity, so the weighted sums
\[
\sum_{w\in S}\operatorname{mult}(w)w(i)
\quad\text{and}\quad
\sum_{w\in S}\operatorname{mult}(w)w(j)
\]
are equal. Summing over \(i\) gives \(k\) times the \(j\)-sum on the left, while the coordinate-sum hypothesis gives \(n\) times the total multiplicity on the right.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.commuting_operators -->
**Theorem (Hecke product commutation).** Let \(R\) be a commutative ring, let \(M_{j}\) be \(R\)-modules for \(j\ge0\), let \(U_{j}\) be endomorphisms of \(M_{j}\), let \(K_{j}:M_{j}\to M_{j+1}\) be linear, and let \(c_{j}\in R^\times\). Assume that for every \(j\),
\[
U_{j+1}\circ K_{j}
=
c_{j}\,(K_{j}\circ U_{j}).
\]
For \(m\ge0\), define
\[
K^{(m)}=K_{m-1}\circ\cdots\circ K_{0}
\]
with \(K^{(0)}=\operatorname{id}\), and define
\[
\widetilde K^{(m)}
=
U_{m}\circ K_{m-1}\circ U_{m-1}\circ\cdots\circ U_{1}\circ K_{0}
\]
for \(m\ge1\), with \(\widetilde K^{(0)}=\operatorname{id}\). Then
\[
K^{(m)}\circ U_{0}^{\,m}
=
\Bigl(\prod_{j=0}^{m-1}c_{j}^{-(m-j)}\Bigr)\widetilde K^{(m)},
\]
with the empty product equal to \(1\).

The unit hypothesis on each \(c_{j}\) allows inversion and gives
\[
K_{j}\circ U_{j}^{p}
=
c_{j}^{-p}\,U_{j+1}^{p}\circ K_{j}
\]
for every \(p\ge0\). Pushing \(U_{0}^{m}\) from right to left along \(K_{m-1}\circ\cdots\circ K_{0}\) and leaving one factor of \(U_{j+1}\) immediately to the left of \(K_{j}\) at each step, we apply \(K_{j}\circ U_{j}^{p}=c_{j}^{-p}\,U_{j+1}^{p}\circ K_{j}\) at stage \(j\) with \(p=m-j\) (which decreases by one at each subsequent stage). Formally, induction on \(m\) proves for all \(p\ge0\) that
\[
K^{(m)}\circ U_{0}^{\,m+p}
=
\Bigl(\prod_{j=0}^{m-1}c_{j}^{-(m-j+p)}\Bigr)\bigl(U_{m}^{p}\circ\widetilde K^{(m)}\bigr),
\]
and setting \(p=0\) yields the claimed identity.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.coset_decomposition -->
**Theorem (support coset structure).** Let \(q\) be prime, let \(n,n'\ge0\), let \(r\in\mathbb F_{q}^{n'}\) be nonzero, and let \(f\in\mathbb F_{q}^{n}\). For an integer matrix \(X\in M_{n'\times n}(\mathbb Z)\), write \(\operatorname{row}(r,X)\in\mathbb F_{q}^{n}\) for the row product
\[
\operatorname{row}(r,X)_j
=
\sum_{i=1}^{n'}r_{i}(X_{ij}\bmod q).
\]
Then there exists \(X_0\in M_{n'\times n}(\mathbb Z)\) such that:
1. for every integer matrix \(X\),
\[
\operatorname{row}(r,X)=f
\iff
\operatorname{row}(r,X-X_0)=0;
\]
2. \(\operatorname{row}(r,qX_0)=0\);
3. if \(\operatorname{row}(r,X)=f\) and \(l\in\mathbb Z^{n}\) satisfies
\[
\sum_{j=1}^{n}f_{j}(l_j\bmod q)=0,
\]
then
\[
\sum_{i=1}^{n'}r_{i}\bigl((Xl)_i\bmod q\bigr)=0.
\]

Choose an index \(i_0\) with \(r_{i_0}\ne0\). Let the \(i_0\)-th row of \(X_0\) be \(f_{j}/r_{i_0}\) in \(\mathbb F_{q}\), represented by an integer, and let all other rows be zero. Then \(\operatorname{row}(r,X_0)=f\), and linearity gives the coset description in (1). Since \(q=0\) in \(\mathbb F_{q}\), (2) follows. For (3), the identity
\[
\sum_i r_{i}(Xl)_i
=
\sum_j \operatorname{row}(r,X)_j\,l_j
=
\sum_j f_{j}l_j
\]
holds in \(\mathbb F_{q}\), so the assumption on \(l\) gives the vanishing.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.sum_zero_lattice_spanning -->
**Theorem (sum-zero lattice spanning and Gram determinant).** For every \(n\ge0\), the following hold.
1. Every integer vector \(v\in\mathbb Z^{n+1}\) with \(\sum_{i=0}^{n}v_i=0\) satisfies
\[
v=
\sum_{i=0}^{n-1}v_i\bigl(e_i-e_{n}\bigr),
\]
where \(e_i\) are the standard basis vectors of \(\mathbb Z^{n+1}\).
2. Let \(b_i=e_i-e_{n}\in\mathbb Q^{n+1}\) for \(i=0,\dots,n-1\). Then
\[
\det\bigl(b_i\cdot b_j\bigr)_{0\le i,j<n}
=
n+1.
\]

For the first part, compare coordinates: for \(i<n\), the coefficient of \(e_i\) is \(v_i\), while the last coordinate is \(-\sum_{i<n}v_i\), which equals \(v_{n}\) because the total sum is zero. For the second part, the Gram matrix has diagonal entries \(2\) and off-diagonal entries \(1\), so it equals \(I+\mathbf 1\mathbf 1^{T}\). The determinant lemma
\[
\det(I+uv^{T})=1+v^{T}u
\]
applied to \(u=v=\mathbf 1\) gives determinant \(1+n\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.length_quotient_power_injective -->
**Theorem (quotient length under powers).** Let \(R\) be a commutative ring, let \(M\) be an \(R\)-module, and let \(U:M\to M\) be an injective linear endomorphism. For every \(m\ge0\),
\[
\operatorname{length}_{R}\bigl(M/U^{m}(M)\bigr)
=
m\operatorname{length}_{R}\bigl(M/U(M)\bigr).
\]

Induct on \(m\). The case \(m=0\) is immediate because \(U^0=\operatorname{id}\), so the quotient is zero and has length \(0\). For the induction step, since \(U\) maps \(U^{m}M\) into \(U^{m+1}M\) and \(U^{m+1}M\subseteq UM\subseteq M\), we obtain a sequence of \(R\)-linear maps
\[
0\longrightarrow M/U^{m}M
\xrightarrow{\;U\;} M/U^{m+1}M
\longrightarrow M/UM\longrightarrow 0,
\]
where the first map is induced by \(U\) and the second is the canonical projection induced by the identity. The first map is injective because \(U(x)=U^{m+1}(y)=U(U^{m}(y))\) implies \(x=U^{m}(y)\) by injectivity of \(U\). The second map is surjective, and its kernel is \(UM/U^{m+1}M\), which coincides with the image of the first map. By additivity of module length on short exact sequences,
\[
\operatorname{length}_{R}\bigl(M/U^{m+1}M\bigr)
=
\operatorname{length}_{R}\bigl(M/U^{m}M\bigr)
+
\operatorname{length}_{R}\bigl(M/UM\bigr),
\]
and the induction hypothesis gives \((m+1)\operatorname{length}_{R}(M/UM)\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.length_quotient_twist_formula -->
**Theorem (quotient length under a twist).** Let \(R\) be a commutative ring, let \(M\) be an \(R\)-module, and let \(T\in R\) be such that multiplication by \(T\) on \(M\) is injective. Let \(N\le M\) be a submodule and let \(c\ge0\). Then
\[
\operatorname{length}_{R}\bigl(M/T^{c}N\bigr)
=
\operatorname{length}_{R}(M/N)
+
c\operatorname{length}_{R}\bigl(N/TN\bigr),
\]
where \(T^{c}N\) denotes the image of \(N\) under multiplication by \(T^{c}\).

Multiplication by \(T\) is injective on \(N\) because it is injective on \(M\). Applying the quotient-power formula to the endomorphism of \(N\) given by multiplication by \(T\) gives
\[
\operatorname{length}_{R}\bigl(N/T^{c}N\bigr)
=
c\operatorname{length}_{R}\bigl(N/TN\bigr).
\]
The exact sequence
\[
0\to N/T^{c}N
\to M/T^{c}N
\to M/N\to0
\]
then yields the displayed additivity.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.linear_form_integrality_on_support -->
**Theorem (linear-form integrality on the support).** Let \(q\) be prime, let \(n,n'\ge0\), let \(r\in\mathbb F_{q}^{n'}\), and let \(f\in\mathbb F_{q}^{n}\). For an integer matrix \(X\), write \(\operatorname{row}(r,X)\) as in the support coset statement.
1. Suppose \(X\in M_{n'\times n}(\mathbb Z)\) satisfies \(\operatorname{row}(r,X)=f\). Let \(l\in\mathbb Z^{n}\) satisfy
\[
\sum_{j=1}^{n}f_{j}(l_j\bmod q)=0.
\]
If \(\eta\in\mathbb Q^{n'}\) is integral on the lattice kernel of \(r\), meaning
\[
\sum_{i=1}^{n'}\eta_i\mu_i\in\mathbb Z
\]
for every \(\mu\in\mathbb Z^{n'}\) with \(\sum_i r_{i}(\mu_i\bmod q)=0\), then
\[
\sum_{i=1}^{n'}\eta_i (Xl)_i\in\mathbb Z.
\]
2. If \(n\ge2\), \(r\ne0\), and \(f\ne0\), then there exist \(X\in M_{n'\times n}(\mathbb Z)\), \(l\in\mathbb Z^{n}\), and \(\eta\in\mathbb Q^{n'}\) such that
\[
\sum_j f_{j}(l_j\bmod q)=0,
\]
such that \(\eta\) is integral on the lattice kernel of \(r\), and such that
\[
\sum_i\eta_i (Xl)_i\notin\mathbb Z.
\]

For the first part, the identity
\[
\sum_i r_{i}(Xl)_i
=
\sum_j \operatorname{row}(r,X)_j\,l_j
=
\sum_j f_{j}l_j
\]
shows that \(Xl\) lies in the integer kernel of \(r\). Hence the integrality hypothesis on \(\eta\) applies. For the second part, choose \(i_0\) with \(r_{i_0}\ne0\) and \(j_0\) with \(f_{j_0}\ne0\); since \(n\ge2\), choose \(j_1\ne j_0\). Take \(X\) with a single \(1\) in position \((i_0,j_1)\), take \(l_{j_1}=1\), \(l_{j_0}=-(f_{j_1}/f_{j_0})\) in \(\mathbb F_{q}\) represented by an integer, and take all other entries of \(l\) zero. Take \(\eta_i=(r_{i}\bmod q)/q\). Then \(\eta\) is integral on the kernel because the kernel condition says exactly that \(\sum_i (r_{i}\bmod q)\mu_i\) is divisible by \(q\). The chosen \(l\) satisfies \(f\cdot l=0\), while
\[
\sum_i\eta_i (Xl)_i
=
\frac{r_{i_0}\bmod q}{q},
\]
which is not an integer because \(r_{i_0}\ne0\) in \(\mathbb F_{q}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.supportVolumeIndex_statement -->
**Theorem (support volume index).** Let \(q\) be prime and let \(n,n'\ge0\).
1. For every nonzero \(x_0\in\mathbb F_{q}^{n}\),
\[
\#\{X\in M_{n'\times n}(\mathbb F_{q}): Xx_0=0\}\,
q^{n'}
=
q^{n'n}.
\]
2. For every nonzero \(r_0\in\mathbb F_{q}^{n'}\),
\[
\#\{X\in M_{n'\times n}(\mathbb F_{q}): r_0X=0\}\,
q^{n}
=
q^{n'n}.
\]

Since \(q\) is prime, \(\mathbb F_{q}\) is a field. For the first map \(X\mapsto Xx_0\), nonzero \(x_0\) makes the map surjective onto \(\mathbb F_{q}^{n'}\). Rank-nullity over a finite field says that the number of kernel elements times the size of the target equals the size of the domain. The domain has \(q^{n'n}\) elements and the target has \(q^{n'}\) elements, giving the first identity. The second part is the same argument for the surjective map \(X\mapsto r_0X\), whose target has size \(q^{n}\).

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.weaker_displayed_bound -->
**Theorem (nonintegral matrix preserves a third-overlattice).** Let
\[
X=\begin{pmatrix}1&1/3\end{pmatrix}\in M_{1\times2}(\mathbb Q),
\qquad
u=(1/3,0)\in\mathbb Q^2.
\]
Then:
1. for every \(l\in\mathbb Z^2\) and \(c\in\mathbb Z\), there exist \(\mu\in\mathbb Z\) and \(d\in\mathbb Z\) such that
\[
X(l+c\,u)=\mu+\frac d3;
\]
2. for the single coordinate, \(Xu-1/3\in\mathbb Z\);
3. not all entries of \(X\) are integers.

The first assertion is the direct computation
\[
X(l+c u)
=
l_0+\frac{l_1}{3}+\frac c3
=
l_0+\frac{l_1+c}{3},
\]
so one may take \(\mu=l_0\) and \(d=l_1+c\). Also \(Xu=1/3\), so \(Xu-1/3=0\). Finally, the entry \(1/3\) of \(X\) is not an integer.

<!-- lean: Formalism.HermitianLattices.LocalLatticeBases.kronecker_root_of_unity' -->
**Theorem (Kronecker root-of-unity criterion).** Let \(K\) be a number field and let \(\alpha\in K\) be a nonzero algebraic integer. Suppose that for every complex embedding \(\sigma:K\to\mathbb C\),
\[
\lVert\sigma(\alpha)\rVert\le1,
\]
and suppose that the only roots of unity in \(K\) are \(1\) and \(-1\). Then \(\alpha=1\) or \(\alpha=-1\).

The Kronecker embedding theorem used here states that if a nonzero algebraic integer in a number field has all complex absolute values at most \(1\), then some positive power of it equals \(1\). Thus \(\alpha\) is a root of unity in \(K\). By the hypothesis that the only roots of unity are \(1\) and \(-1\), it follows that \(\alpha=1\) or \(\alpha=-1\).
