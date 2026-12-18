---
module: "src/Formalism/HarderNarasimhan/QuotRealize.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces the dual lattice and dual frame of a Hermitian lattice over a number field, and then states three structural propositions: an invariance statement for the realized lattice under a local isometry, a realization statement for quotients by saturated sublattices, and a duality statement for the normalized covolume, size, least/largest size, and double dual. The central idea is to use the local complex matrices at infinite places to build a real realization of the lattice, and then compare Harder–Narasimhan and Plücker-type invariants through that realization. The three propositions are stated in the module, not proved there.

**Preliminaries and notation.** Let \(K\) be a number field, let \(\mathcal O_K\) be its ring of integers, and let \(\Sigma_K\) denote the finite set of infinite places of \(K\). We say that \(K\) is totally complex if every infinite place of \(K\) is complex (i.e., \(K\) admits no real embedding). For an additive commutative group \(V\) with a \(K\)-module structure, a finite index set \(I\), a \(K\)-basis \(b=(e_i)_{i\in I}\) of \(V\), and a family \(X:\Sigma_K\to M_I(\mathbb C)\) of \(I\times I\) complex matrices, define
\[
\operatorname{vecAt}_{b,v}(x)_i
=
\iota_v\bigl(b_i^*(x)\bigr),
\]
where \(\iota_v:K\to\mathbb C\) is the representative field embedding of the infinite place \(v\) and \(b_i^*(x)\) is the \(i\)-th coordinate of \(x\) in the basis \(b\). Set
\[
\operatorname{fcoord}_{b,X,v}(x)=(X(v))^{-1}\operatorname{vecAt}_{b,v}(x).
\]
For \(u:I\to\mathbb C\), let
\[
\operatorname{cnorm}(u)=\sqrt{\sum_{i\in I}|u_i|^2},
\]
and define the local norm
\[
\operatorname{normAt}_{b,X,v}(x)=\operatorname{cnorm}\bigl(\operatorname{fcoord}_{b,X,v}(x)\bigr).
\]
When \(K\) carries a star operation, define \(\operatorname{realizeRaw}_{b,X}\) by
\[
(\operatorname{realizeRaw}_{b,X}(x))(v,i,j)=
\begin{cases}
\operatorname{Re}\bigl(\operatorname{fcoord}_{b,X,v}(x)_i\bigr), & j=0,\\
\operatorname{Im}\bigl(\operatorname{fcoord}_{b,X,v}(x)_i\bigr), & j=1,
\end{cases}
\]
for \(v\in\Sigma_K\), \(i\in I\), and \(j\in\{0,1\}\). Equipping the real function space \(\mathbb R^{\Sigma_K\times I\times\{0,1\}}\) with its Euclidean \(\ell^2\) inner product via the canonical identification \(\Phi_I^{\mathbb R}\), the realization is
\[
\mathcal R_{b,X}=\Phi_I^{\mathbb R}\circ \operatorname{realizeRaw}_{b,X}.
\]

