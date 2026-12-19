---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/AfsplitC.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module constructs a matrix-level splitting at a finite place of a number field and proves that it is multiplicative, compatible with natural projections and with coefficient-algebra endomorphisms, and that it sends a pair of local and global unitary stabilizer subgroups into the corresponding global subgroup. The central object is the map
\[
C_v(M,N)=\iota_v(M)+\delta_v N,
\]
where \(\iota_v\) inserts the \(v\)-component and \(\delta_v=1-\varepsilon_v\) is the complementary idempotent. The main theorem is that the induced unit-level map \(\Phi_v\) carries \(U_{\sigma,J}(F_v)\times U_{\sigma,J}(\mathbb A_F)\) into \(U_{\sigma,J}(\mathbb A_F)\).

Let \(F\) be a number field with ring of integers \(\mathcal O_F\), and let \(v\) be a height-one prime of \(\mathcal O_F\). Write \(F_v\) for the \(v\)-adic completion of \(F\), and \(\mathbb A_F\) for the finite adele ring of \(F\). Let \(E\) be a commutative \(F\)-algebra, and set
\[
R_v=E\otimes_F F_v,\qquad R=E\otimes_F\mathbb A_F.
\]
For a finite index set \(n\), write \(\mathrm M_n(A)\) for the ring of \(n\times n\) matrices over a commutative ring \(A\), and \(\mathrm{GL}_n(A)\) for its group of units.

The insertion map \(\iota_v:R_v\to R\) is the \(E\)-linearization of the map \(F_v\to\mathbb A_F\) that places an element in the \(v\)-component and zero in all other components. It is a nonunital ring homomorphism. Put
\[
\varepsilon_v=\iota_v(1_{R_v})\in R,\qquad \delta_v=1_R-\varepsilon_v.
\]
Let \(\pi_v:R\to R_v\) be the ring homomorphism induced by evaluation of a finite adele at \(v\). The componentwise definitions give
\[
\varepsilon_v^2=\varepsilon_v,\qquad
\varepsilon_v\iota_v(x)=\iota_v(x),\qquad
\pi_v\iota_v(x)=x,\qquad
\pi_v(\varepsilon_v)=1_{R_v},
\]
and, for every \(y\in R\),
\[
\iota_v(\pi_v(y))+\delta_v y=y.
\]
If \(w\neq v\) is another height-one prime, then \(\pi_w\iota_v(x)=0\) and \(\pi_w(\varepsilon_v)=0\).

For a commutative \(F\)-algebra \(A\), let
\[
\jmath_A:E\to E\otimes_F A,\qquad \jmath_A(e)=e\otimes 1_A,
\]
and apply \(\jmath_A\) entrywise to matrices over \(E\). For an \(F\)-algebra endomorphism \(\sigma:E\to E\), let
\[
\Sigma_{\sigma,A}:E\otimes_F A\to E\otimes_F A
\]
be \(\sigma\otimes\mathrm{id}_A\). For a commutative ring \(A\) and a ring endomorphism \(\tau:A\to A\), define
\[
T_\tau(X)=\bigl(\tau(X_{ij})\bigr)^{\mathsf T}
\]
for \(X\in\mathrm M_n(A)\), where the superscript denotes transpose.

<!-- lean: Formalism.UG.P.afsplitC -->
**Definition 1 (Matrix splitting at a finite place).** For \(M\in\mathrm M_n(R_v)\) and \(N\in\mathrm M_n(R)\), define
\[
C_v(M,N)=\iota_v(M)+\delta_v N,
\]
where \(\iota_v(M)\) is applied entrywise and \(\delta_v N\) denotes scalar multiplication of the matrix \(N\) by \(\delta_v\).

<!-- lean: Formalism.UG.P.afsplitC_apply -->
**Lemma 2 (Entry formula).** For all \(M\in\mathrm M_n(R_v)\), \(N\in\mathrm M_n(R)\), and \(i,j\in n\),
\[
C_v(M,N)_{ij}=\iota_v(M_{ij})+\delta_v N_{ij}.
\]

This is immediate from Definition 1.

