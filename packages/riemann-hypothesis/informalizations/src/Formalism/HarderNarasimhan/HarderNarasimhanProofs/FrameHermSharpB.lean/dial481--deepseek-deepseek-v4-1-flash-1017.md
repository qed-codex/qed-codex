---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/FrameHermSharpB.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes the Harder–Narasimhan step for lattices in finite-dimensional real inner-product spaces, together with several slope and normalization identities used in the argument. The main structural theorem is that the supremum of all nonzero submodules whose minimal slope is at least a given threshold satisfies the four defining properties of a Harder–Narasimhan step. The central supporting idea is the slope polygon: the ordered slope list records the jumps in the ranks of these steps, so counting slopes below a threshold is the same as computing a rank difference. The module also proves a combinatorial averaging inequality, identifies the number-field normalizing constant, and evaluates an elementary interval integral.

Throughout, let \(E\) be a finite-dimensional real inner-product space, \(R\) a ring, \(V\) an \(R\)-module, and \(\rho:V\to E\) an additive homomorphism. For a submodule \(N\le V\), write \(\rho(N)=\{\rho(x):x\in N\}\subseteq E\) for its image \(\mathbb Z\)-submodule; its rank is \(\operatorname{rk}_{\rho}(N)=\operatorname{finrank}_{\mathbb Z}(\rho(N))\), its covolume is \(\operatorname{covol}(\rho(N))=\sqrt{\det(\langle v_i,v_j\rangle)}\) for a \(\mathbb Z\)-basis \((v_i)\) when \(\rho(N)\) is discrete (and \(0\) otherwise), and its degree is \(\deg_{\rho}(N)=-\log\operatorname{covol}(\rho(N))\). The slope is
\[
\operatorname{sl}_{\rho}(N)=\frac{\deg_{\rho}(N)}{\operatorname{rk}_{\rho}(N)}
\]
(taking value \(0\) when \(\operatorname{rk}_{\rho}(N)=0\)). A submodule \(N\subseteq L\) is saturated in \(L\) (with respect to \(\rho\)) if \(\rho(L)\cap\operatorname{span}_{\mathbb R}\rho(N)=\rho(N)\), i.e., every vector of \(L\) whose image under \(\rho\) lies in the real span of \(\rho(N)\) has its image in \(\rho(N)\) (equivalently, belongs to \(N\) when \(\rho\) is injective on \(L\)). The pair \((\rho,L)\) satisfies the lattice condition if \(\rho\) is injective on \(L\) and the image \(\rho(L)\) is discrete in \(E\).

For a lattice \(L\), define
\[
\mu_{\max,\rho}(L)=\sup\{\operatorname{sl}_{\rho}(N):N\le L,\ N\ne 0\},
\]
and
\[
\mu_{\min,\rho}(L)=\inf\{\operatorname{sl}(Q(\rho(L),\rho(N))):N\subsetneq L \text{ saturated in } L\},
\]
where \(Q(\rho(L),\rho(N))\) is the projected quotient lattice obtained as the image of \(\rho(L)\) under orthogonal projection onto \((\operatorname{span}_{\mathbb R}\rho(N))^\perp\), with \(\operatorname{sl}(M)=-\log\operatorname{covol}(M)/\operatorname{finrank}_{\mathbb Z}(M)\). The Harder–Narasimhan step at threshold \(\theta\) is
\[
\operatorname{HN}_{\theta}(\rho,L)
=
\bigvee\{N\le L:N\ne 0,\ \theta\le \mu_{\min,\rho}(N)\},
\]
the join being taken in the lattice of submodules. If \(\operatorname{rk}_{\rho}(L)=n\), the slope list is the function on \(j=0,\dots,n-1\) given by
\[
\operatorname{slList}_{\rho}(L)_j
=
\sup\{\theta:j<\operatorname{rk}_{\rho}(\operatorname{HN}_{\theta}(\rho,L))\}.
\]

<!-- lean: Formalism.HN.frameB_share -->
**Lemma 1 (Averaging bound).** Let \(I\) be a finite index set, let \(m_i\) be nonnegative integers, and let \(y_{ij}\) be real numbers for \(j=0,\dots,m_i-1\). Put
\[
M=\sum_i m_i,\qquad d_i=\bigl|\{j:y_{ij}<s-\tau\}\bigr|,\qquad D=\sum_i d_i.
\]
Assume \(u>0\), \(\tau\ge0\),
\[
M s\le \sum_i\sum_{j=0}^{m_i-1} y_{ij},
\]
and \(y_{ij}\le s+u\) for all \(i,j\). Then
\[
D\le M\frac{u}{u+\tau}.
\]

*Proof.* For each \(i\), the entries counted by \(d_i\) satisfy \(y_{ij}\le s-\tau\), while all remaining entries satisfy \(y_{ij}\le s+u\). Hence
\[
\sum_j y_{ij}
\le
d_i(s-\tau)+(m_i-d_i)(s+u).
\]
Summing over \(i\) gives
\[
\sum_i\sum_j y_{ij}
\le
M(s+u)-D(u+\tau).
\]
The hypothesis \(Ms\le\sum_{i,j}y_{ij}\) therefore yields
\[
Ms\le M(s+u)-D(u+\tau),
\]
so \(D(u+\tau)\le Mu\). Since \(u>0\) and \(\tau\ge0\), the denominator \(u+\tau\) is positive, and division gives the claim. \(\square\)

