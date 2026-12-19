---
module: "src/Formalism/SizeWindowBrackets/ChainSlopeWindows/JointDModelAppliesUnitLattice.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module develops a matrix-to-linear-map dictionary for complex matrices, transfers weighted Gram and frame-operator estimates across that dictionary, and then proves the flat lattice theorem, its sharp form, a ramification condition, a joint ramified estimate, a slope comparison, and a word-count bound.

For types \(X,Y\), let \(M_{X,Y}(\mathbb C)\) be the complex matrices with rows indexed by \(X\) and columns by \(Y\), and let \(A^{\mathsf H}\) be the conjugate transpose of a matrix \(A\). For a finite type \(X\), let \(E_X=\mathbb C^X\) with its standard Hermitian inner product. For finite \(X,Y\), let
\[
\Theta_{X,Y}\colon M_{X,Y}(\mathbb C)\longrightarrow \operatorname{Lin}(E_Y,E_X)
\]
be the matrix-to-Euclidean-linear-map construction. We write \(\operatorname{tr}\) for the trace of a square matrix or an endomorphism. For an endomorphism \(T\) of a finite-dimensional complex inner-product space,
\[
\operatorname{HS}_2(T)=\Re\operatorname{tr}(T^*T),
\]
and for a finite matrix \(M\),
\[
\operatorname{hsSq}(M)=\sum_{i,j}|M_{ij}|^2.
\]
For a linear map \(B\colon V\to H\) between finite-dimensional complex inner-product spaces and \(c\in\mathbb R\),
\[
\mathcal K_c(B)=c\,B^*B
\]
as an endomorphism of \(V\). For a finite family \(B_i\colon V_i\to H\) and weights \(\gamma_i\in\mathbb R\),
\[
\mathcal Q_\gamma((B_i))=\sum_i \gamma_i\,B_iB_i^*
\]
as an endomorphism of \(H\).

For matrices \(C_i\in M_{\alpha,\iota_i}\), define
\[
\mathcal K^{\mathrm p}_{C,\gamma}(i,j)=\sqrt{\gamma_i\gamma_j}\,C_i^{\mathsf H}C_j,
\qquad
\mathcal K^{\mathrm d}_{C,\gamma}(i)=\mathcal K^{\mathrm p}_{C,\gamma}(i,i).
\]
When \(I\) is finite, define
\[
\mathcal Q^{\mathrm m}_{C,\gamma}=\sum_{i\in I}\gamma_i\,C_iC_i^{\mathsf H}\in M_{\alpha,\alpha}(\mathbb C).
\]
When \(I\) is finite, also put \(R(\iota)=\sum_{i\in I}|\iota_i|\). For equivalences \(e\colon X\to X'\) and \(f\colon Y\to Y'\), let \(\operatorname{reindex}_{e,f}\) be the matrix reindexing. Let \(e_\alpha\colon\alpha\to\mathrm{Fin}(|\alpha|)\) and \(e_i\colon\iota_i\to\mathrm{Fin}(|\iota_i|)\) be the chosen bijections. For a family \(C_i\in M_{\alpha,\iota_i}\),
\[
\operatorname{toFin}(C)_i=\operatorname{reindex}_{e_\alpha,e_i}(C_i).
\]
For a family \(U_i\in M_{\iota^{\mathrm f}_i,\iota_i}\), with \(e^{\mathrm f}_i\colon\iota^{\mathrm f}_i\to\mathrm{Fin}(|\iota^{\mathrm f}_i|)\),
\[
\operatorname{toFinV}(U)_i=\operatorname{reindex}_{e^{\mathrm f}_i,e_i}(U_i).
\]

On the \(\mathrm{Fin}\)-indexed side, for a finite index type \(I\), a natural number \(D\), dimensions \(d_i\), matrices \(C_i\in M_{\mathrm{Fin}\,D,\mathrm{Fin}\,d_i}\), and weights \(\gamma_i\), define \(\mathcal K_p(C,\gamma;i,j)\), \(\mathcal K_d(C,\gamma;i)\), and \(\mathcal Q_m(C,\gamma)\) by the same formulas with \(D\) rows and dimensions \(d_i\). Put \(R(d)=\sum_i d_i\). Define
\[
\Phi_1(C,\gamma,\eta):\quad
\Re\operatorname{tr}(\mathcal Q_m(C,\gamma)^2)
\le
\frac{(1+\eta)\bigl(\Re\operatorname{tr}\mathcal Q_m(C,\gamma)\bigr)^2}{D},
\]
and
\[
\Phi_2(C,\gamma,e):\quad
\sum_i \operatorname{hsSq}\bigl(\mathcal K_d(C,\gamma;i)-1\bigr)
\le e\,R(d).
\]
Define \(\operatorname{InS}_{\mathrm{fin}}(C,\gamma,D_\ast,\eta_0,\eta_1,e_0)\) by the three conditions
\[
\operatorname{hsSq}\bigl(\mathcal K_p(C,\gamma;i,j)\bigr)
\le \frac{(1+\eta_0)d_i d_j}{D_\ast}\quad(i\ne j),
\]
\[
\operatorname{hsSq}\bigl(\mathcal K_d(C,\gamma;i)-1\bigr)
\le e_0\,d_i,
\]
and
\[
D\le (1+\eta_1)D_\ast.
\]
Define \(\operatorname{InSG}(C,\gamma,D_\ast,\eta_0,\eta_1,e_0)\) by the analogous three conditions with \(|\alpha|\) in place of \(D\) and \(|\iota_i|\) in place of \(d_i\). Define
\[
\operatorname{FTR}(C,\gamma,\eta):\quad
\Re\operatorname{tr}\bigl(\mathcal Q_\gamma((\Theta(C_i)))^2\bigr)
\le
\frac{(1+\eta)\bigl(\Re\operatorname{tr}\mathcal Q_\gamma((\Theta(C_i)))\bigr)^2}{|\alpha|},
\]
and
\[
\operatorname{FD}(C,\gamma,e):\quad
\sum_i \operatorname{HS}_2\bigl(\mathcal K_{\gamma_i}(\Theta(C_i))-I\bigr)
\le e\,R(\iota).
\]
For real variables,
\[
\phi(H,u)=u\log(1+H/u),
\]
\[
\operatorname{ErrF}(\delta,u,H,\eta,e)
=
(1-\delta)^{-1}\bigl(4\phi(H,u)+(\eta+4\sqrt e)H\bigr),
\]
and
\[
\operatorname{ConclF}(s,\mu,\ell,\delta,u,H,\eta,e)
=
\bigl(s-\ell-\operatorname{ErrF}(\delta,u,H,\eta,e)\le \mu\bigr).
\]