<!-- lean: Formalism.UG.P.afsplit_om_eps_IE -->
**Lemma 3 (Complement kills the inserted local part).** For every \(x\in R_v\),
\[
\delta_v\iota_v(x)=0.
\]

Indeed, since \(\iota_v\) is a nonunital ring homomorphism and \(\varepsilon_v=\iota_v(1_{R_v})\),
\[
\delta_v\iota_v(x)=\iota_v(x)-\varepsilon_v\iota_v(x)
=\iota_v(x)-\iota_v(1_{R_v})\iota_v(x)
=\iota_v(x)-\iota_v(x)=0.
\]

<!-- lean: Formalism.UG.P.afsplit_om_idem -->
**Lemma 4 (Complement is idempotent).** One has
\[
\delta_v^2=\delta_v.
\]

Using \(\varepsilon_v^2=\varepsilon_v\),
\[
(1_R-\varepsilon_v)^2=1_R-2\varepsilon_v+\varepsilon_v^2
=1_R-\varepsilon_v.
\]

<!-- lean: Formalism.UG.P.afsplit_smul_map -->
**Lemma 5 (Complement kills the inserted local matrix).** For every \(M\in\mathrm M_n(R_v)\),
\[
\delta_v\,\iota_v(M)=0
\]
entrywise.

For each entry, this is Lemma 3 applied to \(M_{ij}\).

<!-- lean: Formalism.UG.P.afsplitC_mul -->
**Lemma 6 (Multiplicativity of the splitting map).** For \(M,M'\in\mathrm M_n(R_v)\) and \(N,N'\in\mathrm M_n(R)\),
\[
C_v(M,N)\,C_v(M',N')=C_v(MM',NN').
\]

