---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/ReductionLemmaSecond.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves the second reduction step for quotient metric divisors in a Hermitian twist setting. Its main result, Theorem 21, is the unconditional second reduction statement \(\mathrm{LR}\). The proof passes through Theorem 20 and seven auxiliary propositions: the product formula, determinant Cauchy–Schwarz, the lattice-covolume basis formula, the index-change formula, basic valuation properties, the Gram-change formula, and finite-sum conjugation. The key tools are a twist operation on complex embeddings and infinite places, a determinant quotient for a pair of matrices, a comparison between standard Gram matrices and metric matrices, and a pointwise inequality at an infinite place and its conjugate.

Throughout, \(K\) is a number field with star involution \(c_K\), and \(c_{\mathbb C}\) is complex conjugation on \(\mathbb C\). An embedding is a ring homomorphism \(K\to\mathbb C\). An infinite place is an equivalence class of embeddings under \(\sigma\sim c_{\mathbb C}\circ\sigma\). For an infinite place \(v\), \(\varepsilon_v\colon K\to\mathbb C\) denotes its representative embedding.

<!-- lean: Formalism.DivisionValues.Rb.tw -->
**Definition 1 (Twisted embedding).** For an embedding \(\sigma\colon K\to\mathbb C\), the twisted embedding \(T_\sigma\colon K\to\mathbb C\) is defined by
\[
T_\sigma=c_{\mathbb C}\circ\sigma\circ c_K .
\]

<!-- lean: Formalism.DivisionValues.Rb.tw_apply -->
**Lemma 2 (Pointwise formula for the twist).** For every \(x\in K\),
\[
T_\sigma(x)=c_{\mathbb C}\bigl(\sigma(c_K(x))\bigr).
\]

<!-- lean: Formalism.DivisionValues.Rb.tw_tw -->
**Lemma 3 (The twist is an involution).** For every embedding \(\sigma\colon K\to\mathbb C\),
\[
T_{T_\sigma}=\sigma.
\]
Indeed, applying Lemma 2 twice gives \(T_{T_\sigma}(x)=c_{\mathbb C}(c_{\mathbb C}(\sigma(x)))=\sigma(x)\).

For an embedding \(\sigma\colon K\to\mathbb C\), let \(\sigma^\dagger\) denote the complex conjugate embedding \(x\mapsto c_{\mathbb C}(\sigma(x))\).

<!-- lean: Formalism.DivisionValues.Rb.tw_conjugate -->
**Lemma 4 (Twist commutes with complex conjugation).** For every embedding \(\sigma\colon K\to\mathbb C\),
\[
T_{\sigma^\dagger}=(T_\sigma)^\dagger.
\]
Both sides send \(x\) to \(c_{\mathbb C}\bigl(c_{\mathbb C}(\sigma(c_K(x)))\bigr)\), so the identity follows from Lemma 2.

<!-- lean: Formalism.DivisionValues.Rb.plc -->
**Definition 5 (Conjugate infinite place).** For an infinite place \(v\), define \(\mathrm{pl}(v)\) to be the infinite place represented by the twisted embedding \(T_{\varepsilon_v}\). This is well defined because \(T_{\sigma^\dagger}=(T_\sigma)^\dagger\) by Lemma 4, so replacing \(\varepsilon_v\) by its complex conjugate does not change the resulting place.

<!-- lean: Formalism.DivisionValues.Rb.plc_plc -->
**Lemma 6 (The conjugate place is an involution).** For every infinite place \(v\),
\[
\mathrm{pl}(\mathrm{pl}(v))=v.
\]
The representative embedding of \(\mathrm{pl}(v)\) is either \(T_{\varepsilon_v}\) or its complex conjugate. Applying Lemma 3 and Lemma 4 reduces both cases to the original place \(v\).

For a matrix \(A\) over \(K\) and an embedding \(\sigma\colon K\to\mathbb C\), write \(A_\sigma\) for the complex matrix obtained by applying \(\sigma\) entrywise; for an infinite place \(v\) with chosen representative embedding \(\varepsilon_v\), we also write \(A_v\) as shorthand for \(A_{\varepsilon_v}\). For a complex matrix \(B\), let \(B^{\mathsf H}\) denote transpose followed by \(c_{\mathbb C}\). For a matrix \(A\) over \(K\), let \(A^\star\) denote transpose followed by \(c_K\).

