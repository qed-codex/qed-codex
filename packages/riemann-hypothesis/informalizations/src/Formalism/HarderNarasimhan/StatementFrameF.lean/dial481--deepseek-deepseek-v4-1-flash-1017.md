---
module: "src/Formalism/HarderNarasimhan/StatementFrameF.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module states, but does not prove, three propositions. The first is a finite-dimensional complex Hilbert-space frame stability estimate. The second and third are two forms of a Harder–Narasimhan-type lower bound for a normalized slope of a full submodule of a totally complex number field; the third is the sharpened form in which the additive loss of the logarithm of the index-set size in the second proposition is removed. The central mechanism is that an approximately Parseval family of maps, whose global frame operator is approximately scalar, forces the images of large subspaces to have small orthogonal complement; after height and slope bookkeeping this yields the lower bound for the normalized slope. No proofs are supplied in the module.

Throughout, all logarithms are natural. For finite-dimensional complex inner product spaces \(E,F\) and a complex-linear map \(A:E\to F\), write
\[
\operatorname{HS}_2(A)=\Re\operatorname{tr}_E(A^*A),
\]
where \(A^*\) is the adjoint of \(A\); this is the squared Hilbert–Schmidt norm. Juxtaposition of operators denotes composition in the order written; for example, \(A_iA_i^*\) means first apply \(A_i^*\), then \(A_i\). For \(c\in\mathbb R\) and \(A:E\to H\) with \(H\) a finite-dimensional complex inner product space, put \(P_c(A)=cA^*A:E\to E\). For a finite family \(A_i:E_i\to H\), put \(Q_c(A_\bullet)=\sum_i c_iA_iA_i^*:H\to H\).

