---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/IsCompactInvariantOrthogonalInf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the highest-weight and Casimir-operator machinery for a finite family of complex linear endomorphisms \(F_{ab}\) indexed by an ordered finite set and preserving two blocks determined by a label function \(\epsilon\). The main results are: finite-dimensional stable submodules decompose orthogonally into cyclic spans of highest-weight vectors; the isotypic parts attached to a set of weights and its complement split a finite-dimensional stable submodule orthogonally; and the Casimir operator is scalar on highest-weight cyclic spans, yielding a weight bound and a uniform norm bound for its expectation. The central idea is to use highest-weight vectors, their cyclic spans under the block-preserving operators, and stability of orthogonal complements under the block-adjointness condition to run a finite-dimensional induction.

**Setting and notation.** Let \(I_n\) be the ordered set with \(n\) elements, and let \(\epsilon:I_n\to\{0,1\}\) assign a block label to each index. Write \(\epsilon_a=\epsilon(a)\). Let \(V\) be a complex vector space; when an inner product or norm appears, \(V\) is a complex inner product space. For each \(a,b\in I_n\), let \(F_{ab}:V\to V\) be complex linear. We write \(F_{ab}F_{cd}=F_{ab}\circ F_{cd}\), meaning apply \(F_{cd}\) first and then \(F_{ab}\).

The block commutation relation is: for all \(a,b,c,d\in I_n\), if \(\epsilon_a=\epsilon_b\) and \(\epsilon_c=\epsilon_d\), then
\[
F_{ab}F_{cd}-F_{cd}F_{ab}=\delta_{bc}F_{ad}-\delta_{da}F_{cb},
\]
where \(\delta\) is the Kronecker delta. The block-adjointness condition is: for all \(a,b\in I_n\) with \(\epsilon_a=\epsilon_b\), and all \(x,y\in V\),
\[
\langle F_{ab}x,y\rangle=\langle x,F_{ba}y\rangle.
\]
A complex submodule \(S\le V\) is stable if \(F_{ab}S\subseteq S\) whenever \(\epsilon_a=\epsilon_b\). For \(K\le V\), \(K^\perp\) denotes its orthogonal complement.

A vector \(w\in V\) has weight \(\mu:I_n\to\mathbb R\) if \(F_{aa}w=\mu_a w\) for every \(a\), where \(\mu_a\) is viewed as a real scalar. It is a highest-weight vector of weight \(\mu\) if it has weight \(\mu\) and \(F_{ab}w=0\) whenever \(a<b\) and \(\epsilon_a=\epsilon_b\). For \(x\in V\), let \(Z_x\) be the smallest stable submodule containing \(x\), i.e. the intersection of all stable submodules containing \(x\). The Casimir operator is
\[
\mathcal C=\sum_{\substack{a,b\in I_n\\ \epsilon_a=\epsilon_b}} F_{ab}\circ F_{ba},
\]
where each summand applies \(F_{ba}\) first and then \(F_{ab}\).