<!-- lean: Formalism.HN.frameB_count_lt -->
**Theorem 2 (Counting slopes below a threshold).** Let \((\rho,L)\) satisfy the lattice condition and let \(\theta\) be real. Then
\[
\bigl|\{j:\operatorname{slList}_{\rho}(L)_j<\theta\}\bigr|
=
\operatorname{rk}_{\rho}(L)-\operatorname{rk}_{\rho}(\operatorname{HN}_{\theta}(\rho,L)).
\]

*Proof.* The slope-polygon characterization for a lattice gives, for every real \(\theta\),
\[
\bigl|\{j:\theta\le \operatorname{slList}_{\rho}(L)_j\}\bigr|
=
\operatorname{rk}_{\rho}(\operatorname{HN}_{\theta}(\rho,L)).
\]
The slope list has exactly \(\operatorname{rk}_{\rho}(L)\) entries, and the complement of the set \(\{j:\theta\le \operatorname{slList}_{\rho}(L)_j\}\) is \(\{j:\operatorname{slList}_{\rho}(L)_j<\theta\}\). Taking complementary counts gives the displayed rank difference. \(\square\)

<!-- lean: Formalism.HN.frameB_hnStep -->
**Theorem 3 (Harder–Narasimhan step).** Let \((\rho,L)\) satisfy the lattice condition, and let \(\theta\) be real. Set \(S_\theta=\operatorname{HN}_{\theta}(\rho,L)\). Then:

1. \(S_\theta\) is saturated in \(L\).
2. If \(S_\theta\ne0\), then \(\theta\le\mu_{\min,\rho}(S_\theta)\).
3. If \(N\le L\), \(N\ne0\), and \(\theta\le\mu_{\min,\rho}(N)\), then \(N\le S_\theta\).
4. If \(N\) is a submodule with \(S_\theta\subsetneq N\le L\), then
\[
\deg_{\rho}(N)-\deg_{\rho}(S_\theta)
<
\theta\bigl(\operatorname{rk}_{\rho}(N)-\operatorname{rk}_{\rho}(S_\theta)\bigr).
\]

*Proof.* This is the Harder–Narasimhan existence theorem for the step defined as the join of all nonzero submodules of \(L\) whose minimal slope is at least \(\theta\). The four clauses follow from degree supermodularity, the slope characterization, the maximal slope-ratio principle, finiteness of the relevant slope set, and the basic and real saturation properties. The hypothesis \(\operatorname{IsLat}(\rho,L)\) supplies the lattice setting in which these principles apply. \(\square\)

For a number field \(K\) with a star-ring structure, let \(\mathcal O_K\) be its ring of integers, let \(\Delta_K\) be its discriminant, and let \([K:\mathbb Q]\) be its degree over \(\mathbb Q\). For the normalized constructions below, let \(V\) be a \(K\)-vector space and an \(\mathcal O_K\)-module with compatible scalar actions. For a finite index set \(\iota\), a \(K\)-basis \(b\) of \(V\) indexed by \(\iota\), a family of complex matrices \(X_w\) indexed by the infinite places \(w\) of \(K\), and an \(\mathcal O_K\)-submodule \(L\subseteq V\), let \(\rho_{b,X}:V\to E_{K,\iota}\) be the realization map into the Euclidean space indexed by \(w\in\operatorname{Inf}(K)\), \(i\in\iota\), and \(\varepsilon\in\{1,2\}\), obtained by applying the inverse matrices \(X_w^{-1}\) to the embedded coordinates in the basis \(b\) and separating real and imaginary parts. Define
\[
\mu_{\mathrm{def}}(b,X,L)=2\operatorname{sl}(\rho_{b,X},L)-\log2+\frac{\log|\Delta_K|}{[K:\mathbb Q]},
\]
and define \(\mu_{\max,\mathrm{def}}\) and \(\mu_{\min,\mathrm{def}}\) by the same formula with \(\mu_{\max}\) and \(\mu_{\min}\) in place of \(\operatorname{sl}\).

<!-- lean: Formalism.HN.slopeNormalisingConstant -->
**Definition 4 (Slope normalizing constant).** For a number field \(K\), define
\[
c(K)=-\log2+\frac{\log|\Delta_K|}{[K:\mathbb Q]}.
\]

<!-- lean: Formalism.HN.frameB_muDef -->
**Theorem 5 (Normalized slope).** With the notation above,
\[
\mu_{\mathrm{def}}(b,X,L)
=
2\operatorname{sl}(\rho_{b,X},L)+c(K).
\]

*Proof.* Unfolding the definitions, both sides are
\[
2\operatorname{sl}(\rho_{b,X},L)-\log2+\frac{\log|\Delta_K|}{[K:\mathbb Q]},
\]
using \(c(K)=-\log2+\frac{\log|\Delta_K|}{[K:\mathbb Q]}\). \(\square\)