Let \(K\) be a number field, \(\mathcal O_K\) its ring of integers, \(\mathrm{Pl}_\infty(K)\) its set of infinite places, \(n_K=|\mathrm{Pl}_\infty(K)|\), and \(\Delta_K\) its discriminant; \(K\) is totally complex if every infinite place of \(K\) is complex (i.e., \(K\) has no real embedding). For a finite-dimensional \(K\)-vector space \(V\) with basis \(b=(b_i)_{i\in\iota}\) and a family \(X=(X(w))_{w\in\mathrm{Pl}_\infty(K)}\) of complex \(\iota\times\iota\) matrices, for \(x=\sum_{i\in\iota} a_i b_i\in V\) and \(w\in\mathrm{Pl}_\infty(K)\) with representative embedding \(\iota_w:K\hookrightarrow\mathbb C\), put \(\xi_{b,X,w}(x)=X(w)^{-1}(\iota_w(a_i))_{i\in\iota}\in\mathbb C^\iota\), and define the Euclidean realization \(\operatorname{realize}(b,X):V\to\mathbb R^{\mathrm{Pl}_\infty(K)\times\iota\times\{0,1\}}\) (with the standard Euclidean inner product) by \(\operatorname{realize}(b,X)(x)(w,i,0)=\Re(\xi_{b,X,w}(x)_i)\) and \(\operatorname{realize}(b,X)(x)(w,i,1)=\Im(\xi_{b,X,w}(x)_i)\). For an additive map \(\rho:V\to E\) into a finite-dimensional real inner product space \(E\) and a \(\mathbb Z\)-submodule \(\Lambda\subseteq E\), put \(\operatorname{rk}(\Lambda)=\dim_{\mathbb Z}\Lambda\), \(\operatorname{covol}(\Lambda)=\sqrt{\det(\langle e_i,e_j\rangle)_{i,j=1}^r}\) for a \(\mathbb Z\)-basis \(e_1,\dots,e_r\) of \(\Lambda\) when \(\Lambda\) is discrete (and \(0\) otherwise), \(\deg(\Lambda)=-\log\operatorname{covol}(\Lambda)\), and \(\operatorname{slope}_{\mathbb Z}(\Lambda)=\deg(\Lambda)/\operatorname{rk}(\Lambda)\). For an \(\mathcal O_K\)-submodule \(L\subseteq V\), put \(\operatorname{slope}(\rho,L)=\operatorname{slope}_{\mathbb Z}(\rho(L))\). A submodule \(S\subseteq L\) is saturated in \(L\) with respect to \(\rho\) when \(\rho(L)\cap\operatorname{span}_{\mathbb R}\rho(S)=\rho(S)\), and \(\operatorname{quot}(\rho(L),\rho(S))\) denotes the image of \(\rho(L)\) under orthogonal projection onto \((\operatorname{span}_{\mathbb R}\rho(S))^\perp\subseteq E\). Define
\[
\operatorname{muMax}(\rho,L)=\sup\{\operatorname{slope}(\rho,N):N\subseteq L,\ N\ne 0\},
\]
\[
\operatorname{muMin}(\rho,L)=\inf\{\operatorname{slope}_{\mathbb Z}(\operatorname{quot}(\rho(L),\rho(S))):S\subseteq L\text{ saturated in }L\text{ with respect to }\rho,\ S\ne L\}.
\]
Now define
\[
\mu_{b,X}(L)
=
2\operatorname{slope}(\operatorname{realize}(b,X),L)
-\log 2
+\frac{\log|\Delta_K|}{[K:\mathbb Q]},
\]
and similarly
\[
\mu_{\max,b,X}(L)
=
2\operatorname{muMax}(\operatorname{realize}(b,X),L)
-\log 2
+\frac{\log|\Delta_K|}{[K:\mathbb Q]},
\]
\[
\mu_{\min,b,X}(L)
=
2\operatorname{muMin}(\operatorname{realize}(b,X),L)
-\log 2
+\frac{\log|\Delta_K|}{[K:\mathbb Q]}.
\]
For a \(K\)-linear map \(\phi:V\to W\) between spaces with bases \(b,b'\) and matrix families \(X,X'\), let \(M=\operatorname{Mat}_{b,b'}(\phi)\) be the matrix of \(\phi\) in bases \(b,b'\), let \(\iota_w(M)\) be its entrywise image under \(\iota_w\), and define
\[
\operatorname{opNormAt}_{b,X}^{b',X'}(w,\phi)
=
\bigl\lVert X'(w)^{-1}\,\iota_w(M)\,X(w)\bigr\rVert_{\mathrm{op}}
\]
as the operator norm of multiplication by \(X'(w)^{-1}\iota_w(M)X(w)\) between the complex Euclidean spaces \(\mathbb C^\iota\) and \(\mathbb C^\kappa\). Define
\[
\operatorname{ht}_{b,X}^{b',X'}(\phi)
=
\frac1{n_K}
\sum_{w\in\mathrm{Pl}_\infty(K)}
\log\!\left(\operatorname{opNormAt}_{b,X}^{b',X'}(w,\phi)^2\right).
\]
For a complex matrix \(M\) of size \(R\times C\), let \(\widehat M:\mathbb C^C\to\mathbb C^R\) be the linear map given by matrix multiplication, where \(\mathbb C^C\) is the Euclidean space of functions \(C\to\mathbb C\) with the standard Hermitian inner product.

<!-- lean: Formalism.HN.FrameLA1 -->
**Proposition 1 (Frame linear-algebra estimate).** This proposition asserts the following. Let \(I\) be a finite index set. For each \(i\in I\), let \(E_i\) be a finite-dimensional complex inner product space, let \(A_i:E_i\to H\) be a complex-linear map into a finite-dimensional complex inner product space \(H\), let \(c_i>0\), and let \(U_i\subseteq E_i\) be a complex subspace. Let \(e,\eta,\varepsilon\in\mathbb R\). Put \(P_i=c_iA_i^*A_i\) and \(Q=\sum_i c_iA_iA_i^*\). If
\[
0<\sum_i\dim_{\mathbb C}E_i,
\qquad
\sum_i \operatorname{HS}_2(P_i-\operatorname{id}_{E_i})
\le e\sum_i\dim_{\mathbb C}E_i,
\]
\[
0\le e\le \frac14,
\qquad
0\le\eta,
\]
\[
\Re\operatorname{tr}_H(Q^2)
\le
(1+\eta)\frac{(\Re\operatorname{tr}_H Q)^2}{\dim_{\mathbb C}H},
\]
\[
\sum_i(\dim_{\mathbb C}E_i-\dim_{\mathbb C}U_i)
\le
\varepsilon\sum_i\dim_{\mathbb C}E_i,
\]
then
\[
\dim_{\mathbb C}\!\left(\left(\sum_i A_i(U_i)\right)^\perp\right)
\le
(\eta+4\varepsilon+4\sqrt e)\dim_{\mathbb C}H.
\]
Here the sum of images is the span of their union, and the orthogonal complement is taken in \(H\). In the displayed trace quotient, a zero denominator is read as \(0\).

<!-- lean: Formalism.HN.TheoremF -->
**Proposition 2 (Theorem F).** This proposition asserts the following. Let \(K\) be a totally complex number field with a star-ring structure, ring of integers \(\mathcal O_K\), and infinite places. Let \(W\) be a finite-dimensional \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure. Let \(b'\) be a \(K\)-basis of \(W\) indexed by a finite set \(\kappa\), let \(X'\) assign a complex matrix \(X'(w)\) of size \(\kappa\times\kappa\) to each infinite place \(w\), and let \(L\subseteq W\) be a finitely generated \(\mathcal O_K\)-submodule that spans \(W\) over \(K\). Let \(J\) be a finite nonempty index set. For each \(i\in J\), let \(V_i\) be a finite-dimensional \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure, let \(b_i\) be a \(K\)-basis indexed by a finite set \(\iota_i\), let \(X_i\) assign a complex matrix \(X_i(w)\) of size \(\iota_i\times\iota_i\) to each infinite place \(w\), let \(N_i\subseteq V_i\) be a finitely generated \(\mathcal O_K\)-submodule that spans \(V_i\) over \(K\), and let \(B_i:V_i\to W\) be a \(K\)-linear map. Let \(h_i\in\mathbb R\) for \(i\in J\). Fix an infinite place \(v\) of \(K\). Let \(Y_i\) be a complex matrix of size \(\iota_i\times\iota_i\), let \(Y'\) be a complex matrix of size \(\kappa\times\kappa\), let \(\kappa_1\) be a finite auxiliary index set, and let \(\mathrm{Ball}_i\) be a complex matrix of size \((\kappa\oplus\kappa_1)\times\iota_i\). Let \(\gamma_i>0\) and \(s,u,\Theta,e,\eta,\delta\in\mathbb R\). Put \(M_i=\widehat{\mathrm{Ball}_i}:\mathbb C^{\iota_i}\to\mathbb C^{\kappa\oplus\kappa_1}\) and \(R=\sum_i\gamma_i M_iM_i^*\). Suppose:

1. \(\det X'(w)\neq0\) for every infinite place \(w\), \(\det X_i(w)\neq0\) for every \(i\) and \(w\), \(\det Y_i\neq0\) for every \(i\), and \(\det Y'\neq0\).
2. \(0<\sum_i|\iota_i|\).
3. \(B_i(N_i)\subseteq L\) for every \(i\), where \(B_i\) is viewed as an \(\mathcal O_K\)-linear map by restriction of scalars.
4. For every \(i\), if \(B_i\neq0\), then \(\operatorname{ht}_{b_i,X_i}^{b',X'}(B_i)\le h_i\).
5. \(s\sum_i|\iota_i|\le \sum_i|\iota_i|(\mu_{b_i,X_i}(N_i)-h_i)\).
6. \(0\le u\) and \(\mu_{\max,b_i,X_i}(N_i)-h_i\le s+u\) for every \(i\).
7. \(s-\mu_{\min,b',X'}(L)\le \Theta\) and \(0\le\Theta\).
8. \(0\le\delta<1\) and \((1-\delta)|\kappa\oplus\kappa_1|\le|\kappa|\).
9. For every \(i\), every \(k\in\kappa\), and every \(j\in\iota_i\),
\[
\mathrm{Ball}_i(\operatorname{inl}k,j)
=
\left(Y'^{-1} C_i(v)Y_i\right)_{k,j},
\]
where \(C_i(v)\) is the complex matrix of \(B_i\) in the bases \(b_i,b'\) after applying the infinite-place embedding \(v\) to its entries. The entries with first index in the second summand \(\kappa_1\) are unrestricted.
10. \(\gamma_i>0\) for every \(i\).
11. \(\sum_i \operatorname{HS}_2(\gamma_i M_i^*M_i-\operatorname{id}_{\mathbb C^{\iota_i}})\le e\sum_i|\iota_i|\).
12. \(0\le e\le\frac14\).
13. \(\Re\operatorname{tr}_{\mathbb C^{\kappa\oplus\kappa_1}}(R^2)\le (1+\eta)\frac{(\Re\operatorname{tr}_{\mathbb C^{\kappa\oplus\kappa_1}}R)^2}{|\kappa\oplus\kappa_1|}\), with a zero denominator read as \(0\).
14. \(0\le\eta\).

Then the proposition concludes
\[
s-\log|J|
-\frac{1}{1-\delta}
\left(
4u\log\left(1+\frac{\Theta}{u}\right)
+(\eta+4\sqrt e)\Theta
\right)
\le
\mu_{b',X'}(L),
\]
where the term \(4u\log(1+\Theta/u)\) is read as \(0\) when \(u=0\).

<!-- lean: Formalism.HN.TheoremFSharp -->
**Proposition 3 (Theorem F, sharp form).** This proposition has exactly the same data and hypotheses as Proposition 2, including the determinant conditions, fullness and finite generation of \(L\) and the \(N_i\), the containment \(B_i(N_i)\subseteq L\), the height bounds, the slope inequalities, the dimension condition \((1-\delta)|\kappa\oplus\kappa_1|\le|\kappa|\), the identification of the first \(\kappa\)-rows of each \(\mathrm{Ball}_i\), the positivity of the \(\gamma_i\), the approximate Hilbert–Schmidt isometry condition, the bounds on \(e\), the trace condition for \(R\), and the bound on \(\eta\). Its conclusion is the stronger inequality
\[
s
-\frac{1}{1-\delta}
\left(
4u\log\left(1+\frac{\Theta}{u}\right)
+(\eta+4\sqrt e)\Theta
\right)
\le
\mu_{b',X'}(L),
\]
again with \(4u\log(1+\Theta/u)\) read as \(0\) when \(u=0\). Thus it removes the additive \(-\log|J|\) loss present in Proposition 2.
