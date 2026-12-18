---
module: "src/Formalism/LocalRingCardinality/DataArith.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We set up the numerical and lattice-theoretic data underlying the local ring cardinality estimates: additive valuations at height-one primes, local normalization factors at finite places, Hermitian lattice data with their slope and covolume invariants, dual lattices and dual frames, families of lattices and weighted frames, division data, and counting budgets. Alongside these definitions, we state several propositions without proof: unit and integral valuation bridges, a unit-normalization product formula, height–slope and dual-slope bridges, a dual containment criterion, monotonicity of a rank bound in the dimension, a dual-slope upper bound, and a simplified counting-budget identity.

## Valuations on fraction fields

<!-- lean: Formalism.BasicNotions.vAdd -->
**Definition 1 (Additive valuation).** Let \(\mathcal D\) be a Dedekind domain with fraction field \(\mathcal F\), and let \(\mathfrak w\) be a height-one prime ideal of \(\mathcal D\). Let \(v_{\mathfrak w}:\mathcal F\to \mathbb Z_{\mathrm{mul}}\cup\{0\}\) be the multiplicative \(\mathfrak w\)-adic valuation on \(\mathcal F\) (taking \(0\) to \(0\) and a nonzero element \(x\) to the multiplicative element corresponding to \(-\operatorname{ord}_{\mathfrak w}(x)\in\mathbb Z\)), and let \(\log_0:\mathbb Z_{\mathrm{mul}}\cup\{0\}\to\mathbb Z\) be the map sending \(0\mapsto 0\) and each multiplicative element of \(n\in\mathbb Z\) to \(n\). For \(x\in\mathcal F\), define
\[
\nu_{\mathfrak w}(x)
=
-\log_0\bigl(v_{\mathfrak w}(x)\bigr).
\]

<!-- lean: Formalism.BasicNotions.idxW -->
**Definition 2 (Index of a matrix at a height-one prime).** Let \(\iota\) be a finite index set, and let \(\gamma\) be a square matrix over \(\mathcal F\) indexed by \(\iota\). Define
\[
\operatorname{idx}_{\mathfrak w}(\gamma)
=
\nu_{\mathfrak w}(\det \gamma).
\]