<!-- lean: Formalism.HN.frameB_muMaxDef -->
**Theorem 6 (Normalized maximal slope).** With the notation above,
\[
\mu_{\max,\mathrm{def}}(b,X,L)
=
2\mu_{\max}(\rho_{b,X},L)+c(K).
\]

*Proof.* Unfolding the definitions, both sides are
\[
2\mu_{\max}(\rho_{b,X},L)-\log2+\frac{\log|\Delta_K|}{[K:\mathbb Q]},
\]
using \(c(K)=-\log2+\frac{\log|\Delta_K|}{[K:\mathbb Q]}\). \(\square\)

<!-- lean: Formalism.HN.frameB_muMinDef -->
**Theorem 7 (Normalized minimal slope).** With the notation above,
\[
\mu_{\min,\mathrm{def}}(b,X,L)
=
2\mu_{\min}(\rho_{b,X},L)+c(K).
\]

*Proof.* Unfolding the definitions, both sides are
\[
2\mu_{\min}(\rho_{b,X},L)-\log2+\frac{\log|\Delta_K|}{[K:\mathbb Q]},
\]
using \(c(K)=-\log2+\frac{\log|\Delta_K|}{[K:\mathbb Q]}\). \(\square\)

For a number field \(K\), let \(\operatorname{rk}_K(L)=\dim_K(K L)\), where \(K L\) is the \(K\)-span of \(L\) inside \(V\).

<!-- lean: Formalism.HN.frameB_rkK_top -->
**Theorem 8 (Rank of a top lattice).** With the star-ring structure on \(K\) fixed above, let \(V\) be a \(K\)-vector space and an \(\mathcal O_K\)-module compatibly, and let \(b\) be a \(K\)-basis of \(V\) indexed by a finite set \(\iota\). If \(L\subseteq V\) is an \(\mathcal O_K\)-submodule and \(K L=V\), then
\[
\operatorname{rk}_K(L)=|\iota|.
\]

*Proof.* By hypothesis \(K L=V\), so \(\operatorname{rk}_K(L)=\dim_K V\). Since \(b\) is a \(K\)-basis indexed by \(\iota\), \(\dim_K V=|\iota|\). \(\square\)

<!-- lean: Formalism.HN.frameB_ne_bot -->
**Theorem 9 (Top lattice is nonzero).** Under the same compatibility and star-ring assumptions, suppose \(V\) is nontrivial. If \(L\subseteq V\) is an \(\mathcal O_K\)-submodule with \(K L=V\), then \(L\ne0\).

*Proof.* If \(L=0\), then its \(K\)-span is \(0\). Since \(K L=V\), this would force \(V=0\), contradicting that \(V\) is nontrivial. Thus \(L\ne0\). \(\square\)

<!-- lean: Formalism.HN.frameB_sum_sl -->
**Theorem 10 (Sum of shifted slopes).** Let \((\rho,L)\) satisfy the lattice condition and suppose \(\operatorname{rk}_{\rho}(L)\ne0\). For every real \(\alpha\),
\[
\sum_{j=0}^{\operatorname{rk}_{\rho}(L)-1}
\bigl(2\operatorname{slList}_{\rho}(L)_j+\alpha\bigr)
=
\operatorname{rk}_{\rho}(L)
\bigl(2\operatorname{sl}_{\rho}(L)+\alpha\bigr).
\]

*Proof.* The slope-polygon characterization gives
\[
\sum_{j=0}^{\operatorname{rk}_{\rho}(L)-1}\operatorname{slList}_{\rho}(L)_j
=
\deg_{\rho}(L).
\]
Since \(\operatorname{rk}_{\rho}(L)\ne0\), the definition of slope gives
\[
\deg_{\rho}(L)=\operatorname{rk}_{\rho}(L)\operatorname{sl}_{\rho}(L).
\]
Therefore
\[
\sum_j(2\operatorname{slList}_{\rho}(L)_j+\alpha)
=
2\sum_j\operatorname{slList}_{\rho}(L)_j+\sum_j\alpha
=
2\operatorname{rk}_{\rho}(L)\operatorname{sl}_{\rho}(L)
+
\operatorname{rk}_{\rho}(L)\alpha,
\]
which is the claimed expression. \(\square\)

<!-- lean: Formalism.HN.frameB_integral -->
**Theorem 11 (Interval integral).** For real \(v>0\) and \(H\ge0\),
\[
\int_0^H 4\frac{v}{v+t}\,dt
=
4v\log\left(1+\frac{H}{v}\right).
\]

*Proof.* Since \(v>0\) and \(t\in[0,H]\), the denominator \(v+t\) is positive. Hence
\[
\int_0^H \frac{v}{v+t}\,dt
=
v\bigl[\log(v+t)\bigr]_{0}^{H}
=
v\log\left(\frac{v+H}{v}\right)
=
v\log\left(1+\frac{H}{v}\right).
\]
Multiplying by \(4\) gives the stated identity. \(\square\)