<!-- lean: Formalism.DivisionValues.Rb.Qd -->
**Definition 7 (Determinant quotient).** For \(P\in M_{D,n}(K)\), \(H\in M_n(K)\), and an embedding \(\sigma\colon K\to\mathbb C\), define
\[
\Delta_{P,H}(\sigma)
=
\det\!\left(P_\sigma\,H_\sigma^{-1}\,P_\sigma^{\mathsf H}\right).
\]

<!-- lean: Formalism.DivisionValues.Rb.conjT_map_conj -->
**Lemma 8 (Conjugation and conjugate transpose commute).** For every complex matrix \(X\),
\[
\bigl(c_{\mathbb C}(X)\bigr)^{\mathsf H}
=
c_{\mathbb C}\bigl(X^{\mathsf H}\bigr),
\]
where \(c_{\mathbb C}(X)\) is obtained by applying \(c_{\mathbb C}\) entrywise. Entrywise, both sides apply complex conjugation twice and transpose once, so both have \((i,j)\)-entry \(X_{ji}\).

<!-- lean: Formalism.DivisionValues.Rb.Qd_conjugate -->
**Lemma 9 (Conjugation law for the determinant quotient).** For every \(P,H,\sigma\),
\[
\Delta_{P,H}(\sigma^\dagger)
=
c_{\mathbb C}\bigl(\Delta_{P,H}(\sigma)\bigr).
\]
Applying \(c_{\mathbb C}\) entrywise commutes with matrix inversion and determinant because \(c_{\mathbb C}\) is a field automorphism of \(\mathbb C\). Lemma 8 identifies the conjugate transpose of the conjugated matrix.

<!-- lean: Formalism.DivisionValues.Rb.Qd_re_mk -->
**Lemma 10 (The real part depends only on the place).** For every \(P,H,\sigma\),
\[
\Re\Delta_{P,H}\bigl(\varepsilon_{\mathrm{mk}(\sigma)}\bigr)
=
\Re\Delta_{P,H}(\sigma),
\]
where \(\mathrm{mk}(\sigma)\) is the infinite place represented by \(\sigma\). Indeed, the representative of that place is either \(\sigma\) or \(\sigma^\dagger\), and Lemma 9 shows that replacing \(\sigma\) by \(\sigma^\dagger\) complex-conjugates the determinant quotient, leaving its real part unchanged.

<!-- lean: Formalism.DivisionValues.Rb.Cmap -->
**Lemma 11 (Matrix conjugation formula).** For every \(P,H,\sigma\),
\[
\bigl(P H^{-1}P^\star\bigr)_\sigma
=
P_\sigma\,H_\sigma^{-1}\,\bigl(P_{T_\sigma}\bigr)^{\mathsf H}.
\]
Since entrywise application of the field homomorphism \(\sigma\) commutes with matrix multiplication and matrix inversion, \(\bigl(P H^{-1}P^\star\bigr)_\sigma = P_\sigma H_\sigma^{-1} (P^\star)_\sigma\). The \((i,j)\)-entry of the rightmost factor \((P_{T_\sigma})^{\mathsf H}\) is
\[
c_{\mathbb C}\!\left(T_\sigma(P_{ji})\right)
=
c_{\mathbb C}\!\left(c_{\mathbb C}\bigl(\sigma(c_K(P_{ji}))\bigr)\right)
=
\sigma(c_K(P_{ji})),
\]
which is exactly the \((i,j)\)-entry of \((P^\star)_\sigma\).

A subfield \(K_0\subseteq K\) is a CM subfield if for every ring homomorphism \(\sigma\colon K\to\mathbb C\) and every \(x\in K_0\),
\[
\sigma(c_K(x))=c_{\mathbb C}(\sigma(x)).
\]

<!-- lean: Formalism.DivisionValues.Rb.Hmap_tw -->
**Lemma 12 (CM subfields are fixed by the twist).** Let \(K_0\subseteq K\) be a CM subfield. If every entry of \(H\) lies in \(K_0\), then for every embedding \(\sigma\colon K\to\mathbb C\),
\[
H_{T_\sigma}=H_\sigma.
\]
For an entry \(h\in K_0\), Lemma 2 gives \(T_\sigma(h)=c_{\mathbb C}(\sigma(c_K(h)))=c_{\mathbb C}(c_{\mathbb C}(\sigma(h)))=\sigma(h)\).