Define \(\rho:I_n\to\mathbb R\) by
\[
\rho_a=\frac12\Bigl(\#\{b\in I_n:a<b,\ \epsilon_b=\epsilon_a\}
-\#\{b\in I_n:b<a,\ \epsilon_b=\epsilon_a\}\Bigr).
\]
For \(u:I_n\to\mathbb R\), put \(q(u)=\sum_a u_a^2\), and for a weight \(\mu\) put
\[
\kappa(\mu)=q(\mu+\rho)-q(\rho).
\]

We record the following global properties used below. The Casimir-span property \(P_{\mathrm{Cas}}\) says that whenever the block commutation relation holds, \(x\) is highest weight \(\mu\), and \(y\in Z_x\), then \(\mathcal C y=\kappa(\mu)y\). The weight-bound property \(P_{\mathrm{Wt}}\) says that under block commutation and block-adjointness, if \(x\) is highest weight \(\mu\), \(y\in Z_x\) is nonzero, and \(y\) has weight \(\nu\), then \(q(\nu)\le\kappa(\mu)\). The highest-weight existence property \(P_{\mathrm{Hi}}\) says that under block commutation and block-adjointness, every nonzero finite-dimensional stable submodule contains a nonzero highest-weight vector. The orthogonality property \(P_{\mathrm{Orth}}\) says that under block commutation and block-adjointness, cyclic spans of highest-weight vectors with distinct weights are orthogonal. The decomposition property \(P_{\mathrm{Dec}}\) says that under block commutation and block-adjointness, every finite-dimensional stable submodule is the join of finitely many pairwise orthogonal cyclic spans of nonzero highest-weight vectors. For a set \(T\subseteq\mathbb R^{I_n}\) of weights, the isotypic part \(\mathcal I_T(S)\) is the join of all \(Z_y\) with \(y\in S\) highest weight and with some weight in \(T\). The isotypic-splitting property \(P_{\mathrm{Iso}}\) says that, under block commutation and block-adjointness, for every finite-dimensional stable \(S\) and every \(T\), the submodules \(\mathcal I_T(S)\) and \(\mathcal I_{T^c}(S)\) are orthogonal and their join is \(S\). Finally, the Casimir-bound property \(P_{\mathrm{CasB}}\) says that under block commutation and block-adjointness, for every finite-dimensional stable \(S\) and every \(R\ge0\), if every nonzero weight vector \(y\in S\) with weight \(\mu\) satisfies \(|\mu_a|\le R\) for all \(a\), then for every \(y\in S\),
\[
\operatorname{Re}\langle y,\mathcal C y\rangle\le n(R+n)^2\lVert y\rVert^2,
\]
where \(n\) is viewed as a real number.

<!-- lean: Formalism.REAL.mem_compactSpan_self -->
**Lemma 1 (Every vector lies in its cyclic span).** Let \(V\) be a complex vector space, and let \(n,\epsilon,F\) be as above. For every \(x\in V\), one has \(x\in Z_x\).

**Proof.** By definition, \(Z_x\) is the intersection of all stable submodules containing \(x\). Each such submodule contains \(x\), so \(x\) belongs to their intersection. \(\square\)

<!-- lean: Formalism.REAL.compactSpan_le_of_mem -->
**Lemma 2 (Minimality of the cyclic span).** If \(S\le V\) is stable and \(x\in S\), then \(Z_x\le S\).

**Proof.** The stable submodule \(S\) is one of the submodules whose intersection defines \(Z_x\). Hence the intersection is contained in \(S\). \(\square\)

<!-- lean: Formalism.REAL.compactSpan_isCompactInvariant -->
**Lemma 3 (The cyclic span is stable).** For every \(x\in V\), the submodule \(Z_x\) is stable.

**Proof.** Let \(y\in Z_x\) and let \(\epsilon_a=\epsilon_b\). For every stable submodule \(S\) containing \(x\), we have \(y\in S\), hence \(F_{ab}y\in S\) by stability of \(S\). Therefore \(F_{ab}y\) lies in every stable submodule containing \(x\), so \(F_{ab}y\in Z_x\). \(\square\)

<!-- lean: Formalism.REAL.inner_compactCasimir_self -->
**Lemma 4 (Casimir expectation as a sum of squared norms).** Let \(V\) be a complex inner product space, and assume the block-adjointness condition. For every \(y\in V\),
\[
\langle y,\mathcal C y\rangle
=
\Bigl(\sum_{\substack{a,b\in I_n\\ \epsilon_a=\epsilon_b}}
\lVert F_{ba}y\rVert^2\Bigr),
\]
where the real number on the right is viewed as a complex number.

**Proof.** Expand \(\mathcal C\) and use additivity of the inner product. For a pair with \(\epsilon_a=\epsilon_b\), the block-adjointness condition applied with indices \(b,a\) gives
\[
\langle y,F_{ab}(F_{ba}y)\rangle
=
\langle F_{ba}y,F_{ba}y\rangle
=
\lVert F_{ba}y\rVert^2.
\]
Pairs with \(\epsilon_a\ne\epsilon_b\) contribute zero by the definition of \(\mathcal C\). \(\square\)

<!-- lean: Formalism.REAL.kWtBound_of -->
**Theorem 5 (The Casimir-span hypothesis implies the weight bound).** If \(P_{\mathrm{Cas}}\) holds, then \(P_{\mathrm{Wt}}\) holds.

**Proof.** Assume the block commutation relation and block-adjointness, let \(x\) be highest weight \(\mu\), let \(0\ne y\in Z_x\) have weight \(\nu\). By \(P_{\mathrm{Cas}}\), using the block commutation relation and the highest-weight hypothesis, \(\mathcal C y=\kappa(\mu)y\). Lemma 4, which uses block-adjointness, gives
\[
\kappa(\mu)\lVert y\rVert^2
=
\sum_{\substack{a,b\in I_n\\ \epsilon_a=\epsilon_b}}
\lVert F_{ba}y\rVert^2.
\]
Since \(y\) has weight \(\nu\), \(F_{aa}y=\nu_a y\), so
\[
q(\nu)\lVert y\rVert^2
=
\sum_a \lVert F_{aa}y\rVert^2
\le
\sum_{\substack{a,b\in I_n\\ \epsilon_a=\epsilon_b}}
\lVert F_{ba}y\rVert^2
=
\kappa(\mu)\lVert y\rVert^2.
\]
Because \(y\ne0\), \(\lVert y\rVert^2>0\), so \(q(\nu)\le\kappa(\mu)\). \(\square\)

<!-- lean: Formalism.REAL.isCompactInvariant_orthogonal_inf -->
**Lemma 6 (Stability of the orthogonal intersection).** Assume the block-adjointness condition. If \(K\) and \(S\) are stable submodules, then \(K^\perp\cap S\) is stable.

**Proof.** Let \(y\in K^\perp\cap S\) and let \(\epsilon_a=\epsilon_b\). Since \(S\) is stable, \(F_{ab}y\in S\). To see that \(F_{ab}y\in K^\perp\), take \(z\in K\). By block-adjointness,
\[
\langle z,F_{ab}y\rangle=\langle F_{ba}z,y\rangle.
\]
Since \(K\) is stable and \(\epsilon_b=\epsilon_a\), we have \(F_{ba}z\in K\). Because \(y\in K^\perp\), the last inner product is zero. Thus \(F_{ab}y\in K^\perp\), and so \(F_{ab}y\in K^\perp\cap S\). \(\square\)

<!-- lean: Formalism.REAL.compactDecomposition_of_finrank -->
**Theorem 7 (Finite-dimensional highest-weight decomposition).** Assume \(P_{\mathrm{Hi}}\). Let \(V\) be a complex inner product space, and assume the block commutation relation and block-adjointness. Let \(d\) be a natural number and let \(S\le V\) be a stable submodule with \(\dim_{\mathbb C}S=d\) and finite complex dimension. Then there exist a natural number \(m\), nonzero vectors \(x_i\in S\), and weights \(\mu_i\), such that each \(x_i\) is highest weight \(\mu_i\), the cyclic spans \(Z_{x_i}\) are pairwise orthogonal, and
\[
\bigvee_{i} Z_{x_i}=S.
\]

**Proof.** Induct on \(d\). If \(S=0\), take \(m=0\); the empty join is \(0\). If \(S\ne0\), \(P_{\mathrm{Hi}}\), which uses the block commutation relation and block-adjointness, gives a nonzero highest-weight vector \(x\in S\) with weight \(\mu\). Let \(Z=Z_x\). Lemma 2 gives \(Z\le S\), so \(Z\) is finite-dimensional because \(S\) is. Lemma 3 says \(Z\) is stable, and Lemma 6, using block-adjointness, says \(Z^\perp\cap S\) is stable. This intersection is strictly smaller than \(S\): if \(Z^\perp\cap S=S\), then \(x\in Z^\perp\), and since \(x\in Z\) and \(x\ne0\), positive-definiteness of the inner product gives a contradiction. Hence \(\dim_{\mathbb C}(Z^\perp\cap S)<d\). By induction, \(Z^\perp\cap S\) is the join of finitely many pairwise orthogonal cyclic spans of nonzero highest-weight vectors. Adding \(x\) to this family gives the desired family. The standard orthogonal projection onto the finite-dimensional subspace \(Z\) gives \(S=Z+(Z^\perp\cap S)\), which yields the required join equality. \(\square\)

<!-- lean: Formalism.REAL.kDecomp_of -->
**Theorem 8 (Decomposition from highest-weight existence and orthogonality).** If \(P_{\mathrm{Hi}}\) and \(P_{\mathrm{Orth}}\) hold, then \(P_{\mathrm{Dec}}\) holds.

**Proof.** Let \(S\) be a finite-dimensional stable submodule under the block commutation and block-adjointness hypotheses. Apply Theorem 7 with \(d=\dim_{\mathbb C}S\). The resulting finite family of highest-weight vectors has pairwise orthogonal cyclic spans whose join is \(S\), which is precisely the conclusion of \(P_{\mathrm{Dec}}\). \(\square\)

<!-- lean: Formalism.REAL.compactSpan_le_isotypicPart -->
**Lemma 9 (A highest-weight cyclic span lies in its isotypic part).** Let \(V\) be a complex vector space, let \(T\subseteq\mathbb R^{I_n}\) be a set of weights, and let \(S\le V\). If \(y\in S\), \(\mu\in T\), and \(y\) is highest weight \(\mu\), then \(Z_y\le\mathcal I_T(S)\).

**Proof.** By definition, \(\mathcal I_T(S)\) is the join of the cyclic spans \(Z_z\) over all highest-weight vectors \(z\in S\) whose weight lies in \(T\). The vector \(y\) is one such vector, so \(Z_y\) is one of the submodules in the join. \(\square\)

<!-- lean: Formalism.REAL.isotypicPart_le -->
**Lemma 10 (The isotypic part lies in the ambient stable submodule).** If \(S\le V\) is stable, then \(\mathcal I_T(S)\le S\).

**Proof.** Every generator \(y\) used in the definition of \(\mathcal I_T(S)\) lies in \(S\). By Lemma 2, \(Z_y\le S\). Therefore the join of all such cyclic spans is contained in \(S\). \(\square\)

<!-- lean: Formalism.REAL.kIsoSplit_of -->
**Theorem 11 (Isotypic splitting).** If \(P_{\mathrm{Dec}}\) and \(P_{\mathrm{Orth}}\) hold, then \(P_{\mathrm{Iso}}\) holds.

**Proof.** Let \(S\) be finite-dimensional and stable, and let \(T\) be a set of weights. To prove orthogonality of \(\mathcal I_T(S)\) and \(\mathcal I_{T^c}(S)\), it suffices to check generators: take \(y\in S\) highest weight \(\mu\in T\) and \(z\in S\) highest weight \(\nu\in T^c\). Then \(\mu\ne\nu\), so \(P_{\mathrm{Orth}}\), which uses block commutation and block-adjointness, implies that every vector in \(Z_y\) is orthogonal to every vector in \(Z_z\). Passing to joins gives \(\mathcal I_T(S)\perp\mathcal I_{T^c}(S)\).

For the join equality, use \(P_{\mathrm{Dec}}\) to write
\[
S=\bigvee_i Z_{x_i},
\]
where each \(x_i\in S\) is a nonzero highest-weight vector with weight \(\mu_i\). If \(\mu_i\in T\), Lemma 9 gives \(Z_{x_i}\le\mathcal I_T(S)\); otherwise \(Z_{x_i}\le\mathcal I_{T^c}(S)\). Hence \(S\le \mathcal I_T(S)\vee\mathcal I_{T^c}(S)\). The reverse inclusion follows from Lemma 10 and stability of \(S\). \(\square\)

<!-- lean: Formalism.REAL.abs_compactHalfSum_le -->
**Lemma 12 (Bound for the half-sum of root counts).** For every \(n\), every \(\epsilon:I_n\to\{0,1\}\), and every \(a\in I_n\),
\[
|\rho_a|\le n,
\]
where \(n\) is viewed as a real number.

**Proof.** Let
\[
A=\#\{b\in I_n:a<b,\ \epsilon_b=\epsilon_a\},\qquad
B=\#\{b\in I_n:b<a,\ \epsilon_b=\epsilon_a\}.
\]
Both \(A\) and \(B\) lie between \(0\) and \(n\). Hence \(|A-B|\le n\), and therefore
\[
|\rho_a|=\frac12|A-B|\le \frac n2\le n.
\]
\(\square\)

<!-- lean: Formalism.REAL.compactCasimirValue_le -->
**Lemma 13 (Bound for the Casimir eigenvalue).** For every \(n\), \(\epsilon\), weight \(\mu:I_n\to\mathbb R\), and real \(R\), if \(|\mu_a|\le R\) for all \(a\), then
\[
\kappa(\mu)\le n(R+n)^2.
\]

**Proof.** Since
\[
\kappa(\mu)=q(\mu+\rho)-q(\rho)\le q(\mu+\rho),
\]
it suffices to bound \(q(\mu+\rho)\). For each \(a\), Lemma 12 gives \(|\rho_a|\le n\), so
\[
|\mu_a+\rho_a|\le |\mu_a|+|\rho_a|\le R+n.
\]
Thus \((\mu_a+\rho_a)^2\le (R+n)^2\) for each \(a\), and summing over the \(n\) indices gives
\[
q(\mu+\rho)\le n(R+n)^2.
\]
\(\square\)

<!-- lean: Formalism.REAL.kCasBound_of -->
**Theorem 14 (Uniform Casimir bound on a stable finite-dimensional submodule).** If \(P_{\mathrm{Dec}}\), \(P_{\mathrm{Cas}}\), and \(P_{\mathrm{Orth}}\) hold, then \(P_{\mathrm{CasB}}\) holds.

**Proof.** Let \(S\) be finite-dimensional and stable, let \(R\ge0\), and assume every nonzero weight vector \(y\in S\) with weight \(\mu\) satisfies \(|\mu_a|\le R\) for all \(a\). Take \(y\in S\). By \(P_{\mathrm{Dec}}\), using block commutation and block-adjointness, there are nonzero highest-weight vectors \(x_i\in S\) with weights \(\mu_i\) such that the cyclic spans \(Z_{x_i}\) are pairwise orthogonal and \(S=\bigvee_i Z_{x_i}\). Since the family is finite, write \(y=\sum_i v_i\) with \(v_i\in Z_{x_i}\). By \(P_{\mathrm{Cas}}\), \(\mathcal C v_i=\kappa(\mu_i)v_i\) for each \(i\), so
\[
\mathcal C y=\sum_i \kappa(\mu_i)v_i.
\]
Orthogonality of the \(Z_{x_i}\) gives
\[
\lVert y\rVert^2=\sum_i \lVert v_i\rVert^2,
\qquad
\langle y,\mathcal C y\rangle
=
\sum_i \kappa(\mu_i)\lVert v_i\rVert^2.
\]
Each \(x_i\) is a nonzero weight vector in \(S\) with weight \(\mu_i\), so the assumed weight bound gives \(|\mu_i,a|\le R\) for all \(a\). Lemma 13 yields
\[
\kappa(\mu_i)\le n(R+n)^2.
\]
Therefore
\[
\operatorname{Re}\langle y,\mathcal C y\rangle
\le
n(R+n)^2\sum_i \lVert v_i\rVert^2
=
n(R+n)^2\lVert y\rVert^2.
\]
This is exactly the conclusion of \(P_{\mathrm{CasB}}\). \(\square\)
