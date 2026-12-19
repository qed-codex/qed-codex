---
module: "src/Formalism/GradedWeylDivisibility/StatementD.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up combinatorial indexing and states a collection of formal assertions about dual Weyl modules and their behavior under row changes, diagonal rescalings, coefficient automorphisms, duality, and tensor products. The central objects are an interlacing exponent set, a row-weight basis for the dual Weyl submodule, and the transformed submodule obtained by pulling back the dual Weyl module along a row action. The main assertions are the existence of a standard monomial basis, finiteness of the interlacing index set, diagonal and multiplicative laws for row actions, transformed basis statements, an inclusion statement for transformed submodules, a duality statement for lattices, a tensor-product basis statement, a block-action compatibility statement, and a twisted-submodule membership criterion. The module contains no proofs: the declarations whose names indicate basis, finiteness, membership, or compatibility are proposition-valued definitions recording formal assertions, not theorems proved here.

Write \([k]=\{0,\dots,k-1\}\). For a commutative ring \(R\), let \(R[X]\) denote the polynomial ring \(R[X_{a,t}:a\in[k],\ t\in[n]]\). Exponents are finitely supported functions \(m:[k]\times[n]\to\mathbb N\), and \(X^m\) denotes the corresponding monomial. The row degree of \(m\) in row \(a\) is \(\operatorname{rdeg}_a(m)=\sum_{t\in[n]}m_{a,t}\). The row weight of the variable \(X_{a,t}\) is the standard basis vector \(\epsilon_a\in\mathbb N^k\); a polynomial is row-weighted homogeneous of weight \(\mu\in\mathbb N^k\) if each of its monomials has row degree \(\mu\). For a matrix \(G=(G_{a,b})\in M_k(R)\), let \(\rho_G\) denote the \(R\)-algebra endomorphism of \(R[X]\) sending \(X_{a,t}\) to \(\sum_{b\in[k]}G_{a,b}X_{b,t}\). It acts on row indices and fixes columns and coefficients.