Let \(X=(X_v)\) be a family of complex \(d\times d\) matrices indexed by the infinite places \(v\) of \(K\). For \(x=(x_1,\dots,x_d)\in K^d\), put
\[
\xi_{X,v}(x)=X_v^{-1}\bigl(\varepsilon_v(x_1),\dots,\varepsilon_v(x_d)\bigr)^{\mathsf T}\in\mathbb C^d,
\]
where \(X_v^{-1}\) is the matrix inverse. For vectors \(e_1,\dots,e_m\in K^d\), define the Gram matrix \(\mathrm{Gram}_X(v,e)\) by
\[
\bigl(\mathrm{Gram}_X(v,e)\bigr)_{ij}
=
\sum_{r=1}^d
c_{\mathbb C}\bigl(\xi_{X,v}(e_i)_r\bigr)\,\xi_{X,v}(e_j)_r .
\]
Define the metric matrix
\[
\mathrm{Met}_X(v)=\bigl(X_v^{-1}\bigr)^{\mathsf H}X_v^{-1}.
\]

<!-- lean: Formalism.DivisionValues.Rb.gramStd -->
**Theorem 13 (Standard Gram matrix equals the metric matrix).** Let \(s_i\) be the \(i\)-th standard basis vector of \(K^d\). Then for every infinite place \(v\),
\[
\mathrm{Gram}_X(v,s)=\mathrm{Met}_X(v).
\]
For the standard basis, \(\xi_{X,v}(s_i)\) is the \(i\)-th column of \(X_v^{-1}\), and the displayed Gram matrix is exactly \((X_v^{-1})^{\mathsf H}X_v^{-1}\).

Let \(\Gamma\in M_D(K)\) and let \(e_1,\dots,e_m\in K^D\). Define
\[
\mathrm{GR}_\Gamma(e)
=
\det\left(
\left(
\sum_{r=1}^D c_K(e_{i,r})\,(\Gamma e_j)_r
\right)_{ij}
\right).
\]

<!-- lean: Formalism.DivisionValues.Rb.gramR_std -->
**Theorem 14 (Standard Gram determinant equals the determinant).** For the standard basis \(u_i\) of \(K^D\),
\[
\mathrm{GR}_\Gamma(u)=\det\Gamma.
\]
Indeed, \(\sum_r c_K(u_{i,r})(\Gamma u_j)_r=\Gamma_{ij}\), so the matrix inside the determinant is \(\Gamma\).

<!-- lean: Formalism.DivisionValues.Rb.metMat_posDef -->
**Theorem 15 (Positive definiteness of the metric matrix).** If \(\det X_v\neq0\), then \(\mathrm{Met}_X(v)\) is positive definite. Since \(X_v^{-1}\) is invertible, \((X_v^{-1})^{\mathsf H}X_v^{-1}\) is a positive definite Hermitian matrix.

<!-- lean: Formalism.DivisionValues.Rb.pos_real -->
**Lemma 16 (Positive complex numbers are positive real).** If a complex number \(z\) satisfies \(0<z\) in the complex order, then \(z\) is real and \(\Re z>0\). More precisely,
\[
z=\Re z,\qquad \Im z=0,\qquad 0<\Re z.
\]
This follows directly from the definition of the complex order.

Given \(P\in M_{D,n}(K)\), \(H\in M_n(K)\), and a family \(X=(X_v)\) of complex \(D\times D\) matrices, we say that \(X\) is a quotient metric for \((P,H)\) if for every infinite place \(v\),
\[
\det X_v\neq0
\qquad\text{and}\qquad
\mathrm{Met}_X(v)
=
\bigl(P_v H_v^{-1}P_v^{\mathsf H}\bigr)^{-1}.
\]

