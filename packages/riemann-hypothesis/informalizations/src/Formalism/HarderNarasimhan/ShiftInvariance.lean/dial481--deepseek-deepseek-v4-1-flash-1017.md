---
module: "src/Formalism/HarderNarasimhan/ShiftInvariance.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The module records a coherent package of Harder–Narasimhan facts for realized lattices and for Hermitian lattices over number fields. The central result is shift invariance: if two realizations of the same lattice have the same rank function and degrees differing by a constant multiple of the rank, then saturation, the extremal slopes, the Harder–Narasimhan steps, and the Harder–Narasimhan polygon all shift in the expected way. The module also records the foundational saturation and slope-characterization properties, the specification of the Harder–Narasimhan step, slope and size inequalities, duality and product formulas, and the place-theoretic and frame-theoretic consequences used in the Hermitian-lattice part of the development.

**Conventions.** For a ring \(R\), an \(R\)-module \(V\), a finite-dimensional real inner-product space \(E\), and an additive map \(\alpha:V\to E\), a submodule \(L\le V\) is called an \(\alpha\)-lattice when \(\alpha\) is injective on \(L\) and its image \(\alpha(L)\) is a discrete \(\mathbb Z\)-submodule of \(E\). For a \(\mathbb Z\)-submodule \(\Lambda\le E\), its rank is \(\operatorname{rk}(\Lambda)=\dim_{\mathbb Z}\Lambda\), its covolume is \(\operatorname{covol}(\Lambda)=\sqrt{\det(\langle e_i,e_j\rangle)_{i,j=1}^r}\) for a \(\mathbb Z\)-basis \(e_1,\dots,e_r\) of \(\Lambda\) when \(\Lambda\) is discrete (and \(0\) otherwise), its degree is \(\deg(\Lambda)=-\log\operatorname{covol}(\Lambda)\), and its slope is \(\operatorname{sl}(\Lambda)=\deg(\Lambda)/\operatorname{rk}(\Lambda)\). For an \(R\)-submodule \(L\le V\), write \(\operatorname{rk}_\alpha(L)=\operatorname{rk}(\alpha(L))\), \(\deg_\alpha(L)=\deg(\alpha(L))\), and \(\operatorname{sl}_\alpha(L)=\operatorname{sl}(\alpha(L))\). For \(\mathbb Z\)-submodules \(M\le\Lambda\le E\), the saturation of \(M\) in \(\Lambda\) is \(\Lambda\cap\operatorname{span}_{\mathbb R} M\); we say \(M\) is saturated in \(\Lambda\) if \(\Lambda\cap\operatorname{span}_{\mathbb R} M=M\), and the quotient lattice \(\Lambda/M\) is the image of \(\Lambda\) under orthogonal projection onto \((\operatorname{span}_{\mathbb R} M)^\perp\subseteq E\). A submodule \(S\le L\) is saturated in \(L\) with respect to \(\alpha\) if \(S\le L\) and \(\alpha(S)\) is saturated in \(\alpha(L)\) (i.e., \(\alpha(L)\cap\operatorname{span}_{\mathbb R}\alpha(S)=\alpha(S)\)); for an \(\alpha\)-lattice \(L\) we abbreviate \(\operatorname{rk}_\alpha(L/S)=\operatorname{rk}(\alpha(L)/\alpha(S))\) and \(\deg_\alpha(L/S)=\deg(\alpha(L)/\alpha(S))\). Define the extremal Harder–Narasimhan slopes by
\[
\mu_{\max}(L)=\mu_{\max}^\alpha(L)=\sup\{\operatorname{sl}_\alpha(N):N\le L,\ N\ne 0\},
\]
\[
\mu_{\min}(L)=\mu_{\min}^\alpha(L)=\inf\{\operatorname{sl}(\alpha(L)/\alpha(S)):S\le L\text{ saturated in }L,\ S\ne L\},
\]
the Harder–Narasimhan step at threshold \(\theta\in\mathbb R\) by
\[
\operatorname{HN}(L,\theta)=\operatorname{HN}_\alpha(L,\theta)=\sup\{N\le L:N\ne 0,\ \theta\le\mu_{\min}^\alpha(N)\}
\]
(supremum in the lattice of \(R\)-submodules of \(V\)), the slope list \(s_1,\dots,s_{\operatorname{rk}_\alpha(L)}\) (indexed by \(0\le j<\operatorname{rk}_\alpha(L)\) as \(s_{j+1}\)) by
\[
s_{j+1}=\sup\{\theta\in\mathbb R: j<\operatorname{rk}_\alpha(\operatorname{HN}_\alpha(L,\theta))\},
\]
and the Harder–Narasimhan polygon by \(P_L(k)=P_\alpha(k)=\sum_{0\le j<\min(k,\operatorname{rk}_\alpha(L))} s_{j+1}\) for \(k\in\mathbb N\). For a discrete \(\mathbb Z\)-submodule \(L\le E\), its dual lattice is \(L^\vee=\{x\in\operatorname{span}_{\mathbb R}L:\forall y\in L,\ \langle x,y\rangle\in\mathbb Z\}\).