For \(l<j\) in \([n]\), let \(C_{l,j}:R[X]\to R[T,X]\) be the \(R\)-algebra homomorphism into the polynomial ring with one additional indeterminate \(T\) sending \(X_{a,j}\mapsto X_{a,j}+T X_{a,l}\) and \(X_{a,t}\mapsto X_{a,t}\) for \(t\ne j\), and let \(\iota_{\mathrm{var}}:R[X]\to R[T,X]\) be the inclusion \(X_{a,t}\mapsto X_{a,t}\). The dual Weyl submodule \(\mathcal D_R(k,n,\nu)\subseteq R[X]\) is the submodule of polynomials that are column-weight homogeneous of weight \(\nu\) (where \(X_{a,t}\) has column weight \(\epsilon_t\in\mathbb N^n\)) and satisfy \(C_{l,j}(F)=\iota_{\mathrm{var}}(F)\) for all \(l<j\). For an algebra map \(\iota_{R\to K}:R\to K\), write the same symbol \(\iota_{R\to K}:R[X]\to K[X]\) for the induced coefficientwise ring homomorphism, and write \(\iota_{R\to K}\mathcal D_R(k,n,\nu)\) for the image of \(\mathcal D_R(k,n,\nu)\) under \(\iota_{R\to K}\), viewed as an \(R\)-submodule of \(K[X]\) (not its \(K\)-linear span). An exponent vector \(m:[k]\times[n]\to_{\mathrm{fin}}\mathbb N\) is *interlaced* if for every consecutive pair of columns \(l,j\in[n]\) with \(j=l+1\) and every row \(a\in[k]\), one has \(\sum_{b\le a}m(b,j)\le\sum_{b<a}m(b,l)\). Order the variable indices \([k]\times[n]\) column-major via \((a,t)\mapsto t\cdot k+a\in[nk]\), and let \(\prec_{\mathrm{col}}\) be the resulting lexicographic monomial order on exponent vectors (comparing \((m(a,t))\) lexicographically in increasing order of \(t\cdot k+a\)), with \(\deg_{\prec_{\mathrm{col}}}\) and \(\operatorname{lc}_{\prec_{\mathrm{col}}}\) denoting degree and leading coefficient with respect to \(\prec_{\mathrm{col}}\). For a finite tuple \(\mathbf s=(s_0,\dots,s_{q-1})\) of natural numbers, define \(\operatorname{shape}(\mathbf s)(t)=\#\{i:t<s_i\}\). For \(r\le n\) and a strictly increasing row list \(A=(a_0<\cdots<a_{r-1})\), let \(\operatorname{minor}_A\) be the determinant of the submatrix using rows \(A\) and columns \(0,\dots,r-1\). For a tuple \(\mathbf s\) and strictly increasing row maps \(A_i:[s_i]\to[k]\), define the bideterminant \(\operatorname{bidet}_{\mathbf s,\mathbf A}=\prod_i\operatorname{minor}_{A_i}\).

<!-- lean: Formalism.GradedWeylDivisibility.ssIdx -->
**Definition 1 (Interlacing exponent set).** For \(k,n\in\mathbb N\) and \(\nu:[n]\to\mathbb N\), let
\[
\mathcal I(k,n,\nu)=\left\{m:[k]\times[n]\to_{\mathrm{fin}}\mathbb N:\ m\text{ is interlaced and }\sum_{a\in[k]}m_{a,t}=\nu_t\text{ for every }t\in[n]\right\}.
\]
Thus \(\mathcal I(k,n,\nu)\) consists of the interlacing exponent vectors whose column sums are prescribed by \(\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.rowWt -->
**Definition 2 (Row weight of an exponent vector).** For an exponent vector \(m:[k]\times[n]\to_{\mathrm{fin}}\mathbb N\), define \(\operatorname{rwt}(m):[k]\to\mathbb N\) by \(\operatorname{rwt}(m)(a)=\operatorname{rdeg}_a(m)=\sum_{t\in[n]}m_{a,t}\).

<!-- lean: Formalism.GradedWeylDivisibility.IsWeightBasis -->
**Definition 3 (Weight basis).** Let \(R\) be a commutative ring, let \(k,n\in\mathbb N\), let \(\nu:[n]\to\mathbb N\), let \(J\) be an index type, let \((b_i)_{i\in J}\) be a family in \(R[X]\), and let \(\mu_i\in\mathbb N^k\) for each \(i\in J\). The family is a weight basis for \(\mathcal D_R(k,n,\nu)\) with weights \(\mu\) if: the family \((b_i)\) is \(R\)-linearly independent; the \(R\)-span of the set \(\{b_i:i\in J\}\) equals \(\mathcal D_R(k,n,\nu)\); and each \(b_i\) is row-weighted homogeneous of weight \(\mu_i\).

<!-- lean: Formalism.GradedWeylDivisibility.nablaL -->
**Definition 4 (Transformed submodule).** Let \(R\) be a commutative ring, \(K\) a field, \(R\to K\) an algebra map, \(k,n\in\mathbb N\), \(\nu:[n]\to\mathbb N\), and \(\Gamma\in M_k(K)\). Define
\[
\nabla_{R,K}(k,n,\nu;\Gamma)
=\{F\in K[X]:\rho_\Gamma(F)\in \iota_{R\to K}\mathcal D_R(k,n,\nu)\},
\]
viewed as an \(R\)-submodule of \(K[X]\) by restriction of scalars.

<!-- lean: Formalism.GradedWeylDivisibility.SSBasis -->
**Definition 5 (Standard-basis assertion).** The following proposition is defined. For every commutative domain \(R\), every \(k,n\in\mathbb N\), and every \(\nu:[n]\to\mathbb N\), there exists a family \((b_m)_{m\in\mathcal I(k,n,\nu)}\) in \(R[X]\) such that:
1. \((b_m)\) is a weight basis for \(\mathcal D_R(k,n,\nu)\) with weight of \(b_m\) equal to \(\operatorname{rwt}(m)\);
2. for every \(m\in\mathcal I(k,n,\nu)\), \(\deg_{\prec_{\mathrm{col}}}(b_m)=m\) and \(\operatorname{lc}_{\prec_{\mathrm{col}}}(b_m)=1\);
3. for every \(m\in\mathcal I(k,n,\nu)\), there exist \(q\in\mathbb N\), sizes \(s_i\in\mathbb N\) with \(s_i\le n\) for \(i\in[q]\), and strictly increasing row maps \(A_i:[s_i]\to[k]\), such that \(\operatorname{shape}(\mathbf s)=\nu\) and \(b_m=\operatorname{bidet}_{\mathbf s,\mathbf A}\).

<!-- lean: Formalism.GradedWeylDivisibility.SSIdxFinite -->
**Definition 6 (Finiteness assertion for the interlacing set).** The proposition asserts that for every \(k,n\in\mathbb N\) and every \(\nu:[n]\to\mathbb N\), the set \(\mathcal I(k,n,\nu)\) is finite.

<!-- lean: Formalism.GradedWeylDivisibility.RowActDiagWeight -->
**Definition 7 (Diagonal row action on weight vectors).** The proposition asserts that for every commutative ring \(R\), every \(k,n\in\mathbb N\), every vector \(\tau\in R^k\), every weight \(\mu\in\mathbb N^k\), and every row-weighted homogeneous polynomial \(f\in R[X]\) of weight \(\mu\),
\[
\rho_{\operatorname{diag}(\tau)}(f)=\left(\prod_{a\in[k]}\tau_a^{\mu_a}\right)f.
\]
No nonvanishing condition is imposed on the entries of \(\tau\).

<!-- lean: Formalism.GradedWeylDivisibility.RowActMul -->
**Definition 8 (Multiplicativity of row actions).** The proposition asserts that for every commutative ring \(R\), every \(k,n\in\mathbb N\), and all matrices \(P,Q\in M_k(R)\),
\[
\rho_P\circ\rho_Q=\rho_{QP}.
\]
In words, applying the row action of \(Q\) first and then the row action of \(P\) is the same as applying the row action of the matrix product \(QP\).

<!-- lean: Formalism.GradedWeylDivisibility.NablaLBasis -->
**Definition 9 (Transformed basis over \(R\)).** Let \(R\) be a commutative domain, \(K\) a field, and \(R\to K\) an injective algebra map. Let \((b_i)_{i\in J}\) be a weight basis for \(\mathcal D_R(k,n,\nu)\) with weights \(\mu_i\). The proposition asserts that for every \(\Gamma\in M_k(K)\) whose determinant is a unit, the family
\[
i\longmapsto \rho_{\Gamma^{-1}}\bigl(\iota_{R\to K}(b_i)\bigr)
\]
is \(R\)-linearly independent, and its \(R\)-span is \(\nabla_{R,K}(k,n,\nu;\Gamma)\).

<!-- lean: Formalism.GradedWeylDivisibility.NablaLKBasis -->
**Definition 10 (Transformed basis over \(K\)).** Let \(R\) be a commutative domain, \(K\) a field, and \(R\to K\) an injective algebra map. Let \((b_i)_{i\in J}\) be a weight basis for \(\mathcal D_R(k,n,\nu)\) with weights \(\mu_i\). The proposition asserts that for every \(\Xi\in M_k(K)\) whose determinant is a unit, the family
\[
i\longmapsto \rho_{\Xi^{-1}}\bigl(\iota_{R\to K}(b_i)\bigr)
\]
is \(K\)-linearly independent, and its \(K\)-span is \(\mathcal D_K(k,n,\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.NablaLDiag -->
**Definition 11 (Diagonal normalization of a transformed basis).** Let \(R\) be a commutative domain, \(K\) a field, and \(R\to K\) an injective algebra map. Let \((b_i)_{i\in J}\) be a weight basis for \(\mathcal D_R(k,n,\nu)\) with weights \(\mu_i\). Let \(\Phi\in M_k(K)\) have unit determinant, and let \(\theta\in K^k\) have all entries nonzero. For each \(i\in J\), put \(c_i=\prod_{a\in[k]}\theta_a^{\mu_i(a)}\). The proposition asserts that the family
\[
i\longmapsto c_i^{-1}\rho_{\Phi^{-1}}\bigl(\iota_{R\to K}(b_i)\bigr)
\]
is \(R\)-linearly independent, and its \(R\)-span is \(\nabla_{R,K}(k,n,\nu;\Phi\operatorname{diag}(\theta))\).

<!-- lean: Formalism.GradedWeylDivisibility.NablaLTwist -->
**Definition 12 (Compatibility with coefficient automorphisms).** Let \(R\) be a commutative ring, \(K\) a field, and \(R\to K\) an algebra map. Let \(\phi:K\to K\) and \(\psi:R\to R\) be ring automorphisms satisfying \(\phi(\iota_{R\to K}(x))=\iota_{R\to K}(\psi(x))\) for all \(x\in R\). The proposition asserts that for every \(k,n\in\mathbb N\), every \(\nu:[n]\to\mathbb N\), every \(\Omega\in M_k(K)\), and every \(F\in K[X]\),
\[
F\in\nabla_{R,K}(k,n,\nu;\Omega)
\quad\Longleftrightarrow\quad
\phi(F)\in\nabla_{R,K}(k,n,\nu;\Omega^\phi),
\]
where \(\phi(F)\) is obtained by applying \(\phi\) coefficientwise and \(\Omega^\phi=(\phi(\Omega_{a,b}))\).

<!-- lean: Formalism.GradedWeylDivisibility.NablaLLe -->
**Definition 13 (Inclusion in the dual Weyl module).** The proposition asserts that for every commutative ring \(R\), field \(K\), algebra map \(R\to K\), \(k,n\in\mathbb N\), \(\nu:[n]\to\mathbb N\), and \(\Sigma\in M_k(K)\), if \(\det\Sigma\) is a unit, then every \(F\in\nabla_{R,K}(k,n,\nu;\Sigma)\) belongs to \(\mathcal D_K(k,n,\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.dualLat -->
**Definition 14 (Dual lattice of an \(R\)-submodule).** Let \(R\) be a commutative ring, \(K\) a field, and \(R\to K\) an algebra map. Let \(V\) be a \(K\)-vector space that is also an \(R\)-module compatibly with the scalar tower \(R\to K\to V\). For an \(R\)-submodule \(M\subseteq V\), define
\[
\mathcal L_R(M)=\{\varphi\in\operatorname{Hom}_K(V,K):\varphi(v)\in\iota_{R\to K}(R)\text{ for all }v\in M\}.
\]
This is an \(R\)-submodule of the \(K\)-dual \(V^*=\operatorname{Hom}_K(V,K)\).

<!-- lean: Formalism.GradedWeylDivisibility.DualLatBasis -->
**Definition 15 (Dual-basis assertion).** Let \(R\) be a commutative domain, \(K\) a field, and \(R\to K\) an injective algebra map. Let \(V\) be a \(K\)-vector space with compatible \(R\)-module structure, and let \((e_j)_{j\in J}\) be a finite \(K\)-basis of \(V\), with dual basis \((\epsilon_j)_{j\in J}\). The proposition asserts that \((\epsilon_j)_{j\in J}\) is \(R\)-linearly independent and that
\[
\mathcal L_R\bigl(\operatorname{span}_R\{e_j:j\in J\}\bigr)
=\operatorname{span}_R\{\epsilon_j:j\in J\}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.blockEmb -->
**Definition 16 (Block embedding).** Let \(K\) be a commutative ring, \(S\) a type, \(k,n\in\mathbb N\), and \(\sigma\in S\). Define the \(K\)-algebra homomorphism
\[
E_\sigma:K[X_{a,t}]\longrightarrow K[X_{\sigma,a,t}]
\]
by \(E_\sigma(X_{a,t})=X_{\sigma,a,t}\). It places a copy of the original polynomial ring in the block indexed by \(\sigma\).

<!-- lean: Formalism.GradedWeylDivisibility.tensorLat -->
**Definition 17 (Tensor-product submodule).** Let \(R\) be a commutative ring, \(K\) a commutative ring, \(R\to K\) an algebra map, \(S\) a finite type, and let \((M_\sigma)_{\sigma\in S}\) be a family of \(R\)-submodules of \(K[X]\). Define
\[
\mathcal T_R(M_\bullet)
=\operatorname{span}_R\left\{\prod_{\sigma\in S}E_\sigma(F_\sigma):F_\sigma\in M_\sigma\text{ for every }\sigma\in S\right\}
\subseteq K[X_{\sigma,a,t}].
\]

<!-- lean: Formalism.GradedWeylDivisibility.TensorBasis -->
**Definition 18 (Tensor-basis assertion).** Let \(R\) be a commutative domain, \(K\) a field that is a fraction field of \(R\), and let \(S\) be a finite type. Let \((M_\sigma)_{\sigma\in S}\) be \(R\)-submodules of \(K[X]\), and for each \(\sigma\) let \((b_\sigma(j))_{j\in J_\sigma}\) be a family in \(K[X]\) that is \(R\)-linearly independent and whose \(R\)-span is \(M_\sigma\). The proposition asserts that the product family
\[
i\longmapsto \prod_{\sigma\in S}E_\sigma(b_\sigma(i_\sigma)),
\qquad i\in\prod_{\sigma\in S}J_\sigma,
\]
is \(R\)-linearly independent and has \(R\)-span equal to \(\mathcal T_R(M_\bullet)\).

<!-- lean: Formalism.GradedWeylDivisibility.blockAct -->
**Definition 19 (Blockwise row action).** Let \(K\) be a commutative ring, \(S\) a type, \(k,n\in\mathbb N\), and let \(G_\sigma\in M_k(K)\) for each \(\sigma\in S\). Define the \(K\)-algebra endomorphism \(\beta_G\) of \(K[X_{\sigma,a,t}]\) by
\[
\beta_G(X_{\sigma,a,t})=\sum_{b\in[k]}(G_\sigma)_{a,b}X_{\sigma,b,t}.
\]
Thus \(\beta_G\) applies the row action of \(G_\sigma\) independently in each block \(\sigma\).

<!-- lean: Formalism.GradedWeylDivisibility.BlockActTensor -->
**Definition 20 (Block action on tensor submodules).** Let \(R\) be a commutative ring, \(K\) a commutative ring, \(R\to K\) an algebra map, \(S\) a finite type, \(k,n\in\mathbb N\), and \(G:S\to M_k(K)\). The proposition asserts two facts. First, for every \(\sigma\in S\) and every \(F\in K[X]\),
\[
\beta_G(E_\sigma(F))=E_\sigma(\rho_{G_\sigma}(F)).
\]
Second, if \((M_\sigma)\) and \((M'_\sigma)\) are families of \(R\)-submodules such that \(\rho_{G_\sigma}(M_\sigma)\subseteq M'_\sigma\) for every \(\sigma\in S\), then
\[
\beta_G\bigl(\mathcal T_R(M_\bullet)\bigr)\subseteq\mathcal T_R(M'_\bullet).
\]

<!-- lean: Formalism.GradedWeylDivisibility.nablaLTw -->
**Definition 21 (Twisted transformed submodule).** Let \(R\) be a commutative ring, \(K\) a field, \(R\to K\) an algebra map, \(m\in\mathbb N\), \(\lambda:[m+1]\to\mathbb Z\), and \(\Gamma\in M_{m+1}(K)\). Let \(d=\det\Gamma\), let \(r=\lambda_m\) be the value of \(\lambda\) at the last index, and define \(\nu_t=\max(\lambda_t-r,0)\) for \(t\in[m+1]\). Define
\[
\nabla^{\mathrm{tw}}_{R,K}(m,\lambda;\Gamma)
=d^{-r}\,\nabla_{R,K}(m+1,m+1,\nu;\Gamma),
\]
the image of \(\nabla_{R,K}(m+1,m+1,\nu;\Gamma)\) under multiplication by the integer power \(d^{-r}\).

<!-- lean: Formalism.GradedWeylDivisibility.NablaLTwMem -->
**Definition 22 (Membership criterion for the twisted submodule).** The proposition asserts that for every commutative ring \(R\), field \(K\), algebra map \(R\to K\), \(m\in\mathbb N\), \(\lambda:[m+1]\to\mathbb Z\), and \(\Gamma\in M_{m+1}(K)\) with unit determinant, and for every \(F\in K[X]\), one has
\[
F\in\nabla^{\mathrm{tw}}_{R,K}(m,\lambda;\Gamma)
\quad\Longleftrightarrow\quad
d^{\lambda_m}\rho_\Gamma(F)\in
\iota_{R\to K}\mathcal D_R(m+1,m+1,\nu),
\]
where \(d=\det\Gamma\) and \(\nu_t=\max(\lambda_t-\lambda_m,0)\).