<!-- lean: Formalism.DivisionValues.Rb.Qd_place -->
**Theorem 17 (Determinant quotient at a place).** If \(X\) is a quotient metric for \((P,H)\), then for every infinite place \(v\),
\[
\Delta_{P,H}(\varepsilon_v)
=
\det\bigl(\mathrm{Met}_X(v)\bigr)^{-1}.
\]
By the quotient-metric relation,
\[
\mathrm{Met}_X(v)=\bigl(P_v H_v^{-1}P_v^{\mathsf H}\bigr)^{-1},
\]
so
\[
\det(P_v H_v^{-1}P_v^{\mathsf H})
=
\det\bigl(\mathrm{Met}_X(v)^{-1}\bigr)
=
\det\bigl(\mathrm{Met}_X(v)\bigr)^{-1}.
\]

<!-- lean: Formalism.DivisionValues.Rb.Qd_place_re -->
**Theorem 18 (Real part and positivity at a place).** If \(X\) is a quotient metric for \((P,H)\), then for every infinite place \(v\),
\[
\Re\Delta_{P,H}(\varepsilon_v)
=
\bigl(\Re\det \mathrm{Met}_X(v)\bigr)^{-1},
\qquad
0<\Re\det \mathrm{Met}_X(v).
\]
The determinant \(\det \mathrm{Met}_X(v)\) is positive real by Theorem 15 and Lemma 16. Taking the inverse preserves this positive real form, and Theorem 17 identifies the real part.

We write \(\mathrm{DCS}\) for the determinant Cauchy–Schwarz property: for every \(n,D\), every positive definite complex \(n\times n\) matrix \(Q\), and all complex \(D\times n\) matrices \(U,V\),
\[
\lVert \det(U Q V^{\mathsf H})\rVert^2
\le
\Re\det(U Q U^{\mathsf H})\;
\Re\det(V Q V^{\mathsf H}).
\]

<!-- lean: Formalism.DivisionValues.Rb.place_ineq -->
**Theorem 19 (Pointwise product inequality at conjugate places).** Assume \(\mathrm{DCS}\). Let \(K_0\subseteq K\) be a CM subfield. Let \(H\in M_n(K)\) have all entries in \(K_0\), and assume that \(H_v\) is positive definite for every infinite place \(v\). Let \(P\in M_{D,n}(K)\), let \(X\) be a quotient metric for \((P,H)\), and assume
\[
\det(P H^{-1}P^\star)\neq0.
\]
Then for every infinite place \(v\),
\[
\Re\det \mathrm{Met}_X(v)\;\Re\det \mathrm{Met}_X(\mathrm{pl}(v))
\le
\left(
\lVert \varepsilon_v\bigl(\det(P H^{-1}P^\star)\bigr)\rVert^2
\right)^{-1}.
\]
To prove this, set \(M_0=P H^{-1}P^\star\). Since \(H_v\) is positive definite, so is \(H_v^{-1}\). Apply \(\mathrm{DCS}\) with \(Q=H_v^{-1}\), \(U=P_v\), and \(V=P_{T_{\varepsilon_v}}\). By Lemma 12, \(H_{T_{\varepsilon_v}}=H_v\). Lemma 11 identifies the left determinant with \(\varepsilon_v(\det M_0)\). By Lemma 12, Lemma 10, Theorem 18, and the definition of \(\mathrm{pl}(v)\), the two real factors on the right are \((\Re\det \mathrm{Met}_X(v))^{-1}\) and \((\Re\det \mathrm{Met}_X(\mathrm{pl}(v)))^{-1}\). The assumption \(\det M_0\neq0\) makes the norm on the left positive, and inversion of the resulting positive inequality gives the stated form.

We now record the finite-prime data and the auxiliary propositions used in the reduction theorem. Let \(\mathfrak p\) be a finite prime of \(K\), that is, a height-one prime ideal of \(\mathcal O_K\). Put
\[
\ell(\mathfrak p)=\frac{\log N(\mathfrak p)}{[K:\mathbb Q]},
\]
where \(N(\mathfrak p)\) is the absolute norm. For \(x\in K^\times\), let \(\nu_{\mathfrak p}(x)\) be the exponent of \(\mathfrak p\) in the fractional ideal \((x)\). Let \(\overline{\mathfrak p}\) be the image of \(\mathfrak p\) under the automorphism of \(\mathcal O_K\) induced by \(c_K\). Call an \(\mathcal O_K\)-submodule \(L\subset K^d\) an \(\mathcal O_K\)-lattice if it is finitely generated over \(\mathcal O_K\) and its \(K\)-span equals \(K^d\). For two \(\mathcal O_K\)-lattices \(A,B\subset K^d\), define the relative local index
\[
\mathrm{idx}_{\mathfrak p}(A,B)
=
\mathrm{len}_{\mathfrak p}(A,A\cap B)-\mathrm{len}_{\mathfrak p}(B,A\cap B),
\]
where \(\mathrm{len}_{\mathfrak p}(A,C)\) is the length over \(\mathcal O_{K,\mathfrak p}\) of the quotient of the \(\mathfrak p\)-localization of \(A\) by the image of the \(\mathfrak p\)-localization of \(C\).