Let \(E\) be a finite-dimensional real inner product space. For an additive map \(\rho:V\to E\) and an \(\mathcal O_K\)-submodule \(L\subseteq V\), define \(\Lambda_\rho(L)\) to be the image of \(L\) under \(\rho\), regarded as a \(\mathbb Z\)-submodule of \(E\). For a \(\mathbb Z\)-submodule \(\Lambda\subseteq E\), define
\[
\operatorname{covol}(\Lambda)
=
\begin{cases}
\sqrt{\det(\operatorname{Gram}(e_1,\ldots,e_r))}, & \text{if }\Lambda\text{ is discrete},\\
0, & \text{otherwise},
\end{cases}
\]
where \((e_1,\ldots,e_r)\) is a \(\mathbb Z\)-basis of \(\Lambda\). Let \(\operatorname{rk}_{\mathbb Z}(\Lambda)=\dim_{\mathbb Z}\Lambda\) and
\[
\operatorname{slope}_{\mathrm{lat}}(\Lambda)
=
\frac{-\log\operatorname{covol}(\Lambda)}{\operatorname{rk}_{\mathbb Z}(\Lambda)}.
\]
For an additive map \(\rho:V\to E\) and an \(\mathcal O_K\)-submodule \(L\subseteq V\), set
\[
\operatorname{slope}(\rho,L)
=
\operatorname{slope}_{\mathrm{lat}}\bigl(\Lambda_\rho(L)\bigr),
\]
and define
\[
\mu_{\max}(\rho,L)
=
\sup\{t:\exists N\subseteq L,\ N\neq 0,\ \operatorname{slope}(\rho,N)=t\}.
\]
For \(\mathbb Z\)-submodules \(L,N\subseteq E\), we say that \(N\) is saturated in \(L\), written \(\operatorname{IsSaturated}(L,N)\), if \(N\subseteq L\) and \(L\cap\operatorname{span}_{\mathbb R}(N)=N\). For an additive map \(\rho:V\to E\) and \(\mathcal O_K\)-submodules \(N,L\subseteq V\), we write \(\operatorname{IsSat}(\rho,L,N)\) when \(N\subseteq L\) and \(\operatorname{IsSaturated}(\Lambda_\rho(L),\Lambda_\rho(N))\). For \(\mathbb Z\)-submodules \(L,N\subseteq E\), let \(\operatorname{quot}(L,N)\) be the image of \(L\) under the orthogonal projection onto \((\operatorname{span}_{\mathbb R}N)^\perp\), regarded as a \(\mathbb Z\)-submodule. Then
\[
\mu_{\min}(\rho,L)
=
\inf\{t:\exists N,\ \operatorname{IsSat}(\rho,L,N),\ N\neq L,\ 
\operatorname{slope}_{\mathrm{lat}}(\operatorname{quot}(\Lambda_\rho(L),\Lambda_\rho(N)))=t\}.
\]

Now let \(K\) be a number field with a star operation, and let \(V\) be an additive commutative group with a \(K\)-module structure and an \(\mathcal O_K\)-module structure. Let \(n_K=|\Sigma_K|\) be the number of infinite places of \(K\), let \(r(L)=\dim_K\operatorname{span}_K(L)\) for an \(\mathcal O_K\)-submodule \(L\subseteq V\), and let \(\Delta_K\) be the discriminant of \(K\). For a finite basis \(b\) indexed by \(I\) and matrix family \(X\), define
\[
H_{b,X}(L)
=
2^{n_K r(L)}|\Delta_K|^{-r(L)/2}\operatorname{covol}\bigl(\Lambda_{\mathcal R_{b,X}}(L)\bigr),
\qquad
\mathrm{sz}_{b,X}(L)
=
H_{b,X}(L)^{1/(2 n_K r(L))}.
\]
For \(\mathcal O_K\)-submodules \(L,S\subseteq V\), define
\[
Q_{b,X}(L,S)=\operatorname{quot}\bigl(\Lambda_{\mathcal R_{b,X}}(L),\Lambda_{\mathcal R_{b,X}}(S)\bigr),
\]
\[
H^Q_{b,X}(L,S)
=
2^{n_K(r(L)-r(S))}|\Delta_K|^{-(r(L)-r(S))/2}\operatorname{covol}\bigl(Q_{b,X}(L,S)\bigr),
\]
and
\[
\mathrm{sz}^Q_{b,X}(L,S)
=
H^Q_{b,X}(L,S)^{1/(2 n_K(r(L)-r(S)))}.
\]
For an \(\mathcal O_K\)-submodule \(B\subseteq V\),
\[
\ell_{b,X}(B)
=
\inf\{\mathrm{sz}_{b,X}(R):R\subseteq B,\ R\neq 0\}.
\]
For an \(\mathcal O_K\)-submodule \(A\subseteq V\),
\[
\mathcal G_{b,X}(A)
=
\sup\{\mathrm{sz}^Q_{b,X}(A,S):\operatorname{IsSat}(\mathcal R_{b,X},A,S),\ S\neq A\}.
\]