Write \(\Delta(N)=\delta_v N\). The product expands as
\[
(\iota_v(M)+\Delta(N))(\iota_v(M')+\Delta(N')).
\]
The local-local term is \(\iota_v(MM')\), because \(\iota_v\) is multiplicative and \(n\) is finite so matrix products are finite sums. The mixed terms vanish by Lemma 3 and commutativity of \(R\). The complementary term is
\[
\Delta(N)\Delta(N')=\delta_v^2 NN'=\delta_v NN'=\Delta(NN')
\]
by Lemma 4. Hence the product is \(\iota_v(MM')+\delta_v NN'=C_v(MM',NN')\).

<!-- lean: Formalism.UG.P.afsplit_one_map -->
**Lemma 7 (Insertion of the identity matrix).** For the identity matrices \(I_n^{R_v}\) and \(I_n^R\),
\[
\iota_v(I_n^{R_v})=\varepsilon_v I_n^R.
\]

On the diagonal this is \(\iota_v(1_{R_v})=\varepsilon_v\); off the diagonal both sides are zero.

<!-- lean: Formalism.UG.P.afsplitC_one -->
**Lemma 8 (Splitting preserves the identity).** One has
\[
C_v(I_n^{R_v},I_n^R)=I_n^R.
\]

By Lemma 7,
\[
C_v(I_n^{R_v},I_n^R)
=\varepsilon_v I_n^R+(1_R-\varepsilon_v)I_n^R
=I_n^R.
\]

<!-- lean: Formalism.UG.P.afsplitC_decomp -->
**Lemma 9 (Reconstruction from the \(v\)-component).** For every \(N\in\mathrm M_n(R)\),
\[
C_v(N\mathbin{\cdot}\pi_v,N)=N,
\]
where \(\pi_v\) is applied entrywise.

For each entry \(y=N_{ij}\), the component decomposition gives
\[
\iota_v(\pi_v(y))+\delta_v y=y.
\]
Applying this entrywise proves the claim.

<!-- lean: Formalism.UG.P.afsplitC_prV -->
**Lemma 10 (Projection recovers the local factor).** For \(M\in\mathrm M_n(R_v)\) and \(N\in\mathrm M_n(R)\),
\[
\pi_v(C_v(M,N))=M,
\]
where \(\pi_v\) is applied entrywise.

Using the entry formula,
\[
\pi_v(\iota_v(M_{ij})+\delta_v N_{ij})
=M_{ij}+\pi_v(\delta_v)\pi_v(N_{ij}).
\]
Since \(\pi_v(\varepsilon_v)=1_{R_v}\), we have \(\pi_v(\delta_v)=0\), so the result is \(M_{ij}\).

<!-- lean: Formalism.UG.P.afsplitC_prV_ne -->
**Lemma 11 (Projection at another place ignores the local factor).** Let \(w\neq v\). For \(M\in\mathrm M_n(R_v)\) and \(N\in\mathrm M_n(R)\),
\[
\pi_w(C_v(M,N))=\pi_w(N),
\]
where both projections are applied entrywise.

Since \(w\neq v\), we have \(\pi_w(\iota_v(M_{ij}))=0\) and \(\pi_w(\varepsilon_v)=0\). Hence \(\pi_w(\delta_v)=1_{R_w}\), and
\[
\pi_w\bigl(\iota_v(M_{ij})+\delta_v N_{ij}\bigr)
=0+\pi_w(N_{ij})=\pi_w(N_{ij}).
\]

<!-- lean: Formalism.UG.P.afsplitC_C -->
**Lemma 12 (Overwriting the local factor).** For \(M,M'\in\mathrm M_n(R_v)\) and \(N\in\mathrm M_n(R)\),
\[
C_v(M,C_v(M',N))=C_v(M,N).
\]

Expanding,
\[
C_v(M,C_v(M',N))
=\iota_v(M)+\delta_v\iota_v(M')+\delta_v^2N.
\]
The middle term vanishes by Lemma 3, and \(\delta_v^2=\delta_v\) by Lemma 4. Thus the expression equals \(\iota_v(M)+\delta_vN=C_v(M,N)\).

<!-- lean: Formalism.UG.P.afsplitC_cT -->
**Lemma 13 (Equivariance under an algebra endomorphism).** Let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism, \(M\in\mathrm M_n(R_v)\), and \(N\in\mathrm M_n(R)\). Then
\[
T_{\Sigma_{\sigma,\mathbb A_F}}\bigl(C_v(M,N)\bigr)
=
C_v\bigl(T_{\Sigma_{\sigma,F_v}}(M),\,T_{\Sigma_{\sigma,\mathbb A_F}}(N)\bigr).
\]

The insertion and the idempotent \(\varepsilon_v\) are natural under \(\sigma\otimes\mathrm{id}\): for \(x\in R_v\),
\[
\Sigma_{\sigma,\mathbb A_F}(\iota_v(x))=\iota_v(\Sigma_{\sigma,F_v}(x)),
\qquad
\Sigma_{\sigma,\mathbb A_F}(\varepsilon_v)=\varepsilon_v,
\]
hence \(\Sigma_{\sigma,\mathbb A_F}(\delta_v)=\delta_v\). Applying these identities entrywise and then transposing gives the stated formula.

<!-- lean: Formalism.UG.P.afsplitC_J -->
**Lemma 14 (Matrices over the coefficient algebra split trivially).** For every \(J\in\mathrm M_n(E)\),
\[
\jmath_{\mathbb A_F}(J)
=
C_v\bigl(\jmath_{F_v}(J),\,\jmath_{\mathbb A_F}(J)\bigr).
\]

For each entry \(a=J_{ij}\), we have \(\pi_v(\jmath_{\mathbb A_F}(a))=\jmath_{F_v}(a)\). The component decomposition gives
\[
\jmath_{\mathbb A_F}(a)
=\iota_v(\jmath_{F_v}(a))+\delta_v\jmath_{\mathbb A_F}(a).
\]
Applying this entrywise yields the matrix identity.

<!-- lean: Formalism.UG.P.afsplitU -->
**Definition 15 (The unit-level splitting map).** Define
\[
\Phi_v:\mathrm{GL}_n(R_v)\times\mathrm{GL}_n(R)\to\mathrm{GL}_n(R)
\]
by taking \(\Phi_v(h,k)\) to be the unit whose underlying matrix is \(C_v(h,k)\). Its inverse is the unit with underlying matrix \(C_v(h^{-1},k^{-1})\); this follows from Lemma 6 and Lemma 8.

<!-- lean: Formalism.UG.P.afsplitU_coe -->
**Lemma 16 (Underlying matrix of the unit-level splitting).** For \(h\in\mathrm{GL}_n(R_v)\) and \(k\in\mathrm{GL}_n(R)\),
\[
\Phi_v(h,k)=C_v(h,k)
\]
as matrices.

This is the definition of \(\Phi_v\).

<!-- lean: Formalism.UG.P.afsplitU_inv_coe -->
**Lemma 17 (Underlying matrix of the inverse).** For \(h\in\mathrm{GL}_n(R_v)\) and \(k\in\mathrm{GL}_n(R)\),
\[
\Phi_v(h,k)^{-1}=C_v(h^{-1},k^{-1})
\]
as matrices.

This is the inverse formula built into Definition 15.

<!-- lean: Formalism.UG.P.afsplitU_mul -->
**Lemma 18 (Multiplicativity of the unit-level splitting).** For \(h,h'\in\mathrm{GL}_n(R_v)\) and \(k,k'\in\mathrm{GL}_n(R)\),
\[
\Phi_v(hh',kk')=\Phi_v(h,k)\Phi_v(h',k').
\]

On underlying matrices, Lemma 6 gives
\[
C_v(hh',kk')=C_v(h,k)C_v(h',k').
\]
Since equality of units is equality of underlying matrices, the claim follows.

For an \(F\)-algebra endomorphism \(\sigma:E\to E\) and \(J\in\mathrm M_n(E)\), define, for each commutative \(F\)-algebra \(A\),
\[
U_{\sigma,J}(A)=\{g\in\mathrm{GL}_n(E\otimes_F A):
T_{\Sigma_{\sigma,A}}(g)\,\jmath_A(J)\,g=\jmath_A(J)\},
\]
with \(\jmath_A(J)\) applied entrywise. This is the unitary stabilizer subgroup determined by \(\sigma\) and \(J\).

<!-- lean: Formalism.UG.P.afsplitU_mem -->
**Theorem 19 (Membership in the global unitary stabilizer).** Let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism and \(J\in\mathrm M_n(E)\). If
\[
h\in U_{\sigma,J}(F_v),\qquad k\in U_{\sigma,J}(\mathbb A_F),
\]
then
\[
\Phi_v(h,k)\in U_{\sigma,J}(\mathbb A_F).
\]

Write \(J_v=\jmath_{F_v}(J)\) and \(J_{\mathbb A}=\jmath_{\mathbb A_F}(J)\). By Lemma 14,
\[
J_{\mathbb A}=C_v(J_v,J_{\mathbb A}).
\]
The membership hypotheses say
\[
T_{\Sigma_{\sigma,F_v}}(h)J_vh=J_v,
\qquad
T_{\Sigma_{\sigma,\mathbb A_F}}(k)J_{\mathbb A}k=J_{\mathbb A}.
\]
Using Lemma 16, Lemma 13, and Lemma 6, we compute:
\[
\begin{aligned}
T_{\Sigma_{\sigma,\mathbb A_F}}(\Phi_v(h,k))\,J_{\mathbb A}\,\Phi_v(h,k)
&=T_{\Sigma_{\sigma,\mathbb A_F}}(C_v(h,k))\,C_v(J_v,J_{\mathbb A})\,C_v(h,k)\\
&=C_v\bigl(T_{\Sigma_{\sigma,F_v}}(h),T_{\Sigma_{\sigma,\mathbb A_F}}(k)\bigr)
  C_v(J_v,J_{\mathbb A})\,C_v(h,k)\\
&=C_v\bigl(T_{\Sigma_{\sigma,F_v}}(h)J_vh,\,
          T_{\Sigma_{\sigma,\mathbb A_F}}(k)J_{\mathbb A}k\bigr)\\
&=C_v(J_v,J_{\mathbb A})\\
&=J_{\mathbb A}.
\end{aligned}
\]
Thus \(\Phi_v(h,k)\) satisfies the defining relation of \(U_{\sigma,J}(\mathbb A_F)\).