Let \(S_{\mathfrak p}\) be the submonoid of \(\mathcal O_K\) generated by elements \(s\) with \(s\notin\mathfrak p\) and \(c_K(s)\notin\mathfrak p\). For a submodule \(A\) of \(K^d\), write
\[
A_{S_{\mathfrak p}}=\{x\in K^d:\exists s\in S_{\mathfrak p},\ s x\in A\}.
\]
A tuple \(e=(e_1,\dots,e_D)\) in \(K^D\) is a local basis of an \(\mathcal O_K\)-lattice \(L\subset K^D\) at \(\mathfrak p\) (with respect to the \(S_{\mathfrak p}\)-localization) if \(e\) is \(K\)-linearly independent and
\[
\operatorname{span}_{\mathcal O_K}(e)_{S_{\mathfrak p}}=L_{S_{\mathfrak p}}.
\]
This localization inverts elements away from both \(\mathfrak p\) and its conjugate prime \(\overline{\mathfrak p}\).

Let \(n_{\mathrm{pl}}\) be the number of infinite places of \(K\). For a family \(X=(X_v)\) of complex \(d\times d\) matrices and an \(\mathcal O_K\)-lattice \(L\subset K^d\), let \(\mathrm{realize}(X,L)\) be the lattice in \(\prod_v\mathbb R^{2d}\) obtained by collecting, over all infinite places \(v\), the real and imaginary parts of the vectors \(\xi_{X,v}(x)\) for \(x\in L\). Let \(\operatorname{rk}_K L=\dim_K(KL)\), and let \(\mathrm{covol}\) denote Euclidean covolume. Define
\[
\mathrm{ht}(X,L)
=
2^{n_{\mathrm{pl}}\operatorname{rk}_K L}
\lvert\operatorname{disc}K\rvert^{-\operatorname{rk}_K L/2}
\operatorname{covol}(\mathrm{realize}(X,L)),
\]
and
\[
\mathrm{lcv}(X,L)=\frac{2}{[K:\mathbb Q]}\log \mathrm{ht}(X,L).
\]

The auxiliary propositions are the following.

- \(\mathrm{PF}\) (product formula): for every totally complex number field \(K\) and every \(x\in K^\times\), the support of \(\mathfrak p\mapsto \ell(\mathfrak p)\nu_{\mathfrak p}(x)\) is finite and
  \[
  \frac{2}{[K:\mathbb Q]}\sum_v \log \lVert \varepsilon_v(x)\rVert
  =
  \sum_{\mathfrak p}\ell(\mathfrak p)\nu_{\mathfrak p}(x).
  \]
  Here the sums are over all infinite places \(v\) and all finite primes \(\mathfrak p\), and the right side is a finite sum.

- \(\mathrm{DCS}\) is the determinant Cauchy–Schwarz property stated before Theorem 19.

- \(\mathrm{LCB}\) (lattice-covolume basis formula): for every totally complex number field \(K\), every \(d\in\mathbb N\), every family \(X=(X_v)\) of complex \(d\times d\) matrices with \(\det X_v\neq0\) for all infinite places \(v\), every \(\mathcal O_K\)-lattice \(L\subset K^d\), and every \(K\)-linearly independent tuple \(e=(e_1,\dots,e_d)\) in \(K^d\), the support of \(\mathfrak p\mapsto \ell(\mathfrak p)\mathrm{idx}_{\mathfrak p}(\operatorname{span}_{\mathcal O_K}(e),L)\) is finite and
  \[
  \mathrm{lcv}(X,L)
  =
  \frac{2}{[K:\mathbb Q]}\sum_v \log \Re\det \mathrm{Gram}_X(v,e)
  +
  2\sum_{\mathfrak p}\ell(\mathfrak p)\mathrm{idx}_{\mathfrak p}(\operatorname{span}_{\mathcal O_K}(e),L).
  \]