<!-- lean: Formalism.HN.dualLat -->
**Definition 1 (Dual lattice).** Let \(K\) be a number field, let \(V\) be an additive commutative group with a \(K\)-module structure and a compatible \(\mathcal O_K\)-module structure (satisfying the scalar-tower property for \(\mathcal O_K\hookrightarrow K\) acting on \(V\)), and let \(A\subseteq V\) be an \(\mathcal O_K\)-submodule. The dual lattice of \(A\) is the \(\mathcal O_K\)-submodule \(\mathcal D(A)\subseteq V^*=\operatorname{Hom}_K(V,K)\) given by
\[
\mathcal D(A)=\{f\in V^*:\forall x\in A,\ f(x)\in \mathcal O_K\},
\]
where \(\mathcal O_K\) is identified with its image in \(K\).

<!-- lean: Formalism.HN.dualFrame -->
**Definition 2 (Dual frame).** Let \(K\) be a number field, let \(I\) be a finite set, and let \(X:\Sigma_K\to M_I(\mathbb C)\) be a family of complex \(I\times I\) matrices indexed by the infinite places of \(K\). The dual frame is
\[
X^\sharp(v)=\bigl((X(v))^T\bigr)^{-1}.
\]
In the propositions below the determinants of \(X(v)\) are units, so \(X^\sharp(v)\) is well defined.