<!-- lean: Formalism.BasicNotions.bridge_ccb_unit -->
**Proposition 3 (Unit valuation bridge).** For every Dedekind domain \(\mathcal D\) with fraction field \(\mathcal F\), every height-one prime \(\mathfrak w\), and every nonzero \(x\in\mathcal F\),
\[
v_{\mathfrak w}(x)=1
\iff
\nu_{\mathfrak w}(x)=0.
\]
*(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.bridge_ccb_integral -->
**Proposition 4 (Integral valuation bridge).** For every Dedekind domain \(\mathcal D\) with fraction field \(\mathcal F\), every height-one prime \(\mathfrak w\), and every \(x\in\mathcal F\),
\[
v_{\mathfrak w}(x)\le 1
\iff
0\le \nu_{\mathfrak w}(x).
\]
*(Stated without proof.)*

## Local factors at finite places

Let \(K\) be a number field with ring of integers \(\mathcal O_K\). For a height-one prime \(\mathfrak p\) of \(\mathcal O_K\), write \(\operatorname{absNorm}(\mathfrak p)\) for the absolute norm of the ideal \(\mathfrak p\).

<!-- lean: Formalism.BasicNotions.lw -->
**Definition 5 (Normalized logarithm of the norm).** Define
\[
l(\mathfrak p)
=
\frac{\log \operatorname{absNorm}(\mathfrak p)}{[K:\mathbb Q]}.
\]

<!-- lean: Formalism.BasicNotions.eWL -->
**Definition 6 (Ramification index).** Define
\[
e(\mathfrak p)
=
\operatorname{ramificationIdx}(\mathfrak p,\mathbb Z),
\]
the ramification index of \(\mathfrak p\) over \(\mathbb Z\).

<!-- lean: Formalism.BasicNotions.unitRule -->
**Definition 7 (Unit scaling rule).** Define
\[
U_{\mathfrak p}(y)=e(\mathfrak p)\,y
\qquad (y\in\mathbb R).
\]

<!-- lean: Formalism.BasicNotions.sizeOfVal -->
**Definition 8 (Size of a valuation).** Define
\[
S_{\mathfrak p}(y)=2\,l(\mathfrak p)\,y
\qquad (y\in\mathbb R).
\]

<!-- lean: Formalism.BasicNotions.bridge_unit_rule -->
**Proposition 9 (Valuation of a rational prime).** Let \(\ell\) be a prime, and let \(\mathfrak p\) be a height-one prime of \(\mathcal O_K\) such that the image of \(\ell\) in \(\mathcal O_K\) belongs to \(\mathfrak p\). Then
\[
\nu_{\mathfrak p}(\ell)=e(\mathfrak p),
\]
where \(\ell\) is viewed as an element of \(K\) via the natural map. *(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.FactUnitNormalisation -->
**Proposition 10 (Unit normalization).** For every prime \(p\),
\[
\sum_{\mathfrak p:\;p\in\mathfrak p}
2\,l(\mathfrak p)\,e(\mathfrak p)
=
2\log p,
\]
where the sum is over the height-one primes \(\mathfrak p\) of \(\mathcal O_K\) containing the image of \(p\), and only finitely many terms are nonzero. *(Stated without proof.)*

## Hermitian lattices and their invariants

<!-- lean: Formalism.BasicNotions.HLat -->
**Definition 11 (Hermitian lattice data).** Let \(K\) be a number field with a fixed star-ring structure. A Hermitian lattice datum \(A\) over \(K\) consists of:

- a \(K\)-vector space \(V_A\);
- an \(\mathcal O_K\)-module structure on \(V_A\), compatible with the \(K\)-vector space structure in the sense of a scalar tower;
- a finite index set \(\iota_A\);
- a \(K\)-basis \(b_A\) of \(V_A\) indexed by \(\iota_A\);
- for every infinite place \(\sigma\) of \(K\), a complex square matrix \(X_{A,\sigma}\) indexed by \(\iota_A\);
- an \(\mathcal O_K\)-submodule \(L_A\subseteq V_A\).

<!-- lean: Formalism.BasicNotions.HLat.Good -->
**Definition 12 (Good Hermitian lattice).** A Hermitian lattice datum \(A\) is good if:

1. for every infinite place \(\sigma\), the determinant \(\det X_{A,\sigma}\) is invertible;
2. \(L_A\) is finitely generated as an \(\mathcal O_K\)-module;
3. \(L_A\) spans \(V_A\) over \(K\).

<!-- lean: Formalism.BasicNotions.HLat.rank -->
**Definition 13 (Rank).** The rank of \(A\) is
\[
\operatorname{rank}(A)
=
\dim_K\bigl(\operatorname{span}_K L_A\bigr).
\]

We recall the numerical constructions used below. Let \(\Sigma_K\) denote the set of infinite places of \(K\). For a Hermitian lattice datum \(A\), the realization map
\[
\rho_A=\operatorname{realize}(b_A,X_A):V_A\to E_A
\]
sends \(x\in V_A\) to the real vector indexed by \((\sigma,i,0)\) and \((\sigma,i,1)\), where the first coordinate is the real part and the second coordinate is the imaginary part of the \(i\)-th coordinate of
\[
X_{A,\sigma}^{-1}\operatorname{vec}_{b_A,\sigma}(x),
\]
with \(\operatorname{vec}_{b_A,\sigma}(x)\) the coordinate vector of \(x\) in the basis \(b_A\), embedded into \(\mathbb C\) via \(\sigma\). The target \(E_A\) is the real Euclidean space \(\mathbb R^{\Sigma_K\times \iota_A\times\{0,1\}}\) with its usual Euclidean norm.

For an additive map \(\rho:V\to E\) into a real inner-product space and an \(\mathcal O_K\)-submodule \(N\subseteq V\), let
\[
\operatorname{zl}(\rho,N)=\rho(N),
\]
viewed as an integer submodule of \(E\). For an integer submodule \(I\subseteq E\), let \(\operatorname{rk}_{\mathbb Z}(I)=\dim_{\mathbb Z} I\). If \(I\) is discrete and \(i_1,\dots,i_r\) is a \(\mathbb Z\)-basis of \(I\), set
\[
\operatorname{covol}(I)=\sqrt{\det\bigl(\langle i_j,i_k\rangle\bigr)},
\]
and set \(\operatorname{covol}(I)=0\) if \(I\) is not discrete. Also set
\[
\deg(I)=-\log \operatorname{covol}(I),
\qquad
\operatorname{slope}(I)=\frac{\deg(I)}{\operatorname{rk}_{\mathbb Z}(I)}.
\]
For \(\rho:V\to E\) and an \(\mathcal O_K\)-submodule \(N\subseteq V\), put
\[
\operatorname{slope}_{\mathrm{HN}}(\rho,N)
=
\operatorname{slope}\bigl(\operatorname{zl}(\rho,N)\bigr).
\]
Define
\[
\operatorname{muMax}(\rho,L)
=
\sup\bigl\{
\operatorname{slope}_{\mathrm{HN}}(\rho,N)
:\;
N\subseteq L,\; N\neq 0
\bigr\}.
\]
For integer submodules \(I\subseteq J\subseteq E\), say that \(I\) is saturated in \(J\) if every \(x\in J\) that lies in the real span of \(I\) already belongs to \(I\). For an \(\mathcal O_K\)-submodule \(N\subseteq L\), the condition \(\operatorname{IsSat}(\rho,L,N)\) means that \(N\subseteq L\) and \(\operatorname{zl}(\rho,N)\) is saturated in \(\operatorname{zl}(\rho,L)\). For integer submodules \(I\subseteq J\), let \(J/I\) denote the image of \(J\) under the orthogonal projection onto the orthogonal complement of the real span of \(I\). Define
\[
\operatorname{muMin}(\rho,L)
=
\inf\bigl\{
\operatorname{slope}\bigl(\operatorname{zl}(\rho,L)/\operatorname{zl}(\rho,N)\bigr)
:\;
\operatorname{IsSat}(\rho,L,N),\; N\neq L
\bigr\}.
\]
Finally, let
\[
\operatorname{logDisc}(K)=\log|\operatorname{disc}(K)|,
\qquad
[K:\mathbb Q]=\dim_{\mathbb Q}K.
\]

<!-- lean: Formalism.BasicNotions.HLat.mu -->
**Definition 14 (Slope invariant).** Define
\[
\mu(A)
=
2\,\operatorname{slope}_{\mathrm{HN}}(\rho_A,L_A)
-\log 2
+\frac{\operatorname{logDisc}(K)}{[K:\mathbb Q]}.
\]

<!-- lean: Formalism.BasicNotions.HLat.muMax -->
**Definition 15 (Maximum slope invariant).** Define
\[
\mu_{\max}(A)
=
2\,\operatorname{muMax}(\rho_A,L_A)
-\log 2
+\frac{\operatorname{logDisc}(K)}{[K:\mathbb Q]}.
\]

<!-- lean: Formalism.BasicNotions.HLat.muMin -->
**Definition 16 (Minimum slope invariant).** Define
\[
\mu_{\min}(A)
=
2\,\operatorname{muMin}(\rho_A,L_A)
-\log 2
+\frac{\operatorname{logDisc}(K)}{[K:\mathbb Q]}.
\]

Let \(n_{\mathrm{pl}}(K)\) be the number of infinite places of \(K\). For a basis \(b\), a frame \(X\), and an \(\mathcal O_K\)-submodule \(L\), define
\[
\operatorname{ht}(b,X,L)
=
2^{n_{\mathrm{pl}}(K)\operatorname{rank}(A)}
|\operatorname{disc}(K)|^{-\operatorname{rank}(A)/2}
\operatorname{covol}\bigl(\operatorname{zl}(\operatorname{realize}(b,X),L)\bigr),
\]
where \(\operatorname{rank}(A)=\dim_K(\operatorname{span}_K L)\).

<!-- lean: Formalism.BasicNotions.HLat.lcv -->
**Definition 17 (Logarithmic covolume invariant).** Define
\[
\operatorname{lcv}(A)
=
\frac{2}{[K:\mathbb Q]}
\log \operatorname{ht}(b_A,X_A,L_A).
\]

<!-- lean: Formalism.BasicNotions.HLat.dualL -->
**Definition 18 (Dual lattice).** The dual lattice of \(A\) is
\[
L_A^\vee
=
\bigl\{
f\in V_A^*
:\;
f(x)\in \mathcal O_K \text{ for all } x\in L_A
\bigr\},
\]
where \(\mathcal O_K\) is viewed as a subset of \(K\) via the algebra map.

<!-- lean: Formalism.BasicNotions.HLat.dualB -->
**Definition 19 (Dual basis).** Let \(b_A^\vee\) be the basis of \(V_A^*\) dual to \(b_A\).

<!-- lean: Formalism.BasicNotions.HLat.dualX -->
**Definition 20 (Dual frame).** For each infinite place \(\sigma\), define
\[
X_{A,\sigma}^\vee
=
\bigl(X_{A,\sigma}^{\mathsf T}\bigr)^{-1}.
\]

<!-- lean: Formalism.BasicNotions.HLat.muDual -->
**Definition 21 (Dual slope invariant).** Let \(\rho_A^\vee=\operatorname{realize}(b_A^\vee,X_A^\vee)\). Define
\[
\mu^\vee(A)
=
2\,\operatorname{slope}_{\mathrm{HN}}\bigl(\rho_A^\vee,L_A^\vee\bigr)
-\log 2
+\frac{\operatorname{logDisc}(K)}{[K:\mathbb Q]}.
\]

<!-- lean: Formalism.BasicNotions.HLat.muMaxDual -->
**Definition 22 (Dual maximum slope invariant).** Define
\[
\mu_{\max}^\vee(A)
=
2\,\operatorname{muMax}\bigl(\rho_A^\vee,L_A^\vee\bigr)
-\log 2
+\frac{\operatorname{logDisc}(K)}{[K:\mathbb Q]}.
\]

<!-- lean: Formalism.BasicNotions.HLat.muMinDual -->
**Definition 23 (Dual minimum slope invariant).** Define
\[
\mu_{\min}^\vee(A)
=
2\,\operatorname{muMin}\bigl(\rho_A^\vee,L_A^\vee\bigr)
-\log 2
+\frac{\operatorname{logDisc}(K)}{[K:\mathbb Q]}.
\]

<!-- lean: Formalism.BasicNotions.bridge_hn_mu -->
**Proposition 24 (Height–slope bridge).** Let \(K\) be totally complex. For every Hermitian lattice datum \(A\) over \(K\), if \(A\) is good and \(\operatorname{rank}(A)>0\), then
\[
\mu(A)
=
-\frac{\operatorname{lcv}(A)}{\operatorname{rank}(A)}.
\]
*(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.bridge_dual_mu -->
**Proposition 25 (Dual slope bridge).** Let \(K\) be totally complex. For every Hermitian lattice datum \(A\) over \(K\), if \(A\) is good and \(\operatorname{rank}(A)>0\), then
\[
\mu_{\min}^\vee(A)
=
-\mu_{\max}(A).
\]
*(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.bridge_ccb_dual -->
**Proposition 26 (Dual containment bridge).** Let \(K\) be a number field, let \(V\) and \(W\) be \(K\)-vector spaces with compatible \(\mathcal O_K\)-module structures, let \(M\subseteq V\) and \(N\subseteq W\) be \(\mathcal O_K\)-submodules, and let \(B:W\to V^*\) be a \(K\)-linear map. Then there exists an \(\mathcal O_K\)-linear map
\[
\beta:N\to \operatorname{Hom}_{\mathcal O_K}(M,\mathcal O_K)
\]
such that for all \(\varphi\in N\) and \(F\in M\), the image of \(\beta(\varphi)(F)\) under the inclusion \(\mathcal O_K\hookrightarrow K\) equals \(B(\varphi)(F)\), if and only if the image of \(N\) under the \(\mathcal O_K\)-linear restriction of \(B\) is contained in the dual lattice \(M^\vee\). *(Stated without proof.)*

## Families of lattices and their frames

Let \(U\) be a finite set of words, and let \(\mathcal A:U\to \mathrm{HLat}_K\) be a family of Hermitian lattice data, written \(u\mapsto \mathcal A_u\).

<!-- lean: Formalism.BasicNotions.dU -->
**Definition 27 (Rank of a member of a family).** For \(u\in U\), define
\[
d_U(\mathcal A,u)=\operatorname{rank}(\mathcal A_u).
\]

<!-- lean: Formalism.BasicNotions.Rsum -->
**Definition 28 (Total rank).** Define
\[
\operatorname{Rsum}(\mathcal A)=\sum_{u\in U} d_U(\mathcal A,u).
\]

<!-- lean: Formalism.BasicNotions.sFrame -->
**Definition 29 (Weighted slope average).** For \(h:U\to\mathbb R\), define
\[
\operatorname{sFrame}(\mathcal A,h)
=
\frac{\sum_{u\in U} d_U(\mathcal A,u)\bigl(\mu(\mathcal A_u)-h(u)\bigr)}
{\operatorname{Rsum}(\mathcal A)}.
\]

<!-- lean: Formalism.BasicNotions.uFrame -->
**Definition 30 (Frame discrepancy).** If \(U\) is nonempty, define
\[
\operatorname{uFrame}(\mathcal A,h)
=
\max_{u\in U}\bigl(\mu_{\max}(\mathcal A_u)-h(u)\bigr)
-
\operatorname{sFrame}(\mathcal A,h).
\]

## Division data

<!-- lean: Formalism.BasicNotions.DivData -->
**Definition 31 (Division data).** Let \(K\) be a number field with a star-ring structure, and let \(U\) be a finite set. A division datum \(D\) over \(K\) consists of:

- a reference Hermitian lattice datum \(A_{\mathrm{ref}}\);
- a family \(\mathcal A=(\mathcal A_u)_{u\in U}\) of Hermitian lattice data;
- for each \(u\in U\), a \(K\)-linear map
  \[
  \beta_u:V_{\mathcal A_u}\to V_{A_{\mathrm{ref}}}^*;
  \]
- a function \(h:U\to\mathbb R\);
- a real number \(H(D)\);
- the inequality
  \[
  \operatorname{sFrame}(\mathcal A,h)+\mu_{\max}(A_{\mathrm{ref}})\le H(D);
  \]
- a real number \(\eta_F(D)\);
- a natural number \(D_{\mathrm{all}}(D)\);
- a real number \(\delta_P(D)\) with \(\delta_P(D)\le 1\).

<!-- lean: Formalism.BasicNotions.DivData.Drows -->
**Definition 32 (Number of rows).** Define
\[
\operatorname{Drows}(D)=\operatorname{rank}(A_{\mathrm{ref}}).
\]

<!-- lean: Formalism.BasicNotions.DivData.cc -->
**Definition 33 (Reference dual lattice).** Define
\[
\operatorname{cc}(D)=L_{A_{\mathrm{ref}}}^\vee.
\]

<!-- lean: Formalism.BasicNotions.DivData.d -->
**Definition 34 (Rank of the \(u\)-th member).** For \(u\in U\), define
\[
d(D,u)=d_U(\mathcal A,u)=\operatorname{rank}(\mathcal A_u).
\]

<!-- lean: Formalism.BasicNotions.DivData.R -->
**Definition 35 (Total rank of the family).** Define
\[
R(D)=\operatorname{Rsum}(\mathcal A)=\sum_{u\in U} d(D,u).
\]

<!-- lean: Formalism.BasicNotions.DivData.s -->
**Definition 36 (Weighted average of the family).** Define
\[
s(D)=\operatorname{sFrame}(\mathcal A,h).
\]

<!-- lean: Formalism.BasicNotions.DivData.uF -->
**Definition 37 (Frame discrepancy of the family).** If \(U\) is nonempty, define
\[
uF(D)=\operatorname{uFrame}(\mathcal A,h).
\]

<!-- lean: Formalism.BasicNotions.DivData.AllGood -->
**Definition 38 (All members good).** The condition \(\operatorname{AllGood}(D)\) holds if \(A_{\mathrm{ref}}\) is good and every \(\mathcal A_u\) is good.

<!-- lean: Formalism.BasicNotions.DivData.OneMapIntoCC -->
**Definition 39 (Maps into the reference dual lattice).** The condition \(\operatorname{OneMapIntoCC}(D)\) holds if, for every \(u\in U\), the image of \(L_{\mathcal A_u}\) under the \(\mathcal O_K\)-linear restriction of \(\beta_u\) is contained in \(\operatorname{cc}(D)\).

For the height bound we use the map height \(\operatorname{htMap}\). For bases \(b,b'\), frames \(X,X'\), and a \(K\)-linear map \(\phi:V\to W\), at an infinite place \(\sigma\) set
\[
\operatorname{opNormAt}(b,X,b',X',\sigma,\phi)
=
\left\lVert
X'^{-1}_{\sigma}\cdot \operatorname{Mat}_{b,b'}(\phi)_{\sigma}\cdot X_{\sigma}
\right\rVert_{\mathrm{op}},
\]
where \(\operatorname{Mat}_{b,b'}(\phi)_{\sigma}\) is the matrix of \(\phi\) with respect to \(b,b'\), with entries embedded into \(\mathbb C\) via \(\sigma\), and the norm is the operator norm on the Euclidean spaces. Then define
\[
\operatorname{htMap}(b,X,b',X',\phi)
=
\frac{1}{n_{\mathrm{pl}}(K)}
\sum_{\sigma}
\log\Bigl(
\operatorname{opNormAt}(b,X,b',X',\sigma,\phi)^2
\Bigr).
\]

<!-- lean: Formalism.BasicNotions.DivData.HBound -->
**Definition 40 (Height bound).** The condition \(\operatorname{HBound}(D)\) holds if, for every \(u\in U\),
\[
\operatorname{htMap}
\bigl(
b_{\mathcal A_u},X_{\mathcal A_u},
b_{A_{\mathrm{ref}}}^\vee,X_{A_{\mathrm{ref}}}^\vee,
\beta_u
\bigr)
\le h(u).
\]

<!-- lean: Formalism.BasicNotions.DivData.DelPNonneg -->
**Definition 41 (Nonnegative \(\delta_P\)).** The condition \(\operatorname{DelPNonneg}(D)\) holds if
\[
0\le \delta_P(D).
\]

## Dimension monotonicity, dual-slope bounds, and counting budgets

<!-- lean: Formalism.BasicNotions.RankBoundMonotoneInDimension -->
**Proposition 42 (Monotonicity of the rank bound in the dimension).** For all real numbers \(a,q,\eta\) and natural numbers \(d,d_{\mathrm{all}}\), if
\[
0<d,
\qquad
d\le d_{\mathrm{all}},
\qquad
0\le \eta,
\qquad
a\le \frac{(1+\eta)q^2}{d_{\mathrm{all}}},
\]
then
\[
a\le \frac{(1+\eta)q^2}{d}.
\]
*(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.FactHHcc -->
**Proposition 43 (Dual-slope upper bound).** Let \(K\) be totally complex. For every finite set \(U\) and every division datum \(D\) over \(K\), if \(A_{\mathrm{ref}}\) is good and \(\operatorname{rank}(A_{\mathrm{ref}})>0\), then
\[
s(D)-\mu_{\min}^\vee(A_{\mathrm{ref}})
\le
H(D).
\]
*(Stated without proof.)*

<!-- lean: Formalism.BasicNotions.bSize -->
**Definition 44 (Exponential size factor).** Define
\[
\operatorname{bSize}(x,\varepsilon)=\exp(x^\varepsilon).
\]

For the counting budgets we use a parameter package of ranks. A parameter package \(\mathcal R\) consists of a frame, used only through its order \(n_{\mathcal R}\), and natural numbers \(k_{\mathcal R},m_{\mathcal R},t_{\mathcal R}\) satisfying: \(k_{\mathcal R}\) is even, \(m_{\mathcal R}\) is even, \(t_{\mathcal R}\) is odd, \(2\le m_{\mathcal R}\), \(m_{\mathcal R}+3\le k_{\mathcal R}\), \(k_{\mathcal R}+m_{\mathcal R}+4\le t_{\mathcal R}\), \(3m_{\mathcal R}<t_{\mathcal R}\), \(m_{\mathcal R}\le 2n_{\mathcal R}\), \(2n_{\mathcal R}\le k_{\mathcal R}\), and
\[
m_{\mathcal R}^2\le k_{\mathcal R}+m_{\mathcal R}(t_{\mathcal R}+1).
\]
Set \(f_{\mathcal R}=2n_{\mathcal R}\).

<!-- lean: Formalism.BasicNotions.sizeBudget -->
**Definition 45 (Size budget).** Define
\[
\operatorname{sizeBudget}(\mathcal R,x,\varepsilon)
=
f_{\mathcal R}\,m_{\mathcal R}\,
\operatorname{bSize}(x,\varepsilon)\,
x^\varepsilon.
\]

<!-- lean: Formalism.BasicNotions.rankBudget -->
**Definition 46 (Rank budget).** Define
\[
\operatorname{rankBudget}(\mathcal R,x,\varepsilon)
=
n_{\mathcal R}\,x^{-\varepsilon}.
\]

<!-- lean: Formalism.BasicNotions.budgetNc -->
**Definition 47 (Counting budget).** For a natural number \(T_2\), define
\[
\operatorname{budgetNc}(\mathcal R,x,\varepsilon,T_2)
=
\frac{
T_2\,k_{\mathcal R}\,
\operatorname{bSize}(x,\varepsilon)\,
x^\varepsilon
}{
n_{\mathcal R}\,
\operatorname{rankBudget}(\mathcal R,x,\varepsilon)
}.
\]

<!-- lean: Formalism.BasicNotions.FactNc -->
**Proposition 48 (Simplified counting budget).** For every parameter package \(\mathcal R\), real numbers \(x,\varepsilon\), and natural number \(T_2\), if \(0<x\), then
\[
\operatorname{budgetNc}(\mathcal R,x,\varepsilon,T_2)
=
\frac{
T_2\,k_{\mathcal R}\,
\operatorname{bSize}(x,\varepsilon)\,
x^{2\varepsilon}
}{
n_{\mathcal R}^2
}.
\]
*(Stated without proof.)*