- \(\mathrm{IC}\) (index-change formula): for every \(K\), every \(d\), every \(\mathcal O_K\)-lattice \(L\subset K^d\), every \(K\)-linearly independent tuple \(e=(e_1,\dots,e_d)\) in \(K^d\), every finite prime \(\mathfrak p\), and every matrix \(\gamma\in M_d(K)\) such that
  \[
  e'_{\mathfrak p,i}=\sum_{k=1}^d \gamma_{k i}e_k
  \]
  is a local basis of \(L\) at \(\mathfrak p\) (with respect to the \(S_{\mathfrak p}\)-localization),
  \[
  \mathrm{idx}_{\mathfrak p}(\operatorname{span}_{\mathcal O_K}(e),L)=\nu_{\mathfrak p}(\det\gamma),
  \qquad
  \mathrm{idx}_{\overline{\mathfrak p}}(\operatorname{span}_{\mathcal O_K}(e),L)=\nu_{\overline{\mathfrak p}}(\det\gamma).
  \]

- \(\mathrm{VB}\) (basic valuation properties): for every finite prime \(\mathfrak p\),
  \[
  \nu_{\mathfrak p}(xy)=\nu_{\mathfrak p}(x)+\nu_{\mathfrak p}(y)
  \quad(x,y\in K^\times),
  \]
  \[
  \nu_{\mathfrak p}(c_K(x))=\nu_{\overline{\mathfrak p}}(x),
  \qquad
  \ell(\overline{\mathfrak p})=\ell(\mathfrak p),
  \qquad
  \overline{\overline{\mathfrak p}}=\mathfrak p,
  \]
  \[
  \nu_{\mathfrak p}(1)=0,
  \qquad
  \nu_{\mathfrak p}(x^{-1})=-\nu_{\mathfrak p}(x),
  \]
  and \(\nu_{\mathfrak p}(x)\ge0\) for \(x\in\mathcal O_K\).

- \(\mathrm{GC}\) (Gram change): for every field \(K\) with star involution, every \(D,m\), every \(\Gamma\in M_D(K)\), every tuple \(e=(e_1,\dots,e_m)\) in \(K^D\), and every \(\gamma\in M_m(K)\),
  \[
  \mathrm{GR}_\Gamma(\gamma e)
  =
  c_K(\det\gamma)\det\gamma\;\mathrm{GR}_\Gamma(e),
  \]
  where \((\gamma e)_i=\sum_{k=1}^m \gamma_{k i}e_k\).

- \(\mathrm{FSC}\) (finite-sum conjugation): for every function \(f\) on the finite primes,
  \[
  \sum_{\mathfrak p} f(\overline{\mathfrak p})
  =
  \sum_{\mathfrak p} f(\mathfrak p).
  \]
  Here the sums are finite sums.

The reduction statement \(\mathrm{LR}\) is the following assertion. Let \(K\) be a totally complex number field. Let \(K_0\subseteq K\) be a CM subfield, and let \(v_0\) be a conjugation-compatible infinite place, that is,
\[
\varepsilon_{v_0}(c_K(x))=c_{\mathbb C}(\varepsilon_{v_0}(x))
\qquad(x\in K).
\]
Let \(n,D\in\mathbb N\), let \(H\in M_n(K)\) have all entries in \(K_0\), and assume \(H_v\) is positive definite for every infinite place \(v\). Let \(P\in M_{D,n}(K)\) be such that the multiplication map \(K^n\to K^D\) is surjective. Let \(X\) be a quotient metric for \((P,H)\). Let \(M\subset K^n\) be an \(\mathcal O_K\)-lattice, and for every finite prime \(\mathfrak p\) let \(e_{\mathfrak p}\) be a local basis of \(\mathrm{matLat}(P,M)\) at \(\mathfrak p\) (with respect to the \(S_{\mathfrak p}\)-localization). Then the support of
\[
\mathfrak p\mapsto
\ell(\mathfrak p)\,
\nu_{\mathfrak p}\!\left(
\mathrm{GR}_{\mathrm{QuotGram}(P,H)}(e_{\mathfrak p})
\right)
\]
is finite, and
\[
\mathrm{lcv}\bigl(X,\mathrm{matLat}(P,M)\bigr)
\le
\sum_{\mathfrak p}
\ell(\mathfrak p)\,
\nu_{\mathfrak p}\!\left(
\mathrm{GR}_{\mathrm{QuotGram}(P,H)}(e_{\mathfrak p})
\right),
\]
where \(\mathrm{matLat}(P,M)=P(M)\subset K^D\) as an \(\mathcal O_K\)-submodule, and
\[
\mathrm{QuotGram}(P,H)=\bigl(P H^{-1}P^\star\bigr)^{-1}.
\]

