---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/IdxRules.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We establish the elementary lattice-index rules over a Dedekind domain and specialize them to lattices in vector spaces over number fields: monotonicity of the local index in the second lattice, the scaling formula, the truncation inequality, invariance under injective linear transport, and closure of full lattices under intersections with nonzero scalings.

Let \(R\) be a commutative Dedekind domain with fraction field \(K\), and write \(R^\circ\) for the nonzero divisors of \(R\). For an \(R\)-module \(M\), a multiplicative subset \(S\subseteq R\), and an \(R\)-submodule \(Q\subseteq M\), put
$$
S^{-1}Q=\{x\in M:\text{ there exists }s\in S\text{ with }s x\in Q\}.
$$
For a prime ideal \(p\) of \(R\), write \(A_p=(R\setminus p)^{-1}A\) for an \(R\)-submodule \(A\). For an extended natural number \(m\in\mathbb N\cup\{\infty\}\), write \(m_{\mathrm{fin}}\in\mathbb N\) for its finite part, defined by \(n_{\mathrm{fin}}=n\) for \(n\in\mathbb N\) and \(\infty_{\mathrm{fin}}=0\). For \(R\)-submodules \(A,B\subseteq M\), let
$$
\ell_p(A,B)=\left(\operatorname{length}_R\!\left(A_p/(A_p\cap B_p)\right)\right)_{\mathrm{fin}}
$$
be the finite part of the extended length. The local index is
$$
\operatorname{lidx}_p(A,B)=\ell_p(A,A\cap B)-\ell_p(B,A\cap B)\in\mathbb Z.
$$
When \(V\) is a \(K\)-vector space with compatible \(R\)-module structure and \(a\in K\), define the scaled lattice
$$
\sigma_a(A)=\{a x:x\in A\}
$$
for an \(R\)-submodule \(A\subseteq V\). For a height-one prime \(v\) of \(R\), write \(\mathfrak p_v\) for its underlying prime ideal of \(R\), and let \(c_v(a)\in\mathbb Z\) be the exponent of \(\mathfrak p_v\) in the prime-ideal factorization of the principal fractional ideal \(aR\) of \(K\) (with \(c_v(0)=0\)). For \(n\ge 0\), let
$$
L_n=\operatorname{span}_R\{e_1,\dots,e_n\}\subseteq K^n
$$
be the standard \(R\)-lattice in \(K^n\), where \(e_1,\dots,e_n\) are the standard basis vectors.