For the lattice-theoretic statements, let \(K\) be a number field with a star-ring structure, let \(\mathcal O_K\) be its ring of integers, and let \(\mathrm{Pl}_K\) be its set of infinite places. For a basis \(b\) of a \(K\)-vector space \(V\) and matrices \(X_w\), define \(\operatorname{realize}(b,X)\) as follows. For \(x=\sum_i c_i b_i\) and \(w\in\mathrm{Pl}_K\), put \(\operatorname{vec}_w(x)=(w(c_i))_{i\in\iota}\) and \(\operatorname{fcoord}_w(x)=(X_w)^{-1}\operatorname{vec}_w(x)\). Then \(\operatorname{realize}(b,X)(x)\) has coordinate at \((w,i,0)\) equal to \(\Re(\operatorname{fcoord}_w(x)_i)\) and at \((w,i,1)\) equal to \(\Im(\operatorname{fcoord}_w(x)_i)\). For an additive homomorphism \(\rho\colon V\to E\) and an \(\mathcal O_K\)-submodule \(L\le V\), let \(z_\rho(L)\) be the image of \(L\) as a \(\mathbb Z\)-lattice in \(E\). For a lattice \(L\) in \(E\), let \(\operatorname{covol}(L)\) be the square root of the determinant of a Gram matrix when \(L\) is discrete, and \(0\) otherwise; set \(\operatorname{rk}(L)=\dim_{\mathbb Z}L\), \(\operatorname{deg}(L)=-\log\operatorname{covol}(L)\), and \(\operatorname{slope}(L)=\operatorname{deg}(L)/\operatorname{rk}(L)\). For \(\rho\) and a submodule \(N\le V\), set \(\operatorname{slope}_\rho(N)=\operatorname{slope}(z_\rho(N))\). Define
\[
\mu_{\max,\rho}(L)=\sup\{\operatorname{slope}_\rho(N):N\le L,\ N\ne0\}.
\]
A submodule \(N\le L\) is saturated if every \(x\in L\) lying in the real span of \(N\) belongs to \(N\); the quotient lattice \(z_\rho(L)/z_\rho(N)\) is the image of \(z_\rho(L)\) under orthogonal projection onto the orthogonal complement of the real span of \(z_\rho(N)\). Define
\[
\mu_{\min,\rho}(L)=\inf\{\operatorname{slope}(z_\rho(L)/z_\rho(N)):N\text{ saturated},\ N\ne L\}.
\]
Set
\[
\mu_{\mathrm D}(b,X,L)=2\operatorname{slope}(z_{\operatorname{realize}(b,X)}(L))-\log 2+\frac{\log|\operatorname{disc}K|}{[K:\mathbb Q]},
\]
and define
\[
\mu_{\max,\mathrm D}(b,X,L)
=
2\mu_{\max,\operatorname{realize}(b,X)}(L)-\log 2+\frac{\log|\operatorname{disc}K|}{[K:\mathbb Q]},
\]
\[
\mu_{\min,\mathrm D}(b,X,L)
=
2\mu_{\min,\operatorname{realize}(b,X)}(L)-\log 2+\frac{\log|\operatorname{disc}K|}{[K:\mathbb Q]}.
\]
For a \(K\)-linear map \(\phi\colon V\to W\), let \(M_w(\phi)\) be the matrix of \(\phi\) from \(b\) to \(b'\) with entries mapped by the embedding \(w\). Define
\[
\operatorname{htMap}(b,X,b',X',\phi)
=
\frac1{|\mathrm{Pl}_K|}
\sum_{w\in\mathrm{Pl}_K}
\log\bigl(\lVert (X'_w)^{-1}M_w(\phi)X_w\rVert_{\mathrm{op}}^2\bigr).
\]

For the following lattice statements, \(K\) is a field with number field and star-ring structures, \(W\) is an additive commutative group with \(K\)-module and \(\mathcal O_K\)-module structures forming a scalar tower, and the \(V_i\) have the analogous structures. The types \(\kappa,\kappa_1,I\) are finite, \(I\) is nonempty when required, \(\kappa\) and \(\kappa_1\) have decidable equality, and each \(\iota_i\) is finite and has decidable equality. Let
\[
\operatorname{LatGeom}(b',X',cc,b,X,N,B,h,v,Y,Y',\mathrm{Ball},\delta)
\]
mean the conjunction of the following conditions:
\[
\forall w,\ \det X'_w\ne0;
\qquad
\forall i,w,\ \det X_{i,w}\ne0;
\qquad
\forall i,\ \det Y_i\ne0;
\qquad
\det Y'\ne0;
\]
\[
cc\text{ is finitely generated},\qquad K\cdot cc=W;
\]
\[
\forall i,\ N_i\text{ is finitely generated},
\qquad
\forall i,\ K\cdot N_i=V_i,
\qquad
0<\sum_i|\iota_i|;
\]
\[
\forall i,\ B_i(N_i)\subseteq cc;
\]
\[
\forall i,\ B_i\ne0\Rightarrow \operatorname{htMap}(b_i,X_i,b',X',B_i)\le h_i;
\]
\[
0\le\delta,\qquad \delta<1,\qquad (1-\delta)|\kappa\oplus\kappa_1|\le|\kappa|;
\]
and for every \(i\), \(k\in\kappa\), \(j\in\iota_i\),
\[
\mathrm{Ball}_i(\mathrm{inl}\,k,j)
=
\bigl((Y')^{-1}M_v(B_i)Y_i\bigr)_{k,j},
\]
where \(\mathrm{inl}\colon\kappa\to\kappa\oplus\kappa_1\) is the left inclusion. Let
\[
\operatorname{LatNum}(b',X',cc,b,X,N,h,s,u,HH)
\]
mean the conjunction
\[
s\sum_i|\iota_i|
\le
\sum_i|\iota_i|\bigl(\mu_{\mathrm D}(b_i,X_i,N_i)-h_i\bigr),
\]
\[
0\le u,
\qquad
\forall i,\ \mu_{\max,\mathrm D}(b_i,X_i,N_i)-h_i\le s+u,
\]
\[
s-\mu_{\min,\mathrm D}(b',X',cc)\le HH,
\qquad
0\le HH.
\]

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.to_euclidean_lin_mul -->
**Theorem 1 (Multiplicativity of the matrix representation).** Let \(m,n,o\) be finite types with decidable equality, let \(P\in M_{m,n}(\mathbb C)\), and let \(Q\in M_{n,o}(\mathbb C)\). Then
\[
\Theta_{m,o}(PQ)=\Theta_{m,n}(P)\circ\Theta_{n,o}(Q).
\]
The composition applies the map of \(Q\) first and then the map of \(P\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.to_euclidean_lin_one -->
**Theorem 2 (Unitality of the matrix representation).** Let \(n\) be a finite type with decidable equality. Then
\[
\Theta_{n,n}(1_n)=I_{E_n}.
\]

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.to_euclidean_lin_trace -->
**Theorem 3 (Trace preservation by the matrix representation).** Let \(n\) be a finite type with decidable equality, and let \(T\in M_{n,n}(\mathbb C)\). Then
\[
\operatorname{tr}_{E_n}\bigl(\Theta_{n,n}(T)\bigr)=\operatorname{tr}(T).
\]
The standard orthonormal basis of \(E_n\) identifies the matrix of \(\Theta_{n,n}(T)\) with \(T\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.to_euclidean_lin_adjoint_eq -->
**Theorem 4 (Adjoints under the matrix representation).** Let \(m,n\) be finite types with decidable equality, and let \(S\in M_{m,n}(\mathbb C)\). Then
\[
\Theta_{m,n}(S)^*=\Theta_{n,m}(S^{\mathsf H}).
\]

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.hs_norm_sq_to_euclidean_lin -->
**Theorem 5 (Hilbert–Schmidt square as a matrix entry sum).** Let \(m,n\) be finite types with decidable equality, and let \(T\in M_{m,n}(\mathbb C)\). Then
\[
\operatorname{HS}_2\bigl(\Theta_{m,n}(T)\bigr)=\operatorname{hsSq}(T).
\]
By Theorem 4 and Theorem 1, \(\Theta(T)^*\Theta(T)=\Theta(T^{\mathsf H}T)\); Theorem 3 identifies its trace with the matrix trace of \(T^{\mathsf H}T\), whose real part is \(\sum_{i,j}|T_{ij}|^2\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.frame_kernel_to_lin_sub_id -->
**Theorem 6 (Frame kernel of a matrix linear map).** Let \(m,n\) be finite types with decidable equality, let \(c\in\mathbb R\), and let \(U\in M_{m,n}(\mathbb C)\). Then
\[
\mathcal K_c(\Theta_{m,n}(U))-I_{E_n}
=
\Theta_{n,n}\bigl(c\,U^{\mathsf H}U-I_n\bigr).
\]
The proof uses Theorem 4, Theorem 1, and Theorem 2, together with linearity of \(\Theta\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.weighted_gram_eq_smul -->
**Theorem 7 (Weighted diagonal Gram matrix).** Let \(I\) be a type, let \(\alpha\) be a finite type, and for each \(i\in I\) let \(\iota_i\) be a type. Let \(C_i\in M_{\alpha,\iota_i}\), let \(\gamma\colon I\to\mathbb R\), and let \(i\in I\). If \(\gamma_i\ge0\), then
\[
\mathcal K^{\mathrm d}_{C,\gamma}(i)=\gamma_i\,C_i^{\mathsf H}C_i.
\]
Since \(\gamma_i\ge0\), one has \(\sqrt{\gamma_i\gamma_i}=\gamma_i\), so the scalar factor in the definition of \(\mathcal K^{\mathrm d}_{C,\gamma}\) simplifies to \(\gamma_i\) (viewed as a complex scalar).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.hilbert_schmidt_transfer_holds -->
**Theorem 8 (Hilbert–Schmidt transfer).** Let \(I\) be a type, let \(\alpha\) be a finite type, and for each \(i\in I\) let \(\iota_i\) be a finite type with decidable equality. Let \(C_i\in M_{\alpha,\iota_i}\), let \(\gamma\colon I\to\mathbb R\), and let \(i\in I\). If \(\gamma_i\ge0\), then
\[
\operatorname{HS}_2\bigl(\mathcal K_{\gamma_i}(\Theta_{\alpha,\iota_i}(C_i))-I_{E_{\iota_i}}\bigr)
=
\operatorname{hsSq}\bigl(\mathcal K^{\mathrm d}_{C,\gamma}(i)-1_{\iota_i}\bigr).
\]
Theorem 6 rewrites the left side as \(\operatorname{HS}_2(\Theta(\gamma_i\,C_i^{\mathsf H}C_i-I))\); Theorem 5 identifies this with \(\operatorname{hsSq}(\gamma_i\,C_i^{\mathsf H}C_i-I)\); Theorem 7 rewrites \(\gamma_i\,C_i^{\mathsf H}C_i\) as \(\mathcal K^{\mathrm d}_{C,\gamma}(i)\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.weighted_frame_operator_to_lin -->
**Theorem 9 (Weighted frame operator of matrix linear maps).** Let \(I\) be a finite type, let \(\alpha\) be a finite type with decidable equality, and for each \(i\in I\) let \(\iota_i\) be a finite type with decidable equality. Let \(C_i\in M_{\alpha,\iota_i}\) and let \(\gamma\colon I\to\mathbb R\). Then
\[
\mathcal Q_\gamma((\Theta_{\alpha,\iota_i}(C_i))_{i\in I})
=
\Theta_{\alpha,\alpha}\bigl(\mathcal Q^{\mathrm m}_{C,\gamma}\bigr).
\]
Expanding both sides, using additivity of \(\Theta\), and applying Theorem 1 and Theorem 4 to each summand gives the equality.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.quadratic_transfer_holds -->
**Theorem 10 (Quadratic trace transfer).** Let \(I\) be a finite type, let \(\alpha\) be a finite type with decidable equality, and for each \(i\in I\) let \(\iota_i\) be a finite type with decidable equality. Let \(C_i\in M_{\alpha,\iota_i}\) and let \(\gamma\colon I\to\mathbb R\). Then
\[
\operatorname{tr}\bigl(\mathcal Q_\gamma((\Theta(C_i)))\bigr)
=
\operatorname{tr}\bigl(\mathcal Q^{\mathrm m}_{C,\gamma}\bigr),
\]
and
\[
\operatorname{tr}\bigl(\mathcal Q_\gamma((\Theta(C_i)))^2\bigr)
=
\operatorname{tr}\bigl((\mathcal Q^{\mathrm m}_{C,\gamma})^2\bigr).
\]
Theorem 9 rewrites the frame operator as \(\Theta(\mathcal Q^{\mathrm m}_{C,\gamma})\); Theorem 1 gives \(\Theta(\mathcal Q^{\mathrm m}_{C,\gamma})^2=\Theta((\mathcal Q^{\mathrm m}_{C,\gamma})^2)\); Theorem 3 identifies the two traces.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.hs_sq_reindex -->
**Theorem 11 (Invariance of the Hilbert–Schmidt square under reindexing).** Let \(m,n,m',n'\) be finite types, let \(e\colon m\to m'\) and \(f\colon n\to n'\) be bijections, and let \(M\in M_{m,n}(\mathbb C)\). Then
\[
\operatorname{hsSq}(\operatorname{reindex}_{e,f}M)=\operatorname{hsSq}(M).
\]
The proof is a change of summation variables along the bijections \(e\) and \(f\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.matrix_trace_reindex -->
**Theorem 12 (Invariance of trace under reindexing).** Let \(m,m'\) be finite types, let \(e\colon m\to m'\) be a bijection, and let \(M'\in M_{m,m}(\mathbb C)\). Then
\[
\operatorname{tr}\bigl(\operatorname{reindex}_{e,e}M'\bigr)=\operatorname{tr}(M').
\]
This is a change of summation variable along \(e\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.kernel_matrix_reindex -->
**Theorem 13 (Kernel matrices under finite reindexing).** Let \(I\) be a type, let \(\alpha\) be a finite type, and for each \(i\in I\) let \(\iota_i\) be a finite type. Let \(C_i\in M_{\alpha,\iota_i}\), let \(\gamma\colon I\to\mathbb R\), and let \(i,j\in I\). Let \(e_\alpha\colon\alpha\to\mathrm{Fin}(|\alpha|)\), \(e_i\colon\iota_i\to\mathrm{Fin}(|\iota_i|)\), and \(e_j\colon\iota_j\to\mathrm{Fin}(|\iota_j|)\) be the chosen bijections. Then
\[
\mathcal K_p(\operatorname{toFin}C,\gamma;i,j)
=
\operatorname{reindex}_{e_i,e_j}\bigl(\mathcal K^{\mathrm p}_{C,\gamma}(i,j)\bigr).
\]
Expanding both definitions, reindexing commutes with conjugate transpose, matrix multiplication, and scalar multiplication; the \(\alpha\)-reindexing cancels because both factors use the same bijection on \(\alpha\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.weighted_gram_sub_one_reindex -->
**Theorem 14 (Weighted Gram defect under finite reindexing).** Let \(I\) be a type, let \(\alpha\) be a finite type, and for each \(i\in I\) let \(\iota_i\) be a finite type with decidable equality. Let \(C_i\in M_{\alpha,\iota_i}\), let \(\gamma\colon I\to\mathbb R\), let \(i\in I\), and let \(e_i\colon\iota_i\to\mathrm{Fin}(|\iota_i|)\) be the chosen bijection. Then
\[
\mathcal K_d(\operatorname{toFin}C,\gamma;i)-1
=
\operatorname{reindex}_{e_i,e_i}\bigl(\mathcal K^{\mathrm d}_{C,\gamma}(i)-1\bigr).
\]
This follows from Theorem 13 with \(i=j\), together with compatibility of reindexing with subtraction and the identity matrix.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.quadratic_matrix_fin_reindex -->
**Theorem 15 (Quadratic matrix under finite reindexing).** Let \(I\) be a finite type, let \(\alpha\) be a finite type, and for each \(i\in I\) let \(\iota_i\) be a finite type. Let \(C_i\in M_{\alpha,\iota_i}\), let \(\gamma\colon I\to\mathbb R\), and let \(e_\alpha\colon\alpha\to\mathrm{Fin}(|\alpha|)\) be the chosen bijection. Then
\[
\mathcal Q_m(\operatorname{toFin}C,\gamma)
=
\operatorname{reindex}_{e_\alpha,e_\alpha}\bigl(\mathcal Q^{\mathrm m}_{C,\gamma}\bigr).
\]
The proof expands the sum and uses compatibility of reindexing with conjugate transpose, matrix multiplication, and scalar multiplication.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.transfer_fin_index_holds -->
**Theorem 16 (Finite-index transfer).** Let \(I\) be a finite type, let \(\alpha\) be a finite type, and for each \(i\in I\) let \(\iota_i\) be a finite type with decidable equality. Let \(C_i\in M_{\alpha,\iota_i}\), let \(\gamma\colon I\to\mathbb R\), and set \(d_i=|\iota_i|\). Then:
1. For all \(i,j\),
\[
\operatorname{hsSq}\bigl(\mathcal K_p(\operatorname{toFin}C,\gamma;i,j)\bigr)
=
\operatorname{hsSq}\bigl(\mathcal K^{\mathrm p}_{C,\gamma}(i,j)\bigr).
\]
2. For all \(i\),
\[
\operatorname{hsSq}\bigl(\mathcal K_d(\operatorname{toFin}C,\gamma;i)-1\bigr)
=
\operatorname{hsSq}\bigl(\mathcal K^{\mathrm d}_{C,\gamma}(i)-1\bigr).
\]
3. \(\operatorname{tr}\bigl(\mathcal Q_m(\operatorname{toFin}C,\gamma)\bigr)=\operatorname{tr}\bigl(\mathcal Q^{\mathrm m}_{C,\gamma}\bigr)\).
4. \(\operatorname{tr}\bigl(\mathcal Q_m(\operatorname{toFin}C,\gamma)^2\bigr)=\operatorname{tr}\bigl((\mathcal Q^{\mathrm m}_{C,\gamma})^2\bigr)\).
5. \(R(d)=R(\iota)\).

Assertions 1 and 2 follow from Theorems 13, 14, and 11; assertion 3 follows from Theorem 15 and Theorem 12; assertion 4 follows from Theorem 15, compatibility of matrix reindexing with matrix multiplication, and Theorem 12; assertion 5 is the definition \(d_i=|\iota_i|\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.input_size_transfer_holds -->
**Theorem 17 (Input-size transfer).** Let \(I\) be a finite type, let \(\alpha\) be a finite type, and for each \(i\in I\) let \(\iota_i\) be a finite type with decidable equality. Let \(C_i\in M_{\alpha,\iota_i}\), let \(\gamma\colon I\to\mathbb R\), and let \(D_\ast,\eta_0,\eta_1,e_0\in\mathbb R\). Then
\[
\operatorname{InS}_{\mathrm{fin}}(\operatorname{toFin}C,\gamma,D_\ast,\eta_0,\eta_1,e_0)
\iff
\operatorname{InSG}(C,\gamma,D_\ast,\eta_0,\eta_1,e_0).
\]
Theorem 16 identifies the three defining inequalities on the two sides.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.ramification_transfer_holds -->
**Theorem 18 (Ramification transfer).** Let \(I\) be a type, let \(\alpha\) be a finite type, and for each \(i\in I\) let \(\iota^{\mathrm f}_i\) and \(\iota_i\) be finite types, with decidable equality on \(\iota_i\). Let \(C^{\mathrm f}_i\in M_{\alpha,\iota^{\mathrm f}_i}\) and \(U_i\in M_{\iota^{\mathrm f}_i,\iota_i}\). Then
\[
\operatorname{toFin}\bigl((C^{\mathrm f}_iU_i)_{i\in I}\bigr)
=
\operatorname{Bram}\bigl(\operatorname{toFin}C^{\mathrm f},\operatorname{toFinV}U\bigr),
\]
and
\[
\operatorname{Isom}(\operatorname{toFinV}U)
\iff
\forall i,\ U_i^{\mathsf H}U_i=1.
\]
Here \(\operatorname{Bram}(C,U)_i=C_iU_i\), and \(\operatorname{Isom}(U)\) means \(\forall i,\ U_i^{\mathsf H}U_i=1\). The first equality follows because reindexing commutes with matrix multiplication. The second follows because reindexing commutes with conjugate transpose and matrix multiplication (canceling the inner bijection \(e^{\mathrm f}_i\)), and the square reindexing on \(M_{\iota_i,\iota_i}(\mathbb C)\) along \((e_i,e_i)\) is bijective and fixes the identity matrix.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.first_family_transfer_holds -->
**Theorem 19 (First-family transfer).** Let \(I\) be a finite type, let \(\alpha\) be a finite type, and for each \(i\in I\) let \(\iota_i\) be a finite type with decidable equality. Let \(C_i\in M_{\alpha,\iota_i}\), let \(\gamma\colon I\to\mathbb R\), and let \(\eta\in\mathbb R\). Then
\[
\Phi_1(\operatorname{toFin}C,\gamma,\eta)
\iff
\operatorname{FTR}(C,\gamma,\eta).
\]
The proof uses the trace equalities of Theorem 16 and Theorem 10 to identify the two quadratic trace expressions.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.second_family_transfer_holds -->
**Theorem 20 (Second-family transfer).** Let \(I\) be a finite type, let \(\alpha\) be a finite type, and for each \(i\in I\) let \(\iota_i\) be a finite type with decidable equality. Let \(C_i\in M_{\alpha,\iota_i}\), let \(\gamma\colon I\to\mathbb R\), and let \(e\in\mathbb R\). If \(\gamma_i\ge0\) for every \(i\), then
\[
\Phi_2(\operatorname{toFin}C,\gamma,e)
\iff
\operatorname{FD}(C,\gamma,e).
\]
The proof uses the diagonal-defect equality of Theorem 16 and the Hilbert–Schmidt transfer of Theorem 8; the nonnegativity of each \(\gamma_i\) is exactly the hypothesis needed in Theorem 8.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.transfer_conclusion_holds -->
**Theorem 21 (Conclusion transfer).** For all real \(s,\mu,\ell,\delta,u,H,\eta,e\), the inequality
\[
s-\ell-(1-\delta)^{-1}\Bigl(4u\log\bigl(1+H/u\bigr)+(\eta+4\sqrt e)H\Bigr)
\le \mu
\]
is equivalent to
\[
\operatorname{ConclF}(s,\mu,\ell,\delta,u,H,\eta,e).
\]
The proof unfolds \(\operatorname{ErrF}\) and \(\phi\), and associativity of multiplication identifies \(4u\log(1+H/u)\) with \(4\phi(H,u)\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.ramification_linear_case_holds -->
**Theorem 22 (Ramification linear case).** Let \(I\) be a finite type, let \(\alpha\) be a finite type, and for each \(i\in I\) let \(\iota^{\mathrm f}_i,\iota_i\) be finite types with decidable equality. Let \(C^{\mathrm f}_i\in M_{\alpha,\iota^{\mathrm f}_i}\), \(U_i\in M_{\iota^{\mathrm f}_i,\iota_i}\), \(\gamma_i\in\mathbb R\), and let \(D_\ast,s_g,\eta_0,\eta_1,e_0,d_e\in\mathbb R\). Assume:
1. \(U_i^{\mathsf H}U_i=1\) for every \(i\);
2. \(\gamma_i\ge0\) for every \(i\);
3. \(D_\ast>0\);
4. \(s_g>0\);
5. \(s_g\le1/20\);
6. \(D_\ast/s_g\le R(\iota^{\mathrm f})\);
7. \(-1\le\eta_0\);
8. \(\eta_0\le s_g/2\);
9. \(\eta_1\le s_g/2\);
10. \(0\le e_0\);
11. \(\sqrt{e_0}\le s_g/2\);
12. \(0\le d_e\);
13. \(d_e\le1/4\);
14. \(\sum_i(|\iota^{\mathrm f}_i|-|\iota_i|)\le d_e R(\iota^{\mathrm f})\);
15. \(\operatorname{InSG}(C^{\mathrm f},\gamma,D_\ast,\eta_0,\eta_1,e_0)\).

Then
\[
\operatorname{FTR}\bigl((C^{\mathrm f}_iU_i),\gamma,5s_g+3\sqrt{d_e}\bigr),
\]
\[
\operatorname{FD}\bigl((C^{\mathrm f}_iU_i),\gamma,2e_0\bigr),
\]
\[
2e_0\le1/4,
\]
and
\[
0<\sum_i|\iota_i|.
\]
Theorem 17 converts the input-size hypothesis to the \(\mathrm{Fin}\)-indexed form, and Theorem 18 converts the isometry hypothesis to \(\operatorname{Isom}(\operatorname{toFinV}U)\). The imported compression trace-square bound and compression diagonal-defect bound give the two Fin-indexed estimates; Theorem 18 rewrites the Fin-indexed product as \(\operatorname{toFin}(C^{\mathrm f}U)\). Theorems 19 and 20 transfer the estimates back. The inequality \(2e_0\le1/4\) follows from \(0\le e_0\), \(\sqrt{e_0}\le s_g/2\), and \(s_g\le1/20\). The positivity of \(\sum_i|\iota_i|\) follows from the imported compression diagonal-defect lower bound together with \(D_\ast/s_g\le R(\iota^{\mathrm f})\) and \(D_\ast,s_g>0\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.flat_lattice_theorem_holds -->
**Theorem 23 (Flat lattice theorem).** Let \(K\) be a totally complex number field with a star-ring structure, let \(W\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(\kappa,\kappa_1,I\) be finite types with \(I\) nonempty and with decidable equality on \(\kappa\) and \(\kappa_1\), and for each \(i\in I\) let \(V_i\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure and let \(\iota_i\) be a finite type with decidable equality. Let \(b'\) be a \(K\)-basis of \(W\) indexed by \(\kappa\), \(X'\) a family of \(\kappa\times\kappa\) matrices at infinite places, \(cc\le W\) an \(\mathcal O_K\)-submodule, \(b_i\) a \(K\)-basis of \(V_i\) indexed by \(\iota_i\), \(X_i\) a family of \(\iota_i\times\iota_i\) matrices, \(N_i\le V_i\) an \(\mathcal O_K\)-submodule, \(B_i\colon V_i\to W\) a \(K\)-linear map, \(h_i\in\mathbb R\), \(v\) an infinite place, \(Y_i\) and \(Y'\) matrices, \(\mathrm{Ball}_i\) a \((\kappa\oplus\kappa_1)\times\iota_i\) matrix, \(\beta_i>0\) weights, and \(s,u,HH,\varepsilon,\eta,\delta\in\mathbb R\). Assume
\[
\operatorname{LatGeom}(b',X',cc,b,X,N,B,h,v,Y,Y',\mathrm{Ball},\delta),
\]
\[
\operatorname{LatNum}(b',X',cc,b,X,N,h,s,u,HH),
\]
\(\beta_i>0\) for every \(i\), \(\operatorname{FD}(\mathrm{Ball},\beta,\varepsilon)\), \(0\le\varepsilon\le1/4\), \(\operatorname{FTR}(\mathrm{Ball},\beta,\eta)\), and \(0\le\eta\). Then
\[
s-\log|I|
-(1-\delta)^{-1}\Bigl(4u\log\bigl(1+HH/u\bigr)+(\eta+4\sqrt{\varepsilon})HH\Bigr)
\le
\mu_{\mathrm D}(b',X',cc).
\]
The proof unpacks the two lattice hypotheses and applies the imported flat lattice estimate to the stated positivity, deviation, and trace-ratio hypotheses.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.sharp_flat_lattice_theorem_holds -->
**Theorem 24 (Sharp flat lattice theorem).** Under exactly the hypotheses of Theorem 23, with the same data and \(\beta_i>0\), \(0\le\varepsilon\le1/4\), and \(0\le\eta\), one has
\[
s
-(1-\delta)^{-1}\Bigl(4u\log\bigl(1+HH/u\bigr)+(\eta+4\sqrt{\varepsilon})HH\Bigr)
\le
\mu_{\mathrm D}(b',X',cc).
\]
The proof has the same structure as Theorem 23 and invokes the imported sharp flat lattice estimate.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.ramification_condition_holds -->
**Theorem 25 (Ramification condition).** Let \(K\) be a totally complex number field with a star-ring structure, let \(W\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(\kappa,\kappa_1,I\) be finite types with \(I\) nonempty and with decidable equality on \(\kappa\) and \(\kappa_1\), and for each \(i\in I\) let \(V_i\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure and let \(\iota_i,\iota^{\mathrm f}_i\) be finite types with decidable equality. Let \(b'\) be a \(K\)-basis of \(W\) indexed by \(\kappa\), \(X'\) a family of \(\kappa\times\kappa\) matrices at infinite places, \(cc\le W\) an \(\mathcal O_K\)-submodule, \(b_i\) a \(K\)-basis of \(V_i\) indexed by \(\iota_i\), \(X_i\) a family of \(\iota_i\times\iota_i\) matrices, \(N_i\le V_i\) an \(\mathcal O_K\)-submodule, \(B_i\colon V_i\to W\) a \(K\)-linear map, \(h_i\in\mathbb R\), \(v\) an infinite place, \(Y_i\) and \(Y'\) matrices, \(\mathrm{Ball}_i\) a \((\kappa\oplus\kappa_1)\times\iota_i\) matrix, \(\beta_i>0\) weights, \(C^{\mathrm f}_i\in M_{\kappa\oplus\kappa_1,\iota^{\mathrm f}_i}\), \(U_i\in M_{\iota^{\mathrm f}_i,\iota_i}\), and \(s,u,HH,\delta,D_\ast,s_g,\eta_0,\eta_1,e_0,d_e\in\mathbb R\). Assume:
1. \(\operatorname{LatGeom}(b',X',cc,b,X,N,B,h,v,Y,Y',\mathrm{Ball},\delta)\);
2. \(\operatorname{LatNum}(b',X',cc,b,X,N,h,s,u,HH)\);
3. \(\beta_i>0\) for every \(i\);
4. \(\mathrm{Ball}_i=C^{\mathrm f}_iU_i\) for every \(i\);
5. \(U_i^{\mathsf H}U_i=1\) for every \(i\);
6. \(D_\ast>0\);
7. \(s_g>0\);
8. \(s_g\le1/20\);
9. \(D_\ast/s_g\le R(\iota^{\mathrm f})\);
10. \(-1\le\eta_0\);
11. \(\eta_0\le s_g/2\);
12. \(\eta_1\le s_g/2\);
13. \(0\le e_0\);
14. \(\sqrt{e_0}\le s_g/2\);
15. \(0\le d_e\);
16. \(d_e\le1/4\);
17. \(\sum_i(|\iota^{\mathrm f}_i|-|\iota_i|)\le d_e R(\iota^{\mathrm f})\);
18. \(\operatorname{InSG}(C^{\mathrm f},\beta,D_\ast,\eta_0,\eta_1,e_0)\).

Then both inequalities hold:
\[
s-\log|I|
-(1-\delta)^{-1}\Bigl(4u\log\bigl(1+HH/u\bigr)+((5s_g+3\sqrt{d_e})+4\sqrt{2e_0})HH\Bigr)
\le
\mu_{\mathrm D}(b',X',cc),
\]
and
\[
s
-(1-\delta)^{-1}\Bigl(4u\log\bigl(1+HH/u\bigr)+((5s_g+3\sqrt{d_e})+4\sqrt{2e_0})HH\Bigr)
\le
\mu_{\mathrm D}(b',X',cc).
\]
Theorem 22 gives \(\operatorname{FTR}(\mathrm{Ball},\beta,5s_g+3\sqrt{d_e})\) and \(\operatorname{FD}(\mathrm{Ball},\beta,2e_0)\). Theorem 23 with \(\varepsilon=2e_0\) and \(\eta=5s_g+3\sqrt{d_e}\) gives the first inequality, and Theorem 24 gives the second. The hypotheses \(0\le e_0\), \(d_e\le1/4\), and the arithmetic bounds on \(s_g\) give \(0\le2e_0\le1/4\) and \(0\le5s_g+3\sqrt{d_e}\).

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.joint_a_ramified_holds -->
**Theorem 26 (Joint ramified estimate).** Under exactly the hypotheses of Theorem 25, the first inequality of Theorem 25 holds:
\[
s-\log|I|
-(1-\delta)^{-1}\Bigl(4u\log\bigl(1+HH/u\bigr)+((5s_g+3\sqrt{d_e})+4\sqrt{2e_0})HH\Bigr)
\le
\mu_{\mathrm D}(b',X',cc).
\]
This is the first component of the conjunction proved in Theorem 25.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.slope_le_max_slope -->
**Theorem 27 (Slope is at most maximal slope).** Let \(K\) be a number field with a star-ring structure, let \(V\) be a \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure, let \(\iota\) be a finite type with decidable equality, and let \(b\) be a \(K\)-basis of \(V\) indexed by \(\iota\). Let \(X_w\) be matrices indexed by \(\iota\times\iota\) for each infinite place \(w\), and assume \(\det X_w\ne0\) for every \(w\). Let \(N\le V\) be an \(\mathcal O_K\)-submodule such that \(N\) is finitely generated, the \(K\)-span of \(N\) is \(V\), and \(|\iota|>0\). Then
\[
\mu_{\mathrm D}(b,X,N)\le \mu_{\max,\mathrm D}(b,X,N).
\]
If \(N=0\), then its \(K\)-span is \(0\), contradicting the hypothesis that the span is \(V\) and the positive-rank condition \(|\iota|>0\). Hence \(N\ne0\). Setting \(\rho=\operatorname{realize}(b,X)\), \(N\) is a lattice under \(\rho\) and satisfies \(\operatorname{slope}_{\rho}(N)\le \mu_{\max,\rho}(N)\). Adding the same constant \(-\log2+\log|\operatorname{disc}K|/[K:\mathbb Q]\) to both sides and multiplying the slope terms by \(2\) gives the result.

<!-- lean: Formalism.LFunctionChainParameters.MatrixLatticeEstimates.word_count_bound_holds -->
**Theorem 28 (Word-count bound).** Let \(I\) be a finite type, let \(\iota^{\mathrm f}_i\) be finite types, and let \(D_\ast,s_g,C_0,\Gamma\in\mathbb R\). Assume
\[
D_\ast>0,\qquad s_g>0,\qquad C_0>0,\qquad \Gamma>0,
\]
\[
\frac{C_0\Gamma^2}{s_g}\le |I|,
\]
and, for every \(i\in I\),
\[
\frac{D_\ast(\Gamma^2)^{-1}}{C_0}\le |\iota^{\mathrm f}_i|.
\]
Then
\[
\frac{D_\ast}{s_g}\le R(\iota^{\mathrm f})=\sum_i|\iota^{\mathrm f}_i|.
\]
Summing the second family of inequalities over \(I\) gives
\[
|I|\,\frac{D_\ast(\Gamma^2)^{-1}}{C_0}\le R(\iota^{\mathrm f}).
\]
Multiplying the first inequality by the positive number \(D_\ast(\Gamma^2)^{-1}/C_0\) gives
\[
\frac{D_\ast}{s_g}
\le
|I|\,\frac{D_\ast(\Gamma^2)^{-1}}{C_0}.
\]
Combining these two inequalities yields \(D_\ast/s_g\le R(\iota^{\mathrm f})\).