<!-- lean: Formalism.DivisionValues.lemmaRb_of -->
**Theorem 20 (Reduction from the auxiliary propositions).** Assume \(\mathrm{PF}\), \(\mathrm{DCS}\), \(\mathrm{LCB}\), \(\mathrm{IC}\), \(\mathrm{VB}\), \(\mathrm{GC}\), and \(\mathrm{FSC}\). Then \(\mathrm{LR}\) holds.

Let \(r_i\) be the standard basis of \(K^D\), and put \(L=\mathrm{matLat}(P,M)\). Since \(M\) is a lattice and the multiplication map of \(P\) is surjective, \(L\) is a lattice. Applying \(\mathrm{LCB}\) to \(X\), \(L\), and \(r\) gives the finiteness of the support of \(\mathfrak p\mapsto\ell(\mathfrak p)\mathrm{idx}_{\mathfrak p}(\operatorname{span}_{\mathcal O_K}(r),L)\) and the identity
\[
\mathrm{lcv}(X,L)
=
\frac{2}{[K:\mathbb Q]}\sum_v \log \Re\det \mathrm{Gram}_X(v,r)
+
2\sum_{\mathfrak p}\ell(\mathfrak p)\mathrm{idx}_{\mathfrak p}(\operatorname{span}_{\mathcal O_K}(r),L).
\tag{1}
\]

Set \(M_0=P H^{-1}P^\star\) and
\[
q=\mathrm{GR}_{\mathrm{QuotGram}(P,H)}(r).
\]
By Theorem 14,
\[
q=\det\!\left(\bigl(P H^{-1}P^\star\bigr)^{-1}\right)
=
\det(M_0)^{-1}.
\]
The determinant \(\det M_0\) is nonzero. Indeed, if it were zero, then at the conjugation-compatible place \(v_0\), Lemma 11 and the compatibility of \(v_0\) would give
\[
\varepsilon_{v_0}(\det M_0)=\Delta_{P,H}(\varepsilon_{v_0}),
\]
while Theorems 17 and 18 give
\[
\Delta_{P,H}(\varepsilon_{v_0})
=
\det(\mathrm{Met}_X(v_0))^{-1}\neq0,
\]
a contradiction. Hence \(q\neq0\).

Apply \(\mathrm{PF}\) to \(q\). The support of \(\ell(\mathfrak p)\nu_{\mathfrak p}(q)\) is finite, and
\[
\frac{2}{[K:\mathbb Q]}\sum_v \log \lVert \varepsilon_v(q)\rVert
=
\sum_{\mathfrak p}\ell(\mathfrak p)\nu_{\mathfrak p}(q).
\tag{2}
\]
For each infinite place \(v\), Theorem 19 gives
\[
\Re\det \mathrm{Met}_X(v)\;\Re\det \mathrm{Met}_X(\mathrm{pl}(v))
\le
\left(
\lVert \varepsilon_v(\det M_0)\rVert^2
\right)^{-1}.
\]
By Theorem 13, \(\mathrm{Gram}_X(v,r)=\mathrm{Met}_X(v)\). Taking logarithms, summing over all infinite places, and using that \(\mathrm{pl}\) is an involution together with \(q=\det(M_0)^{-1}\), we obtain
\[
\sum_v \log \Re\det \mathrm{Gram}_X(v,r)
\le
\sum_v \log \lVert \varepsilon_v(q)\rVert.
\tag{3}
\]
Combining (2) and (3) yields
\[
\frac{2}{[K:\mathbb Q]}\sum_v \log \Re\det \mathrm{Gram}_X(v,r)
\le
\sum_{\mathfrak p}\ell(\mathfrak p)\nu_{\mathfrak p}(q).
\tag{4}
\]