Over a number field \(K\), write \(\mathcal O_K\) for its ring of integers, \(\Sigma_K\) for its set of infinite places, \(n_\infty(K)=|\Sigma_K|\) for the number of infinite places, and \(\Delta_K\) for the discriminant; \(K\) is totally complex if every infinite place of \(K\) is complex (i.e., \(K\) has no real embedding). For a \(K\)-vector space \(V\) with compatible \(\mathcal O_K\)-module structure, a finite \(K\)-basis \(b=(b_i)_{i\in\iota}\) indexed by \(\iota\), a family \(X=(X_v)_{v\in\Sigma_K}\) of invertible complex \(\iota\times\iota\) matrices, and an \(\mathcal O_K\)-submodule \(L\le V\), write \(\operatorname{rk}_K(L)=\dim_K\operatorname{span}_K(L)\) (also written \(\operatorname{rk}_{\mathcal O_K}(L)\)). For \(x=\sum_{i\in\iota} a_i b_i\in V\) and \(v\in\Sigma_K\) with representative field embedding \(\iota_v:K\hookrightarrow\mathbb C\), put \(\xi_{b,X,v}(x)=X_v^{-1}(\iota_v(a_i))_{i\in\iota}\in\mathbb C^\iota\), define the local norm \(\operatorname{normAt}_{b,X}(v,x)=\bigl(\sum_{i\in\iota}|\xi_{b,X,v}(x)_i|^2\bigr)^{1/2}\), and define the Euclidean realization \(r_{b,X}:V\to\mathbb R^{\Sigma_K\times\iota\times\{0,1\}}\) (equipped with the standard Euclidean inner product) by \(r_{b,X}(x)(v,i,0)=\Re(\xi_{b,X,v}(x)_i)\) and \(r_{b,X}(x)(v,i,1)=\Im(\xi_{b,X,v}(x)_i)\). For \(e_1,\dots,e_j\in V\), the local Gram matrix \(G_v(b,X,v;e_1,\dots,e_j)\) is the \(j\times j\) complex matrix with \((a,c)\)-entry \(\sum_{i\in\iota}\overline{\xi_{b,X,v}(e_a)_i}\,\xi_{b,X,v}(e_c)_i\). For an \(\mathcal O_K\)-submodule \(A\le V\), its dual lattice in \(V^*=\operatorname{Hom}_K(V,K)\) is \(A^\vee=\{f\in V^*:\forall x\in A,\ f(x)\in\mathcal O_K\}\), and the dual frame of \(X\) is \(X^\vee_v=((X_v)^T)^{-1}\). The Hermitian-lattice invariants are defined as follows:
\[
h_{b,X}(L)=\operatorname{ht}_{b,X}(L)
=
2^{n_\infty(K)\operatorname{rk}_K(L)}|\Delta_K|^{-\operatorname{rk}_K(L)/2}\operatorname{covol}\bigl(r_{b,X}(L)\bigr),
\]
\[
\operatorname{size}_{b,X}(L)
=
h_{b,X}(L)^{1/(2 n_\infty(K)\operatorname{rk}_K(L))},
\]
\[
h^Q_{b,X}(L,S)=\operatorname{htQ}_{b,X}(L,S)
=
2^{n_\infty(K)(\operatorname{rk}_K(L)-\operatorname{rk}_K(S))}|\Delta_K|^{-(\operatorname{rk}_K(L)-\operatorname{rk}_K(S))/2}\operatorname{covol}\bigl(r_{b,X}(L)/r_{b,X}(S)\bigr),
\]
\[
\operatorname{sizeQ}_{b,X}(L,S)
=
h^Q_{b,X}(L,S)^{1/(2 n_\infty(K)(\operatorname{rk}_K(L)-\operatorname{rk}_K(S)))},
\]
\[
\operatorname{leastSize}_{b,X}(B)
=
\inf\{\operatorname{size}_{b,X}(R):R\le B,\ R\neq 0\},
\]
\[
\operatorname{largestSize}_{b,X}(A)
=
\sup\{\operatorname{sizeQ}_{b,X}(A,S):S\le A\text{ saturated with respect to }r_{b,X},\ S\neq A\},
\]
\[
\operatorname{muDef}_{b,X}(L)
=
2\operatorname{sl}_{r_{b,X}}(L)-\log 2+\frac{\log|\Delta_K|}{[K:\mathbb Q]},
\]
and \(\operatorname{muMaxDef}_{b,X}(L)\), \(\operatorname{muMinDef}_{b,X}(L)\) are defined by the same formula with \(\operatorname{sl}_{r_{b,X}}(L)\) replaced by \(\mu_{\max}(r_{b,X},L)\) and \(\mu_{\min}(r_{b,X},L)\), respectively. For a \(K\)-linear map \(\phi:V\to W\) between spaces with bases \(b,b'\) and invertible matrix families \(X,X'\), the operator norm at an infinite place \(v\) (with embedding \(\iota_v:K\to\mathbb C\)) and the height defect of \(\phi\) are
\[
\operatorname{opNormAt}_{b,X,b',X'}(v,\phi)
=
\bigl\lVert X'_v{}^{-1}\,\iota_v\bigl(\operatorname{Mat}_{b,b'}(\phi)\bigr)\,X_v\bigr\rVert_{\mathrm{op}},
\]
\[
\operatorname{htMap}_{b,X,b',X'}(\phi)
=
\frac{1}{n_\infty(K)}\sum_{v\mid\infty}\log\bigl(\operatorname{opNormAt}_{b,X,b',X'}(v,\phi)^2\bigr).
\]
For finite-dimensional complex inner-product spaces and a \(\mathbb C\)-linear map \(A\), write \(\operatorname{hs}_2(A)=\operatorname{Re}\operatorname{tr}(A^* A)\) for its squared Hilbert–Schmidt norm; for \(c\in\mathbb R\) and a linear map \(B\), set \(\operatorname{frK}_c(B)=c\,B^*B\); and for a finite family \((B_i)_{i\in I}\) with weights \(\gamma_i\in\mathbb R\), set \(\operatorname{frQ}_\gamma(B)=\sum_{i\in I}\gamma_i\,B_i B_i^*\).