In the number-field setting, let \(F\) be a number field equipped with a star-ring structure, with ring of integers \(\mathcal O_F\). Write \(\mathcal O_F^\circ\) for the nonzero divisors of \(\mathcal O_F\). For an \(F\)-vector space \(Z\) with compatible \(\mathcal O_F\)-module structure and an \(F\)-subspace \(U\subseteq Z\), an \(\mathcal O_F\)-submodule \(A\subseteq Z\) is a lattice in \(U\) if \(A\) is finitely generated as an \(\mathcal O_F\)-module and its \(F\)-span is \(U\). For a height-one prime \(w\) of \(\mathcal O_F\) with underlying prime ideal \(\mathfrak p_w\), set
$$
\operatorname{lix}_w(A,B)=\operatorname{lidx}_{\mathfrak p_w}(A,B),
\qquad
\ell_w(A,B)=\ell_{\mathfrak p_w}(A,B).
$$
For an \(F\)-subspace \(U'\subseteq Z\), define the cut
$$
\operatorname{cut}_{U'}(A)=A\cap U',
$$
where \(U'\) is regarded as an \(\mathcal O_F\)-module by restriction of scalars. On the standard module \(F^d\), write
$$
\operatorname{idx}_w(A,B)=\operatorname{lidx}_{\mathfrak p_w}(A,B).
$$
Finally, for \(a\in F\), let \(\nu_w(a)\in\mathbb Z\) be the exponent of \(\mathfrak p_w\) in the prime-ideal factorization of the principal fractional ideal \(a\mathcal O_F\) of \(F\) (with \(\nu_w(0)=0\)). The same notation \(\sigma_a(B)\) denotes the image of an \(\mathcal O_F\)-submodule \(B\subseteq Z\) under multiplication by \(a\).

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_alg_ne -->
**Lemma 1 (Injectivity of the fraction-field map).** Let \(R\) be a Dedekind domain with fraction field \(K\). If \(s\in R\) is nonzero, then the image of \(s\) in \(K\) is nonzero.

Indeed, since \(K\) is a fraction field of \(R\), the canonical map \(R\to K\) is injective; hence it reflects zero.

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_denom -->
**Lemma 2 (The rational span lies in the nonzero-divisor saturation).** Let \(V\) be a \(K\)-vector space with compatible \(R\)-module structure. If \(B\subseteq V\) is an \(R\)-submodule and \(x\) lies in the \(K\)-linear span of \(B\), then \(x\in (R^\circ)^{-1}B\); equivalently, there exists \(d\in R^\circ\) with \(d x\in B\).

The proof is by induction on the expression of \(x\) as a \(K\)-linear combination of elements of \(B\). The cases of elements of \(B\), zero, and sums are immediate. For the scalar step, write a scalar \(k\in K\) as \(a/b\) with \(b\in R^\circ\). If \(d x\in B\), then \((b d)((a/b)x)=a(d x)\in B\), and \(b d\in R^\circ\) because \(R^\circ\) is multiplicative.

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_fin -->
**Lemma 3 (Finite local length for commensurable finitely generated lattices).** Let \(M\) be an \(R\)-module, let \(p\) be a prime ideal of \(R\), and let \(X,Y\subseteq M\) be \(R\)-submodules. If \(X\) is finitely generated and \(X\subseteq (R^\circ)^{-1}Y\), then the extended length
$$
\operatorname{length}_R\!\left(X_p/(X_p\cap Y_p)\right)
$$
is finite.

Since \(X\) is finitely generated and each generator lies in the saturation of \(Y\) by \(R^\circ\), one can choose a common nonzero divisor \(d\) with \(dX\subseteq Y\). Then \(d(X_p)\subseteq Y_p\), so the quotient \(X_p/(X_p\cap Y_p)\) is annihilated by the nonzero element \(d\). If \(p=(0)\), then \(R_p=K\) is a field, so the nonzero divisor \(d\) is a unit and the localized quotient vanishes, hence has finite length. Otherwise \(R_p\) is a discrete valuation ring, and the localized quotient is a finitely generated \(R_p\)-module annihilated by the nonzero element \(d\), hence has finite length (equivalently, if \(X\) is generated over \(R\) by \(n\) elements, then directly over \(R\) it is a quotient of \((R/(d))^n\), which has finite length over the Dedekind domain \(R\)).

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_le_locS -->
**Lemma 4 (Two lattices in the same rational space are mutually saturated).** Let \(W\) be a \(K\)-subspace of \(V\), and let \(X,Y\subseteq V\) be \(R\)-submodules. If the \(K\)-span of \(X\) equals \(W\) and the \(K\)-span of \(Y\) equals \(W\), then \(X\subseteq (R^\circ)^{-1}Y\).

For \(x\in X\), we have \(x\in W\), hence \(x\) lies in the \(K\)-span of \(Y\). By Lemma 2, there is \(d\in R^\circ\) with \(d x\in Y\). Thus \(x\in (R^\circ)^{-1}Y\).

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_add -->
**Lemma 5 (Additivity of the local index).** Let \(p\) be a prime ideal, let \(W\) be a \(K\)-subspace of \(V\), and let \(A,B,C\subseteq V\) be finitely generated \(R\)-submodules whose \(K\)-spans are all equal to \(W\). Then
$$
\operatorname{lidx}_p(A,C)=\operatorname{lidx}_p(A,B)+\operatorname{lidx}_p(B,C).
$$

Let \(D=A\cap B\cap C\). For each \(X\in\{A,B,C\}\), Lemma 4 applied with the pair \((X,Y)\) for \(Y\in\{A,B,C\}\) gives \(X\subseteq (R^\circ)^{-1}Y\). Since saturation by \(R^\circ\) preserves intersections,
$$
(R^\circ)^{-1}(A\cap B\cap C)
=(R^\circ)^{-1}A\cap (R^\circ)^{-1}B\cap (R^\circ)^{-1}C,
$$
it follows that \(X\subseteq (R^\circ)^{-1}D\) for each \(X\in\{A,B,C\}\). Lemma 3 therefore shows that the local lengths relative to \(D\) are finite. For any two of \(A,B,C\), the local index is the difference of the corresponding lengths relative to the common sublattice \(D\):
$$
\operatorname{lidx}_p(A,C)=\ell_p(A,D)-\ell_p(C,D),
$$
and similarly for \((A,B)\) and \((B,C)\). Thus
$$
\operatorname{lidx}_p(A,C)
=\ell_p(A,D)-\ell_p(C,D)
=\bigl(\ell_p(A,D)-\ell_p(B,D)\bigr)
+\bigl(\ell_p(B,D)-\ell_p(C,D)\bigr),
$$
which gives the asserted additivity.

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_lidx_of_le -->
**Lemma 6 (Index against a submodule).** Let \(p\) be a prime ideal and let \(B\subseteq A\) be \(R\)-submodules. Then
$$
\operatorname{lidx}_p(A,B)=\ell_p(A,B).
$$

By definition,
$$
\operatorname{lidx}_p(A,B)=\ell_p(A,A\cap B)-\ell_p(B,A\cap B).
$$
Since \(B\subseteq A\), we have \(A\cap B=B\), and \(\ell_p(B,B)=0\). Hence the formula holds.

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_lidx_self -->
**Lemma 7 (Index of a lattice with itself).** For every prime ideal \(p\) and every \(R\)-submodule \(A\), one has
$$
\operatorname{lidx}_p(A,A)=0.
$$

Indeed, both terms in the defining difference are \(\ell_p(A,A)\).

<!-- lean: Formalism.EigenvalueLevelCeiling.localization_map₄ -->
**Lemma 8 (Localization commutes with \(K\)-linear maps).** Let \(p\) be a prime ideal and let \(\varphi:V\to V'\) be a \(K\)-linear map. For every \(R\)-submodule \(A\subseteq V\),
$$
(\varphi(A))_p=\varphi(A_p).
$$

If \(x\in(\varphi(A))_p\), then there exists \(s\notin p\) with \(s x=\varphi(y)\) for some \(y\in A\). Since \(s\notin p\), we have \(s\neq 0\), so its image in \(K\) is nonzero by Lemma 1, and
$$
x=s^{-1}\varphi(y)=\varphi(s^{-1}y),
$$
with \(s^{-1}y\in A_p\) because \(s(s^{-1}y)=y\in A\). Conversely, if \(x=\varphi(s^{-1}y)\) with \(s\notin p\) and \(y\in A\), then \(s x=\varphi(y)\in \varphi(A)\), so \(x\in(\varphi(A))_p\).

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_len_map -->
**Lemma 9 (Injective linear maps preserve quotient lengths).** Let \(M,N\) be \(R\)-modules, let \(f:M\to N\) be an injective \(R\)-linear map, and let \(X,Y\subseteq M\) be \(R\)-submodules. Then
$$
\operatorname{length}_R\!\left(f(X)/(f(X)\cap f(Y))\right)
=
\operatorname{length}_R\!\left(X/(X\cap Y)\right).
$$

Because \(f\) is injective, \(f(X\cap Y)=f(X)\cap f(Y)\). Hence \(f\) induces an \(R\)-linear isomorphism
$$
X/(X\cap Y)\longrightarrow f(X)/(f(X)\cap f(Y)),
$$
so the two quotient modules have the same length.

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_lidx_map -->
**Lemma 10 (Invariance of the local index under injective \(K\)-linear maps).** Let \(p\) be a prime ideal and let \(\varphi:V\to V'\) be an injective \(K\)-linear map. For all \(R\)-submodules \(A,B\subseteq V\),
$$
\operatorname{lidx}_p(\varphi(A),\varphi(B))=\operatorname{lidx}_p(A,B).
$$

The map \(\varphi\) restricts to an injective \(R\)-linear map. Since \(\varphi\) is injective, \(\varphi(A\cap B)=\varphi(A)\cap\varphi(B)\). By Lemma 8, localization commutes with \(\varphi\). Applying Lemma 9 to the two quotient lengths occurring in the definition of \(\operatorname{lidx}_p\) gives the asserted equality.

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_span_map -->
**Lemma 11 (\(K\)-span commutes with \(K\)-linear maps).** Let \(\varphi:V\to V'\) be a \(K\)-linear map and let \(A\subseteq V\) be an \(R\)-submodule. Then
$$
\operatorname{span}_K(\varphi(A))=\varphi(\operatorname{span}_K A).
$$

This is the standard fact that a linear map sends the linear span of a set to the linear span of its image.

<!-- lean: Formalism.EigenvalueLevelCeiling.scG -->
**Definition 12 (Scaling of an \(R\)-lattice).** For \(a\in K\) and an \(R\)-submodule \(A\subseteq V\), the scaled lattice is
$$
\sigma_a(A)=\{a x:x\in A\},
$$
the image of \(A\) under multiplication by \(a\) on \(V\).

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_scG_lat -->
**Lemma 13 (Nonzero scaling preserves being a lattice in a fixed \(K\)-subspace).** Let \(a\in K\) be nonzero, let \(W\subseteq V\) be a \(K\)-subspace, and let \(A\subseteq V\) be an \(R\)-submodule which is finitely generated and has \(K\)-span \(W\). Then \(\sigma_a(A)\) is finitely generated and has \(K\)-span \(W\).

The image of a finitely generated module under a linear map is finitely generated. By Lemma 11,
$$
\operatorname{span}_K(\sigma_a(A))=a\operatorname{span}_K(A)=a W.
$$
Since \(a\neq 0\), multiplication by \(a\) is an automorphism of the \(K\)-vector space \(V\), so \(a W=W\).

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_smul_inj -->
**Lemma 14 (Nonzero scalar multiplication is injective).** Let \(V\) be a \(K\)-vector space and let \(a\in K\) be nonzero. Then the map \(x\mapsto a x\) on \(V\) is injective.

If \(a x=a y\), then \(a(x-y)=0\). Since \(a\neq 0\) in the field \(K\), we get \(x=y\).

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_scG_map -->
**Lemma 15 (Scaling commutes with \(K\)-linear maps).** For \(a\in K\), a \(K\)-linear map \(\varphi:V\to V'\), and an \(R\)-submodule \(A\subseteq V\),
$$
\sigma_a(\varphi(A))=\varphi(\sigma_a(A)).
$$

Both sides equal the set of vectors of the form \(\varphi(a x)=a\varphi(x)\) with \(x\in A\).

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_scale_std -->
**Lemma 16 (Scaling formula for the standard lattice).** Let \(v\) be a height-one prime of \(R\), let \(n\ge 0\), and let \(a\in K\) be nonzero. Then
$$
\operatorname{lidx}_{\mathfrak p_v}(L_n,\sigma_a(L_n))
=
n\,c_v(a).
$$

The standard lattice \(L_n\) has basis \(e_1,\dots,e_n\). Scaling by \(a\) sends each basis vector to \(a e_i\), so the change-of-lattice map is the diagonal map with all diagonal entries equal to \(a\). The diagonal index-change formula for lattices over a Dedekind domain gives the local index as the count of the fractional ideal generated by the determinant \(a^n\). The count is additive under powers, so this count is \(n\,c_v(a)\).

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_scale -->
**Theorem 17 (Scaling formula for a general lattice).** Let \(V\) be finite-dimensional over \(K\), let \(v\) be a height-one prime of \(R\), let \(W\subseteq V\) be a \(K\)-subspace, and let \(B\subseteq V\) be a finitely generated \(R\)-submodule with \(K\)-span \(W\). If \(a\in K\) is nonzero, then
$$
\operatorname{lidx}_{\mathfrak p_v}(B,\sigma_a(B))
=
(\dim_K W)\,c_v(a).
$$

Choose a \(K\)-basis of \(W\) of length \(n=\dim_K W\) and an injective \(K\)-linear map \(\varphi:K^n\to V\) whose image is \(W\). Let \(E=\varphi(L_n)\). Then \(E\) is a lattice in \(W\). By Lemma 15, \(\sigma_a(E)=\varphi(\sigma_a(L_n))\). Since \(\varphi\) is injective, Lemma 10 gives
$$
\operatorname{lidx}_{\mathfrak p_v}(E,\sigma_a(E))
=
\operatorname{lidx}_{\mathfrak p_v}(\varphi(L_n),\varphi(\sigma_a(L_n)))
=
\operatorname{lidx}_{\mathfrak p_v}(L_n,\sigma_a(L_n)).
$$
By Lemma 16,
$$
\operatorname{lidx}_{\mathfrak p_v}(E,\sigma_a(E))=n\,c_v(a).
$$
By Lemma 10, applied to the injective scaling map \(x\mapsto a x\) from Lemma 14,
$$
\operatorname{lidx}_{\mathfrak p_v}(\sigma_a(E),\sigma_a(B))
=
\operatorname{lidx}_{\mathfrak p_v}(E,B).
$$
All four lattices \(B,E,\sigma_a(B),\sigma_a(E)\) are finitely generated with \(K\)-span \(W\) by the hypothesis, the construction of \(E\), and Lemma 13. Using additivity from Lemma 5 twice,
$$
\operatorname{lidx}_{\mathfrak p_v}(B,\sigma_a(B))
=
\operatorname{lidx}_{\mathfrak p_v}(B,E)
+\operatorname{lidx}_{\mathfrak p_v}(E,\sigma_a(E))
+\operatorname{lidx}_{\mathfrak p_v}(\sigma_a(E),\sigma_a(B)).
$$
On the other hand, Lemma 5 applied to \(B,E,B\) and Lemma 7 give
$$
0=\operatorname{lidx}_{\mathfrak p_v}(B,B)
=
\operatorname{lidx}_{\mathfrak p_v}(B,E)
+\operatorname{lidx}_{\mathfrak p_v}(E,B).
$$
Since \(\operatorname{lidx}_{\mathfrak p_v}(\sigma_a(E),\sigma_a(B))=\operatorname{lidx}_{\mathfrak p_v}(E,B)\), the first and last terms in the previous display sum to zero. Hence
$$
\operatorname{lidx}_{\mathfrak p_v}(B,\sigma_a(B))
=
\operatorname{lidx}_{\mathfrak p_v}(E,\sigma_a(E))
=n\,c_v(a).
$$
This proves the formula.

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_cut_lat -->
**Lemma 18 (Cutting a lattice by a smaller \(K\)-subspace gives a lattice).** Let \(W'\subseteq W\) be \(K\)-subspaces of \(V\), and let \(A\subseteq V\) be a finitely generated \(R\)-submodule with \(K\)-span \(W\). Then
$$
A\cap W'
$$
is finitely generated as an \(R\)-module and has \(K\)-span \(W'\).

Since \(R\) is Noetherian, the submodule \(A\cap W'\) of the finitely generated module \(A\) is finitely generated. Clearly its \(K\)-span is contained in \(W'\). Conversely, take \(x\in W'\). Since \(W'\subseteq W=\operatorname{span}_K A\), Lemma 2 gives \(d\in R^\circ\) with \(d x\in A\). Also \(d x\in W'\) because \(W'\) is a \(K\)-subspace. Hence \(d x\in A\cap W'\), and \(x=d^{-1}(d x)\) lies in the \(K\)-span of \(A\cap W'\).

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_cut_le -->
**Lemma 19 (Truncation does not increase local length).** Let \(p\) be a prime ideal, let \(W'\subseteq V\) be a \(K\)-subspace, and let \(A,B\subseteq V\) be \(R\)-submodules. Assume the extended length
$$
\operatorname{length}_R\!\left(A_p/(A_p\cap B_p)\right)
$$
is finite. Then
$$
\ell_p(A\cap W',B\cap W')\le \ell_p(A,B).
$$

The inclusions of the cut lattices induce an \(R\)-linear map
$$
(A\cap W')_p/\bigl((A\cap W')_p\cap (B\cap W')_p\bigr)
\longrightarrow
A_p/(A_p\cap B_p).
$$
To see that it is injective, suppose the class of \(x\) maps to zero. Then \(x\in(A\cap W')_p\) and there is \(t\notin p\) with \(t x\in B\). Also there is \(s\notin p\) with \(s x\in A\cap W'\). Then \(s t\notin p\), and \(s t x\in B\) because \(t x\in B\) and \(s\in R\); moreover \(s t x\in W'\) because \(s x\in W'\) and \(t\in R\). Also \(s t x\in A\) because \(s x\in A\). Thus \(s t x\in B\cap W'\), so the class of \(x\) is zero in the truncated quotient. Hence the induced map is injective. An injective map into a finite-length module gives the asserted length inequality.

<!-- lean: Formalism.EigenvalueLevelCeiling.idxRules_inf_lat -->
**Lemma 20 (Intersection of two lattices in the same \(K\)-space is a lattice).** Let \(W\subseteq V\) be a \(K\)-subspace, and let \(A,B\subseteq V\) be finitely generated \(R\)-submodules whose \(K\)-spans are both \(W\). Then \(A\cap B\) is finitely generated and has \(K\)-span \(W\).

The module \(A\cap B\) is a submodule of the finitely generated module \(A\), hence is finitely generated because \(R\) is Noetherian. Its \(K\)-span is contained in \(W\). For the reverse inclusion, take \(x\in W\). Since \(W=\operatorname{span}_K A\), Lemma 2 gives \(d\in R^\circ\) with \(d x\in A\). Since \(W=\operatorname{span}_K B\), Lemma 2 gives \(e\in R^\circ\) with \(e x\in B\). Then \(d e\in R^\circ\), and
$$
d e\,x=e(d x)\in A,\qquad d e\,x=d(e x)\in B.
$$
Thus \(d e\,x\in A\cap B\), so \(x\) lies in the \(K\)-span of \(A\cap B\).

<!-- lean: Formalism.EigenvalueLevelCeiling.index_monotone -->
**Theorem 21 (Monotonicity of the local index in the second lattice).** Let \(Z\) be a finite-dimensional \(F\)-vector space with compatible \(\mathcal O_F\)-module structure, let \(w\) be a height-one prime of \(\mathcal O_F\), let \(U\subseteq Z\) be an \(F\)-subspace, and let \(A,B,B'\subseteq Z\) be lattices in \(U\). If \(B\subseteq B'\), then
$$
\operatorname{lix}_w(A,B')\le \operatorname{lix}_w(A,B).
$$

By additivity of the local index, Lemma 5, applied to the three lattices \(A,B',B\) in \(U\),
$$
\operatorname{lix}_w(A,B)
=
\operatorname{lix}_w(A,B')
+\operatorname{lix}_w(B',B).
$$
Since \(B\subseteq B'\), Lemma 6 gives
$$
\operatorname{lix}_w(B',B)=\ell_w(B',B),
$$
which is a natural number and hence nonnegative. Therefore \(\operatorname{lix}_w(A,B')\le \operatorname{lix}_w(A,B)\).

<!-- lean: Formalism.EigenvalueLevelCeiling.index_scale_inclusion -->
**Theorem 22 (Scaling formula for the index in a number field).** Let \(Z\) be a finite-dimensional \(F\)-vector space with compatible \(\mathcal O_F\)-module structure, let \(w\) be a height-one prime of \(\mathcal O_F\), let \(U\subseteq Z\) be an \(F\)-subspace, and let \(A,B\subseteq Z\) be lattices in \(U\). If \(a\in F\) is nonzero, then \(\sigma_a(B)\) is a lattice in \(U\) and
$$
\operatorname{lix}_w(A,\sigma_a(B))
=
\operatorname{lix}_w(A,B)+(\dim_F U)\,\nu_w(a).
$$

The fact that \(\sigma_a(B)\) is a lattice in \(U\) is Lemma 13. Additivity from Lemma 5 gives
$$
\operatorname{lix}_w(A,\sigma_a(B))
=
\operatorname{lix}_w(A,B)+\operatorname{lix}_w(B,\sigma_a(B)).
$$
Applying the general scaling formula, Theorem 17, with \(B\) as the lattice and \(a\) as the nonzero scalar gives
$$
\operatorname{lix}_w(B,\sigma_a(B))=(\dim_F U)\,\nu_w(a).
$$
Combining the two equalities proves the statement.

<!-- lean: Formalism.EigenvalueLevelCeiling.index_truncation_le -->
**Theorem 23 (Truncation inequality for local indices).** Let \(Z\) be a finite-dimensional \(F\)-vector space with compatible \(\mathcal O_F\)-module structure, let \(w\) be a height-one prime of \(\mathcal O_F\), let \(U,U'\subseteq Z\) be \(F\)-subspaces with \(U'\subseteq U\), and let \(A,B\subseteq Z\) be lattices in \(U\) with \(B\subseteq A\). Then \(\operatorname{cut}_{U'}(A)\) is a lattice in \(U'\), and
$$
0\le
\operatorname{lix}_w(\operatorname{cut}_{U'}(A),\operatorname{cut}_{U'}(B))
\le
\operatorname{lix}_w(A,B).
$$

The first assertion is Lemma 18. Since \(B\subseteq A\), we have \(\operatorname{cut}_{U'}(B)\subseteq \operatorname{cut}_{U'}(A)\). Hence Lemma 6 gives
$$
\operatorname{lix}_w(\operatorname{cut}_{U'}(A),\operatorname{cut}_{U'}(B))
=
\ell_w(\operatorname{cut}_{U'}(A),\operatorname{cut}_{U'}(B)),
$$
which is nonnegative. For the upper bound, Lemma 4 gives \(A\subseteq (\mathcal O_F^\circ)^{-1}B\), so Lemma 3 shows that the localized length for the pair \((A,B)\) is finite. Applying Lemma 19 to \(p=\mathfrak p_w\) and the cut by \(U'\) gives
$$
\ell_w(\operatorname{cut}_{U'}(A),\operatorname{cut}_{U'}(B))
\le
\ell_w(A,B).
$$
Since \(B\subseteq A\), Lemma 6 identifies \(\ell_w(A,B)\) with \(\operatorname{lix}_w(A,B)\).

<!-- lean: Formalism.EigenvalueLevelCeiling.index_transport -->
**Theorem 24 (Transport invariance of the index on standard coordinate lattices).** Let \(Z\) be an \(F\)-vector space with compatible \(\mathcal O_F\)-module structure, let \(w\) be a height-one prime of \(\mathcal O_F\), let \(d\ge 0\), and let \(\varphi:F^d\to Z\) be an injective \(F\)-linear map. For all \(\mathcal O_F\)-submodules \(A,B\subseteq F^d\),
$$
\operatorname{lix}_w(\varphi(A),\varphi(B))
=
\operatorname{idx}_w(A,B).
$$

This is Lemma 10 applied with \(p=\mathfrak p_w\), \(V=F^d\), \(V'=Z\), and the injective \(F\)-linear map \(\varphi\). The left-hand side is \(\operatorname{lix}_w\) by definition on \(Z\), and the right-hand side is \(\operatorname{idx}_w\) by definition on the standard module \(F^d\).

<!-- lean: Formalism.EigenvalueLevelCeiling.lattice_intersection -->
**Theorem 25 (Intersection with a scaled full lattice is a full lattice).** Let \(Z\) be a finite-dimensional \(F\)-vector space with compatible \(\mathcal O_F\)-module structure. Let \(A,B\subseteq Z\) be full \(\mathcal O_F\)-lattices, meaning finitely generated and with \(F\)-span \(Z\). If \(a\in F\) is nonzero, then
$$
A\cap \sigma_a(B)
$$
is again a full \(\mathcal O_F\)-lattice in \(Z\).

By Lemma 13, the scaled lattice \(\sigma_a(B)\) is a full \(\mathcal O_F\)-lattice in \(Z\). Lemma 20, applied with \(W=Z\), shows that the intersection of the full lattices \(A\) and \(\sigma_a(B)\) is finitely generated and has \(F\)-span \(Z\). Hence \(A\cap \sigma_a(B)\) is a full lattice.