Now fix a finite prime \(\mathfrak p\). Write the local basis \(e_{\mathfrak p}\) in the standard basis as
\[
e_{\mathfrak p,i}=\sum_{k=1}^D \gamma_{\mathfrak p,k i}r_k
\]
with \(\gamma_{\mathfrak p}\in M_D(K)\). Since \(e_{\mathfrak p}\) is a local basis, it is \(K\)-linearly independent, so \(\det\gamma_{\mathfrak p}\neq0\). The Gram-change formula \(\mathrm{GC}\) gives
\[
\mathrm{GR}_{\mathrm{QuotGram}(P,H)}(e_{\mathfrak p})
=
c_K(\det\gamma_{\mathfrak p})\det\gamma_{\mathfrak p}\;q.
\]
Using the multiplicativity of \(\nu_{\mathfrak p}\), the transformation rule \(\nu_{\mathfrak p}(c_K(x))=\nu_{\overline{\mathfrak p}}(x)\), the equality \(\ell(\overline{\mathfrak p})=\ell(\mathfrak p)\), and the index-change formula \(\mathrm{IC}\) applied to the local basis \(e_{\mathfrak p}\) at \(\mathfrak p\), we get
\[
\ell(\mathfrak p)\nu_{\mathfrak p}\!\left(
\mathrm{GR}_{\mathrm{QuotGram}(P,H)}(e_{\mathfrak p})
\right)
=
\ell(\mathfrak p)\nu_{\mathfrak p}(q)
+
\ell(\mathfrak p)\mathrm{idx}_{\mathfrak p}(\operatorname{span}_{\mathcal O_K}(r),L)
+
\ell(\overline{\mathfrak p})\mathrm{idx}_{\overline{\mathfrak p}}(\operatorname{span}_{\mathcal O_K}(r),L).
\tag{5}
\]
Summing (5) over finite primes and applying \(\mathrm{FSC}\) to the function \(\mathfrak p\mapsto\ell(\mathfrak p)\mathrm{idx}_{\mathfrak p}(\operatorname{span}_{\mathcal O_K}(r),L)\), the last term becomes another copy of \(\sum_{\mathfrak p}\ell(\mathfrak p)\mathrm{idx}_{\mathfrak p}(\operatorname{span}_{\mathcal O_K}(r),L)\). Thus
\[
\sum_{\mathfrak p}
\ell(\mathfrak p)\nu_{\mathfrak p}\!\left(
\mathrm{GR}_{\mathrm{QuotGram}(P,H)}(e_{\mathfrak p})
\right)
=
\sum_{\mathfrak p}\ell(\mathfrak p)\nu_{\mathfrak p}(q)
+
2\sum_{\mathfrak p}\ell(\mathfrak p)\mathrm{idx}_{\mathfrak p}(\operatorname{span}_{\mathcal O_K}(r),L).
\]
The left side has finite support because the support of \(\ell(\mathfrak p)\nu_{\mathfrak p}(q)\) is finite by \(\mathrm{PF}\), the support of \(\ell(\mathfrak p)\mathrm{idx}_{\mathfrak p}(\operatorname{span}_{\mathcal O_K}(r),L)\) is finite by \(\mathrm{LCB}\), and the map \(\mathfrak p\mapsto\overline{\mathfrak p}\) is injective. Hence the finiteness assertion of \(\mathrm{LR}\) holds. Combining (1), (4), and the summed identity gives
\[
\mathrm{lcv}\bigl(X,\mathrm{matLat}(P,M)\bigr)
\le
\sum_{\mathfrak p}
\ell(\mathfrak p)\nu_{\mathfrak p}\!\left(
\mathrm{GR}_{\mathrm{QuotGram}(P,H)}(e_{\mathfrak p})
\right),
\]
which is the inequality in \(\mathrm{LR}\).

<!-- lean: Formalism.DivisionValues.reduction_lemma_second -->
**Theorem 21 (Unconditional second reduction lemma).** The reduction statement \(\mathrm{LR}\) holds without additional hypotheses. It follows by applying Theorem 20 to the product formula, the determinant Cauchy–Schwarz property, the lattice-covolume basis formula, the index-change formula, the basic valuation properties, the Gram-change formula, and the finite-sum conjugation formula, all of which are established in the surrounding development.