The module records the following established facts.

<!-- lean: Formalism.HN.satR -->
**Theorem (Real saturation).** Let \(R\) be a ring, \(V\) an \(R\)-module, \(E\) a finite-dimensional real inner-product space, and \(\alpha:V\to E\) additive. Let \(L\le V\) be an \(\alpha\)-lattice and let \(N\le L\). Then there exists a submodule \(N'\) with
\[
N\le N'\le L
\]
such that \(\alpha(N')=\alpha(L)\cap\operatorname{span}_{\mathbb R}\alpha(N)\), the saturation of \(\alpha(N)\) inside \(\alpha(L)\).

<!-- lean: Formalism.HN.finSup -->
**Theorem (Finite supremum of slopes).** Let \(L\) be an \(\alpha\)-lattice and let \(\mathcal S\) be a set of submodules of \(L\). Then there is a finite subset \(\mathcal T\subseteq\mathcal S\) such that the supremum of \(\mathcal S\) in the submodule lattice equals the supremum of \(\mathcal T\).

<!-- lean: Formalism.HN.satBasic -->
**Theorem (Basic saturation properties).** Let \(L\) be an \(\alpha\)-lattice. Then every submodule \(N\le L\) is an \(\alpha\)-lattice. If \(A\le B\le L\), then
\[
\operatorname{rk}_\alpha(A)\le \operatorname{rk}_\alpha(B),
\]
and if the ranks are equal, then \(\deg_\alpha(A)\le \deg_\alpha(B)\). If \(S\le L\) is saturated, \(S\le N\le L\), and \(\operatorname{rk}_\alpha(N)=\operatorname{rk}_\alpha(S)\), then \(N=S\). For every \(N\le L\), one has \(\operatorname{rk}_\alpha(N)=0\) if and only if \(N=0\). The zero submodule has degree \(0\), and both \(0\) and \(L\) are saturated in \(L\). Finally, for every saturated \(S\le L\), the quotient lattice has rank and degree
\[
\operatorname{rk}_\alpha(L/S)=\operatorname{rk}_\alpha(L)-\operatorname{rk}_\alpha(S),
\qquad
\deg_\alpha(L/S)=\deg_\alpha(L)-\deg_\alpha(S),
\]
and in particular \(\operatorname{rk}_\alpha(S)\le \operatorname{rk}_\alpha(L)\).

<!-- lean: Formalism.HN.ratioMax -->
**Theorem (Maximal slope ratio).** Let \(L\) be an \(\alpha\)-lattice and let \(S<L\) be a saturated submodule. Then there exists a saturated submodule \(N\) with \(S<N\le L\) such that for every submodule \(N'\) with \(S<N'\le L\),
\[
\bigl(\deg_\alpha(N')-\deg_\alpha(S)\bigr)
\bigl(\operatorname{rk}_\alpha(N)-\operatorname{rk}_\alpha(S)\bigr)
\le
\bigl(\deg_\alpha(N)-\deg_\alpha(S)\bigr)
\bigl(\operatorname{rk}_\alpha(N')-\operatorname{rk}_\alpha(S)\bigr).
\]
Thus \(N\) realizes the maximal slope increment over \(S\) among saturated extensions.

<!-- lean: Formalism.HN.degSupermod -->
**Theorem (Degree supermodularity).** Let \(L\) be an \(\alpha\)-lattice and let \(A,B\le L\). Then
\[
\operatorname{rk}_\alpha(A\vee B)+\operatorname{rk}_\alpha(A\wedge B)
=
\operatorname{rk}_\alpha(A)+\operatorname{rk}_\alpha(B),
\]
and
\[
\deg_\alpha(A)+\deg_\alpha(B)
\le
\deg_\alpha(A\vee B)+\deg_\alpha(A\wedge B).
\]
Here \(\vee\) and \(\wedge\) denote the join and meet of submodules.

<!-- lean: Formalism.HN.muChar -->
**Theorem (Slope characterization).** Let \(L\neq 0\) be an \(\alpha\)-lattice. For every real \(\theta\),
\[
\mu_{\max}(L)\le \theta
\iff
\forall N\le L,\quad \deg_\alpha(N)\le \theta\,\operatorname{rk}_\alpha(N),
\]
and
\[
\theta\le \mu_{\min}(L)
\iff
\forall N\le L,\quad
\theta\bigl(\operatorname{rk}_\alpha(L)-\operatorname{rk}_\alpha(N)\bigr)
\le
\deg_\alpha(L)-\deg_\alpha(N).
\]
There exists a nonzero saturated submodule \(N\le L\) with \(\operatorname{sl}_\alpha(N)=\mu_{\max}(L)\), and
\[
\mu_{\min}(L)\le \operatorname{sl}_\alpha(L)\le \mu_{\max}(L).
\]

<!-- lean: Formalism.HN.hnStep_spec -->
**Theorem (Specification of the Harder–Narasimhan step).** Let \(L\) be an \(\alpha\)-lattice and let \(\theta\in\mathbb R\). Put \(H=\operatorname{HN}(L,\theta)\). Then \(H\) is saturated in \(L\). If \(H\neq 0\), then \(\theta\le \mu_{\min}(H)\). If \(N\le L\) is nonzero and \(\theta\le \mu_{\min}(N)\), then \(N\le H\). Finally, for every submodule \(N\) with \(H<N\le L\),
\[
\deg_\alpha(N)-\deg_\alpha(H)
<
\theta\bigl(\operatorname{rk}_\alpha(N)-\operatorname{rk}_\alpha(H)\bigr).
\]
Thus \(H\) is the maximal submodule of \(L\) with \(\mu_{\min}(H)\ge\theta\) (when \(H\neq 0\)), and every strict extension \(H<N\le L\) has relative slope below \(\theta\).

<!-- lean: Formalism.HN.slopeIneq -->
**Theorem (Slope inequality for linear maps).** Let \(V,W\) be \(R\)-modules, let \(E,F\) be finite-dimensional real inner-product spaces, and let \(\alpha:V\to E\), \(\beta:W\to F\) be additive. Let \(L\le V\) be an \(\alpha\)-lattice and \(M\le W\) a \(\beta\)-lattice. Let \(\phi:L\to M\) be \(R\)-linear and suppose there is \(Q>0\) such that
\[
\lVert \beta(\phi x)\rVert\le Q\,\lVert \alpha x\rVert
\qquad (x\in L).
\]
If \(\phi\neq 0\), then
\[
\mu_{\min}(L)-\log Q
\le
\mu_{\min}(\operatorname{im}\phi),
\]
where \(\operatorname{im}\phi\) is viewed as a submodule of \(M\), and also
\[
\mu_{\min}(L)\le \mu_{\max}(M)+\log Q.
\]
If \(\phi\) is injective and \(L\neq 0\), then
\[
\mu_{\max}(L)\le \mu_{\max}(M)+\log Q.
\]

<!-- lean: Formalism.HN.hnSum -->
**Theorem (Sums and orthogonality).** Let \(L\) be an \(\alpha\)-lattice. Let \(I\) be a nonempty finite set and let \(A_i\le L\) for \(i\in I\) be nonzero submodules. If \(\theta\le \mu_{\min}(A_i)\) for every \(i\), then
\[
\theta\le \mu_{\min}\Bigl(\bigvee_{i\in I}A_i\Bigr).
\]
Now let \(A,B\) be \(\alpha\)-lattices whose images are orthogonal:
\[
\langle \alpha x,\alpha y\rangle=0
\qquad (x\in A,\ y\in B).
\]
Then \(A\vee B\) is an \(\alpha\)-lattice,
\[
\deg_\alpha(A\vee B)=\deg_\alpha(A)+\deg_\alpha(B),
\]
and if \(A\neq 0\) and \(B\neq 0\), then
\[
\mu_{\max}(A\vee B)=\max(\mu_{\max}(A),\mu_{\max}(B)),
\qquad
\mu_{\min}(A\vee B)=\min(\mu_{\min}(A),\mu_{\min}(B)).
\]

<!-- lean: Formalism.HN.hnSlopes -->
**Theorem (Slope list and Harder–Narasimhan polygon).** Let \(L\) be an \(\alpha\)-lattice and let \(s_1,s_2,\dots\) be its slope list. Then the slope list is nonincreasing. For every real \(\theta\),
\[
\#\{j:\theta\le s_j\}=\operatorname{rk}_\alpha(\operatorname{HN}(L,\theta)).
\]
The sum of all entries of the slope list is \(\deg_\alpha(L)\). For every \(N\le L\),
\[
\deg_\alpha(N)\le P_L(\operatorname{rk}_\alpha(N)),
\]
where \(P_L\) is the concave piecewise-linear Harder–Narasimhan polygon whose slopes are the slope list and whose value at \(\operatorname{rk}_\alpha(L)\) is \(\deg_\alpha(L)\). Moreover, for every \(\theta\),
\[
\deg_\alpha(\operatorname{HN}(L,\theta))
=
P_L(\operatorname{rk}_\alpha(\operatorname{HN}(L,\theta))).
\]

<!-- lean: Formalism.HN.shiftInvariance -->
**Theorem (Shift invariance).** Let \(V\) be an \(R\)-module, let \(E,E_2\) be finite-dimensional real inner-product spaces, and let \(\alpha:V\to E\), \(\beta:V\to E_2\) be additive. Let \(L\le V\) be both an \(\alpha\)-lattice and a \(\beta\)-lattice. Suppose there is \(\lambda\in\mathbb R\) such that for every \(N\le L\),
\[
\operatorname{rk}_\beta(N)=\operatorname{rk}_\alpha(N),
\qquad
\deg_\beta(N)=\deg_\alpha(N)+\lambda\,\operatorname{rk}_\alpha(N).
\]
Then \(N\) is saturated in \(L\) with respect to \(\beta\) if and only if it is saturated with respect to \(\alpha\). If \(L\neq 0\), then
\[
\mu_{\max}^{\beta}(L)=\mu_{\max}^{\alpha}(L)+\lambda,
\qquad
\mu_{\min}^{\beta}(L)=\mu_{\min}^{\alpha}(L)+\lambda.
\]
For every \(\theta\in\mathbb R\),
\[
\operatorname{HN}_\beta(L,\theta+\lambda)
=
\operatorname{HN}_\alpha(L,\theta).
\]
Finally, for every natural number \(k\),
\[
P_\beta(k)=P_\alpha(k)+\lambda\min\bigl(k,\operatorname{rk}_\alpha(L)\bigr).
\]

<!-- lean: Formalism.HN.duality -->
**Theorem (Duality).** Let \(E\) be a finite-dimensional real inner-product space and let \(L\le E\) be a discrete \(\mathbb Z\)-submodule. Let \(L^\vee\) be the dual lattice. Then \(L^\vee\) is discrete,
\[
\operatorname{rk}(L^\vee)=\operatorname{rk}(L),
\qquad
\deg(L^\vee)=-\deg(L),
\qquad
(L^\vee)^\vee=L.
\]
If \(L\neq 0\), then for the identity map on \(E\),
\[
\mu_{\max}(L^\vee)=-\mu_{\min}(L),
\qquad
\mu_{\min}(L^\vee)=-\mu_{\max}(L).
\]

<!-- lean: Formalism.HN.piSum -->
**Theorem (Product formula).** Let \(I\) be a finite index set. For each \(i\in I\), let \(V_i\) be an \(R\)-module, \(E_i\) a finite-dimensional real inner-product space, \(\alpha_i:V_i\to E_i\) additive, and \(L_i\le V_i\) an \(\alpha_i\)-lattice. Let \(\alpha=\prod_i\alpha_i\) be the product realization on the product submodule \(L=\prod_i L_i\). Then \(L\) is an \(\alpha\)-lattice,
\[
\operatorname{rk}_\alpha(L)=\sum_i \operatorname{rk}_{\alpha_i}(L_i),
\qquad
\deg_\alpha(L)=\sum_i \deg_{\alpha_i}(L_i).
\]
If at least one \(L_i\) is nonzero, then for every real \(\theta\),
\[
\mu_{\max}(L)\le \theta
\iff
\forall i,\ L_i\neq 0\Rightarrow \mu_{\max}(L_i)\le \theta,
\]
and
\[
\theta\le \mu_{\min}(L)
\iff
\forall i,\ L_i\neq 0\Rightarrow \theta\le \mu_{\min}(L_i).
\]

<!-- lean: Formalism.HN.plLat -->
**Theorem (Place-lattice structure).** Let \(K\) be a number field with a star-ring structure, let \(\iota\) be a finite type with decidable equality, let \(V\) be a finite-dimensional \(K\)-vector space with an \(\mathcal O_K\)-module structure compatible with scalar extension, let \(b\) be a \(K\)-basis of \(V\) indexed by \(\iota\), and let \(X\) be a family of complex matrices at the infinite places with nonzero determinants. For every finitely generated \(\mathcal O_K\)-submodule \(L\le V\), the realization \(r_{b,X}\) makes \(L\) a lattice,
\[
\operatorname{rk}_{r_{b,X}}(L)=[K:\mathbb Q]\,\operatorname{rk}_{\mathcal O_K}(L),
\]
and the height satisfies
\[
h_{b,X}(L)>0.
\]

<!-- lean: Formalism.HN.sizeMu -->
**Theorem (Size and extremal slopes).** Let \(K\) be a totally complex number field with a star-ring structure. Let \(b\) be a \(K\)-basis and \(X\) a family of complex matrices at the infinite places with nonzero determinants. Put
\[
\chi=\frac{\log 2}{2}-\frac{\log|\Delta_K|}{2[K:\mathbb Q]}.
\]
For every finitely generated nonzero \(\mathcal O_K\)-submodule \(L\le V\),
\[
\operatorname{size}_{b,X}(L)=\exp\bigl(\chi-\operatorname{sl}(L)\bigr),
\qquad
\operatorname{muDef}_{b,X}(L)=-2\log\operatorname{size}_{b,X}(L).
\]
For every saturated \(S\le L\) with \(S\neq L\),
\[
\operatorname{sizeQ}_{b,X}(L,S)
=
\exp\bigl(\chi-\operatorname{sl}(L/S)\bigr).
\]
Moreover,
\[
\operatorname{leastSize}_{b,X}(L)=\exp\bigl(\chi-\mu_{\max}(L)\bigr),
\qquad
\operatorname{largestSize}_{b,X}(L)=\exp\bigl(\chi-\mu_{\min}(L)\bigr).
\]
If \(L\le L'\) are finitely generated and \(\operatorname{rk}_{\mathcal O_K}(L')=\operatorname{rk}_{\mathcal O_K}(L)\), then
\[
h_{b,X}(L')\le h_{b,X}(L).
\]

<!-- lean: Formalism.HN.gramBlock -->
**Theorem (Gram block determinant).** Let \(P\) and \(\iota\) be finite types with decidable equality. Let \(E,E'\) be finite-dimensional real inner-product spaces. For each \(p\in P\), let \(E_p\le E\) and \(E'_p\le E'\) be subspaces that are pairwise orthogonal in their respective spaces. Let \(T:E\to E'\) be real-linear and satisfy \(T(E_p)\subseteq E'_p\) and
\[
\lVert T x\rVert\le c_p\lVert x\rVert
\qquad (x\in E_p)
\]
with \(c_p\ge 0\). Let \(W\le E\) be a subspace with
\[
W=\bigvee_{p\in P}(W\cap E_p),
\]
and let \(u:\iota\to E\) be a real basis of \(W\). Then
\[
\det G(Tu_i)
\le
\Bigl(\prod_{p\in P} c_p^{2\dim(W\cap E_p)}\Bigr)\det G(u_i),
\]
where \(G\) denotes the Gram matrix. If, in addition, for every \(p\) the map \(T\) scales the inner product on \(E_p\) by \(c_p^2\), i.e.
\[
\langle T x,T y\rangle=c_p^2\langle x,y\rangle
\qquad (x,y\in E_p),
\]
then equality holds.

<!-- lean: Formalism.HN.rescaleCovol -->
**Theorem (Rescaling of covolume).** Let \(K\) be a totally complex number field with a star-ring structure, \(b\) a \(K\)-basis, \(X\) a family of complex matrices at the infinite places with nonzero determinants, and \(c_v>0\) for each infinite place \(v\). For every finitely generated \(\mathcal O_K\)-submodule \(N\le V\),
\[
\operatorname{covol}_{b,(c_v X_v)}(N)
=
\Bigl(\prod_v c_v\Bigr)^{-2\operatorname{rk}_{\mathcal O_K}(N)}
\operatorname{covol}_{b,X}(N).
\]

<!-- lean: Formalism.HN.twist -->
**Theorem (Twist by positive scalars).** Let \(K\) be a totally complex number field with a star-ring structure, \(b\) a \(K\)-basis, \(X\) a family of complex matrices at the infinite places with nonzero determinants, and \(c_v>0\) for each infinite place \(v\). Put \(X'_v=c_v X_v\) and
\[
\tau=\frac{1}{n_\infty(K)}\sum_v \log c_v.
\]
For every finitely generated \(\mathcal O_K\)-submodule \(L\le V\), if \(L\neq 0\) then
\[
\operatorname{sl}_{X'}(L)=\operatorname{sl}_X(L)+\tau,
\]
and
\[
\mu_{\max}^{X'}(L)=\mu_{\max}^{X}(L)+\tau,
\qquad
\mu_{\min}^{X'}(L)=\mu_{\min}^{X}(L)+\tau,
\]
while the defect invariants satisfy
\[
\operatorname{muDef}_{X'}(L)=\operatorname{muDef}_X(L)+2\tau,
\]
with the same shift by \(2\tau\) holding for the maximal and minimal defect invariants. Moreover, for every finitely generated \(\mathcal O_K\)-submodule \(L\le V\) (including \(L=0\)) and every real \(\theta\),
\[
\operatorname{HN}_{X'}(L,\theta+\tau)
=
\operatorname{HN}_X(L,\theta).
\]

<!-- lean: Formalism.HN.slopeIneqMean -->
**Theorem (Slope inequality for mean defects).** Let \(K\) be a totally complex number field with a star-ring structure. Let \(V,W\) be \(K\)-vector spaces with compatible \(\mathcal O_K\)-module structures, with bases \(b,b'\) and matrix families \(X,X'\) having nonzero determinants at all infinite places. Let \(\phi:V\to W\) be \(K\)-linear, let \(A\le V\) be finitely generated, and assume \(\phi(A)\neq 0\). Let \(h_{\mathrm{map}}\) be the height defect of the map \(\phi\). Then
\[
\operatorname{muMinDef}_{b,X}(A)-h_{\mathrm{map}}
\le
\operatorname{muMinDef}_{b',X'}(\phi(A)).
\]
For every finitely generated \(B\le W\) with \(\phi(A)\le B\),
\[
\operatorname{muMinDef}_{b,X}(A)
\le
\operatorname{muMaxDef}_{b',X'}(B)+h_{\mathrm{map}},
\]
and if \(\phi\) is injective on \(A\), then also
\[
\operatorname{muMaxDef}_{b,X}(A)
\le
\operatorname{muMaxDef}_{b',X'}(B)+h_{\mathrm{map}}.
\]

<!-- lean: Formalism.HN.htGram -->
**Theorem (Height as a Gram determinant).** Let \(K\) be a totally complex number field with a star-ring structure, \(b\) a \(K\)-basis, and \(X\) a family of complex matrices at the infinite places with nonzero determinants. Let \(e_1,\dots,e_j\in V\) be \(K\)-linearly independent, and let
\[
L_0=\sum_{i=1}^j \mathcal O_K e_i.
\]
Then
\[
h_{b,X}(L_0)
=
\prod_{v\mid\infty}\Re\det G_v(b,X,v;e_1,\dots,e_j),
\]
where \(G_v\) is the Gram matrix of the \(e_i\) at the infinite place \(v\). Moreover, for every finitely generated \(L\le V\) with \(L_0\le L\) and \(\operatorname{rk}_{\mathcal O_K}(L)=j\),
\[
h_{b,X}(L)\cdot [L:L_0]=h_{b,X}(L_0),
\]
where \([L:L_0]\) is the index of \(L_0\) in \(L\) as additive groups.

<!-- lean: Formalism.HN.htImage -->
**Theorem (Height of an image).** Let \(K\) be a totally complex number field with a star-ring structure. Let \(V,W\) be \(K\)-vector spaces with compatible \(\mathcal O_K\)-module structures, with bases \(b,b'\) and matrix families \(X,X'\) having nonzero determinants at all infinite places. Let \(\phi:V\to W\) be \(K\)-linear and let \(A\le V\) be finitely generated. Then \(A\cap\ker\phi\) is saturated in \(A\). Moreover,
\[
h_{b',X'}(\phi(A))
\le
\Bigl(\prod_{v\mid\infty}\operatorname{opNorm}_{v,b,X,b',X'}(\phi)^{2\operatorname{rk}_{\mathcal O_K}(\phi(A))}\Bigr)
h^Q_{b,X}(A,A\cap\ker\phi),
\]
where \(h^Q\) denotes quotient height and \(\operatorname{opNorm}\) denotes the operator norm at the infinite place.

<!-- lean: Formalism.HN.sizeIneq -->
**Theorem (Size inequality).** Let \(K\) be a totally complex number field with a star-ring structure. Let \(V,W\) be \(K\)-vector spaces with compatible \(\mathcal O_K\)-module structures, with bases \(b,b'\) and matrix families \(X,X'\) having nonzero determinants at all infinite places. Let \(\phi:V\to W\) be \(K\)-linear, and let \(A\le V\), \(B\le W\) be finitely generated with \(\phi(A)\le B\) and \(\phi(A)\neq 0\). Then
\[
\frac{\operatorname{leastSize}_{b',X'}(B)}
{\operatorname{largestSize}_{b,X}(A)}
\le
\Bigl(\prod_{v\mid\infty}\operatorname{opNorm}_{v,b,X,b',X'}(\phi)\Bigr)^{1/n_\infty(K)}.
\]

<!-- lean: Formalism.HN.rerealize -->
**Theorem (Realization invariance under isometry).** Let \(K\) be a number field with a star-ring structure. Let \(V,V''\) be \(K\)-vector spaces with bases \(b,b''\) and matrix families \(X,X''\) having nonzero determinants at all infinite places. Let \(\psi:V\to V''\) be an injective \(K\)-linear map preserving the norm at every infinite place:
\[
\operatorname{normAt}_{b'',X''}(v,\psi x)
=
\operatorname{normAt}_{b,X}(v,x)
\qquad (x\in V,\ v\mid\infty).
\]
Then for every finitely generated \(A\le V\), the image \(\psi(A)\) has the same height, size, slope, maximal slope, minimal slope, least size, and largest size as \(A\):
\[
h_{b'',X''}(\psi(A))=h_{b,X}(A),
\]
\[
\operatorname{size}_{b'',X''}(\psi(A))=\operatorname{size}_{b,X}(A),
\]
\[
\operatorname{sl}_{b'',X''}(\psi(A))=\operatorname{sl}_{b,X}(A),
\]
\[
\mu_{\max}^{b'',X''}(\psi(A))=\mu_{\max}^{b,X}(A),
\qquad
\mu_{\min}^{b'',X''}(\psi(A))=\mu_{\min}^{b,X}(A),
\]
and similarly for the least and largest sizes.

<!-- lean: Formalism.HN.quotRealize -->
**Theorem (Quotient realization).** Let \(K\) be a totally complex number field with a star-ring structure, \(b\) a \(K\)-basis, and \(X\) a family of complex matrices at the infinite places with nonzero determinants. Let \(A\le V\) be finitely generated and let \(S\le A\) be saturated in \(A\). Then there exist a finite index set \(\kappa\), a \(K\)-basis \(b''\) of the quotient \(V/\operatorname{span}_K(S)\), and a family \(X''\) of complex matrices at the infinite places with nonzero determinants such that the norm on the quotient at each infinite place is the norm of the orthogonal projection onto the orthogonal complement of the coordinate span of \(S\) in the \(v\)-coordinate Hermitian space. Moreover, for every submodule \(N\) with \(S\le N\le A\),
\[
h^Q_{b,X}(N,S)
=
h_{b'',X''}\bigl(N/\operatorname{span}_K(S)\bigr),
\qquad
\operatorname{sizeQ}_{b,X}(N,S)
=
\operatorname{size}_{b'',X''}\bigl(N/\operatorname{span}_K(S)\bigr).
\]

<!-- lean: Formalism.HN.theoremFSharp -->
**Theorem (Sharp frame theorem).** Let \(K\) be a totally complex number field with a star-ring structure. Let \(W\) be a \(K\)-vector space with an \(\mathcal O_K\)-module structure compatible with scalar extension. Let \(\kappa,\kappa_1,I\) be finite types with decidable equality, with \(I\) nonempty. For each \(i\in I\), let \(V_i\) be a \(K\)-vector space with an \(\mathcal O_K\)-module structure compatible with scalar extension, and let \(\iota_i\) be a finite type with decidable equality. Let \(b'\) be a \(K\)-basis of \(W\) indexed by \(\kappa\), and let \(X'\) be a family of complex matrices at the infinite places with \(\det X'_w\ne0\) for every infinite place \(w\). For each \(i\), let \(b_i\) be a \(K\)-basis of \(V_i\) indexed by \(\iota_i\), and let \(X_i\) be a family of complex matrices at the infinite places with \(\det X_{i,w}\ne0\) for every infinite place \(w\). Let \(C\le W\) be a finitely generated \(\mathcal O_K\)-submodule spanning \(W\) over \(K\). For each \(i\), let \(N_i\le V_i\) be a finitely generated \(\mathcal O_K\)-submodule spanning \(V_i\) over \(K\), let \(B_i:V_i\to W\) be a \(K\)-linear map, and let \(h_i\in\mathbb R\). Assume
\[
0<\sum_{i\in I}\#\iota_i,
\]
and assume that \(B_i(N_i)\le C\) for all \(i\). Assume further that for every \(i\) with \(B_i\ne0\),
\[
\operatorname{htMap}_{b_i,X_i,b',X'}(B_i)\le h_i.
\]
Let \(v\) be an infinite place with embedding \(\iota_v:K\to\mathbb C\). Let \(Y_i\in M_{\iota_i}(\mathbb C)\) and \(Y'\in M_\kappa(\mathbb C)\) be invertible complex matrices (\(\det Y_i\ne0\) for all \(i\) and \(\det Y'\ne0\)). Let \(\mathrm{Ball}_i\) be complex matrices of size \((\kappa\oplus\kappa_1)\times\iota_i\) (identified with \(\mathbb C\)-linear maps \(\mathbb C^{\iota_i}\to\mathbb C^{\kappa\oplus\kappa_1}\) with the Euclidean inner products), and let \(\gamma:I\to\mathbb R\), \(s,u,HH,e,\eta,\delta\in\mathbb R\). Assume:
\[
s\Bigl(\sum_{i\in I}\#\iota_i\Bigr)
\le
\sum_{i\in I}\#\iota_i\bigl(\operatorname{muDef}_{b_i,X_i}(N_i)-h_i\bigr),
\]
\[
0\le u,
\qquad
\forall i\in I,\quad \operatorname{muMaxDef}_{b_i,X_i}(N_i)-h_i\le s+u,
\]
\[
s-\operatorname{muMinDef}_{b',X'}(C)\le HH,
\qquad
0\le HH,
\]
\[
0\le\delta<1,
\qquad
(1-\delta)\#(\kappa\oplus\kappa_1)\le \#\kappa,
\]
the block equality for the \(\kappa\)-block of \(\mathrm{Ball}_i\): for all \(i\in I\), \(k\in\kappa\), and \(j\in\iota_i\),
\[
\mathrm{Ball}_i(\mathrm{inl}(k),j)
=
\bigl(Y'^{-1}\,\iota_v\bigl(\operatorname{Mat}_{b_i,b'}(B_i)\bigr)\,Y_i\bigr)_{k,j},
\]
and the frame hypotheses:
\[
\forall i\in I,\quad \gamma_i>0,
\qquad
0\le e\le \frac{1}{4},
\qquad
0\le \eta,
\]
\[
\sum_{i\in I}\operatorname{hs}_2\bigl(\operatorname{frK}_{\gamma_i}(\mathrm{Ball}_i)-\operatorname{id}\bigr)
\le
e\sum_{i\in I}\#\iota_i,
\]
\[
\operatorname{Re}\operatorname{tr}\bigl(\operatorname{frQ}_\gamma(\mathrm{Ball})^2\bigr)
\le
(1+\eta)\frac{\bigl(\operatorname{Re}\operatorname{tr}(\operatorname{frQ}_\gamma(\mathrm{Ball}))\bigr)^2}{\#(\kappa\oplus\kappa_1)}.
\]
Then
\[
s-(1-\delta)^{-1}\Bigl(4u\log\Bigl(1+\frac{HH}{u}\Bigr)+(\eta+4\sqrt{e})\,HH\Bigr)
\le
\operatorname{muDef}_{b',X'}(C).
\]

<!-- lean: Formalism.HN.theoremF -->
**Theorem (Logarithmic-ideal frame theorem).** Under the exact same data and hypotheses as the sharp frame theorem above, one has
\[
s-\log(\# I)-(1-\delta)^{-1}\Bigl(4u\log\Bigl(1+\frac{HH}{u}\Bigr)+(\eta+4\sqrt{e})\,HH\Bigr)
\le
\operatorname{muDef}_{b',X'}(C).
\]

<!-- lean: Formalism.HN.dualPl -->
**Theorem (Dual polygon identity).** Let \(K\) be a totally complex number field with a star-ring structure, \(b\) a \(K\)-basis, and \(X\) a family of complex matrices at the infinite places with nonzero determinants. Let \(A\le V\) be finitely generated and satisfy \(\operatorname{span}_K(A)=V\). Let \(A^\vee\) be the dual lattice in the dual \(K\)-vector space. Then \(A^\vee\) is finitely generated and spans its dual space over \(K\). With respect to the dual basis \(b^\vee\) and the dual frame \(X^\vee\),
\[
h_{b^\vee,X^\vee}(A^\vee)=h_{b,X}(A)^{-1},
\]
\[
\operatorname{size}_{b^\vee,X^\vee}(A^\vee)=\operatorname{size}_{b,X}(A)^{-1},
\]
\[
\operatorname{leastSize}_{b^\vee,X^\vee}(A^\vee)
=
\operatorname{largestSize}_{b,X}(A)^{-1},
\]
\[
\operatorname{largestSize}_{b^\vee,X^\vee}(A^\vee)
=
\operatorname{leastSize}_{b,X}(A)^{-1},
\]
and the double dual of \(A\) under the evaluation map is \(A\) itself.