<!-- lean: Formalism.HN.Rerealize -->
**Proposition 3 (Realization invariance).** Let \(K\) be a number field with a star operation, and let \(V\) and \(V'\) be additive commutative groups with \(K\)-module and compatible \(\mathcal O_K\)-module structures (satisfying the scalar-tower property for \(\mathcal O_K\hookrightarrow K\) on \(V\) and \(V'\)). Let \(b\) and \(b'\) be \(K\)-bases of \(V\) and \(V'\) indexed by finite sets \(I\) and \(J\), and let \(X\) and \(X'\) be families of complex matrices at the infinite places. Assume that \(X(v)\) and \(X'(v)\) are invertible for every \(v\in\Sigma_K\). Let \(\psi:V\to V'\) be an injective \(K\)-linear map satisfying
\[
\operatorname{normAt}_{b',X',v}(\psi(x))=\operatorname{normAt}_{b,X,v}(x)
\]
for every infinite place \(v\) and every \(x\in V\). Then for every finitely generated \(\mathcal O_K\)-submodule \(A\subseteq V\), writing \(A'\) for the image of \(A\) under the \(\mathcal O_K\)-linear map obtained by restricting scalars of \(\psi\), one has
\[
H_{b',X'}(A')=H_{b,X}(A),\qquad
\mathrm{sz}_{b',X'}(A')=\mathrm{sz}_{b,X}(A),
\]
\[
\operatorname{slope}(\mathcal R_{b',X'},A')=\operatorname{slope}(\mathcal R_{b,X},A),
\]
\[
\mu_{\max}(\mathcal R_{b',X'},A')=\mu_{\max}(\mathcal R_{b,X},A),\qquad
\mu_{\min}(\mathcal R_{b',X'},A')=\mu_{\min}(\mathcal R_{b,X},A),
\]
\[
\ell_{b',X'}(A')=\ell_{b,X}(A),\qquad
\mathcal G_{b',X'}(A')=\mathcal G_{b,X}(A).
\]
Thus the normalized covolume, size, slope, maximal and minimal slopes, least size, and largest size are invariant under an injective local isometry.

<!-- lean: Formalism.HN.QuotRealize -->
**Proposition 4 (Quotient realization).** Let \(K\) be a totally complex number field with a star operation. Let \(V\) be an additive commutative group with \(K\)-module and compatible \(\mathcal O_K\)-module structures (satisfying the scalar-tower property for \(\mathcal O_K\hookrightarrow K\) on \(V\)). Let \(b\) be a \(K\)-basis of \(V\) indexed by a finite set \(I\), and let \(X:\Sigma_K\to M_I(\mathbb C)\) be a family with \(X(v)\) invertible for every infinite place \(v\). Let \(A\subseteq V\) be a finitely generated \(\mathcal O_K\)-submodule, and let \(S\subseteq V\) be an \(\mathcal O_K\)-submodule such that \(\operatorname{IsSat}(\mathcal R_{b,X},A,S)\) holds. Then there exist a finite index set \(J\), a \(K\)-basis \(b'\) of \(V/\operatorname{span}_K(S)\), and a family \(X':\Sigma_K\to M_J(\mathbb C)\) with \(X'(v)\) invertible for every infinite place \(v\) such that the following hold.

First, let \(\Phi_I:\mathbb C^I\xrightarrow{\sim}\ell^2(I,\mathbb C)\) denote the canonical identification equipping \(\mathbb C^I\) with its standard Hermitian \(\ell^2\)-norm, and for each infinite place \(v\) let
\[
W_v=\operatorname{span}_{\mathbb C}\{\Phi_I(\operatorname{fcoord}_{b,X,v}(s)):s\in\operatorname{span}_K(S)\}.
\]
Let \(P_v\) be the orthogonal projection onto \(W_v^\perp\). Then for every \(x\in V\),
\[
\operatorname{normAt}_{b',X',v}([x])
=
\left\|P_v\bigl(\Phi_I(\operatorname{fcoord}_{b,X,v}(x))\bigr)\right\|,
\]
where \([x]\) denotes the class of \(x\) in \(V/\operatorname{span}_K(S)\).

Second, for every \(\mathcal O_K\)-submodule \(N\subseteq V\) with \(S\subseteq N\subseteq A\), let \(N'\) be the image of \(N\) under the quotient map \(V\to V/\operatorname{span}_K(S)\), with scalars restricted to \(\mathcal O_K\). Then
\[
H^Q_{b,X}(N,S)=H_{b',X'}(N'),\qquad
\mathrm{sz}^Q_{b,X}(N,S)=\mathrm{sz}_{b',X'}(N').
\]

<!-- lean: Formalism.HN.DualPl -->
**Proposition 5 (Duality).** Let \(K\) be a totally complex number field with a star operation. Let \(V\) be an additive commutative group with \(K\)-module and compatible \(\mathcal O_K\)-module structures (satisfying the scalar-tower property for \(\mathcal O_K\hookrightarrow K\) on \(V\)). Let \(b\) be a \(K\)-basis of \(V\) indexed by a finite set \(I\), and let \(X:\Sigma_K\to M_I(\mathbb C)\) be a family with \(X(v)\) invertible for every infinite place \(v\). Let \(A\subseteq V\) be a finitely generated \(\mathcal O_K\)-submodule such that \(\operatorname{span}_K(A)=V\). Let \(b^*\) be the dual basis of \(V^*=\operatorname{Hom}_K(V,K)\), and let \(X^\sharp\) be the dual frame of \(X\). Then the dual lattice \(\mathcal D(A)\) is finitely generated over \(\mathcal O_K\) and spans \(V^*\) over \(K\), and
\[
H_{b^*,X^\sharp}(\mathcal D(A))=H_{b,X}(A)^{-1},
\qquad
\mathrm{sz}_{b^*,X^\sharp}(\mathcal D(A))=\mathrm{sz}_{b,X}(A)^{-1},
\]
\[
\ell_{b^*,X^\sharp}(\mathcal D(A))=\mathcal G_{b,X}(A)^{-1},
\qquad
\mathcal G_{b^*,X^\sharp}(\mathcal D(A))=\ell_{b,X}(A)^{-1}.
\]
Finally, let \(\mathrm{ev}:V\to V^{**}\) be the canonical evaluation map, and restrict its scalars to \(\mathcal O_K\). Then the preimage of \(\mathcal D(\mathcal D(A))\) under this restricted evaluation map is exactly \(A\):
\[
\{v\in V:\mathrm{ev}(v)\in\mathcal D(\mathcal D(A))\}=A.
\]
