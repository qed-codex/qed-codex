---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockRowAdj.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(I=\{1,\dots,r\}\) and \(J=\{1,\dots,n\}\), and consider the complex polynomial ring
\[
P_{r,n}=\mathbb C[x_{i,a}: i\in I,\ a\in J].
\]
For a complex \(r\times r\) matrix \(g=(g_{ij})\), the row action \(\rho_g\) is the unique \(\mathbb C\)-algebra endomorphism of \(P_{r,n}\) determined on generators by
\[
\rho_g(x_{i,a})=\sum_{j\in I} g_{ij}x_{j,a}.
\]
Thus \(\rho_g\) acts on the row index \(i\) and preserves the column index \(a\). For a finite index set \(S\) and a complex \(S\times S\) matrix \(U=(U_{s,t})\), write \(\sigma_U\) for the substitution endomorphism on the polynomial ring with variables indexed by \(S\), defined by
\[
\sigma_U(y_s)=\sum_{t\in S} U_{s,t}y_t.
\]
The module’s main result is that the row action by \(g\) is adjoint, with respect to the Fock pairing \(\langle F,H\rangle=\sum_{m\in\operatorname{supp}(F)} F_m\,\overline{H_m}\prod_{v\in\operatorname{supp}(m)} m(v)!\) (where \(F_m,H_m\) are the coefficients of the monomial \(x^m\)), to the row action by the conjugate transpose \(g^*\). The central idea is to identify \(\rho_g\) with the substitution action of a block-diagonal matrix \(M_g\) built from \(n\) copies of \(g\), and then to compute the conjugate transpose of that block matrix.

<!-- lean: Formalism.GradedWeylDivisibility.LFocks_rowMat -->
**Definition 1 (Block-diagonal row matrix).** For every complex \(r\times r\) matrix \(g=(g_{ij})\), define the complex \((r n)\times(r n)\) matrix \(M_g\), indexed by \(I\times J\), by
\[
M_g((i,a),(j,b))=
\begin{cases}
g_{ij}, & a=b,\\
0, & a\neq b.
\end{cases}
\]
Equivalently, \(M_g\) is the block-diagonal matrix whose \(n\) diagonal blocks are all equal to \(g\), with blocks indexed by the column label \(a\in J\).

<!-- lean: Formalism.GradedWeylDivisibility.LFocks_rowAct_eq_sub -->
**Lemma 2 (Row action as block substitution).** For every complex \(r\times r\) matrix \(g\), the row action \(\rho_g\) equals the substitution action \(\sigma_{M_g}\) on \(P_{r,n}\).

*Proof.* Both maps are \(\mathbb C\)-algebra endomorphisms, so it suffices to compare them on the generators \(x_{i,a}\). The row action sends \(x_{i,a}\) to
\[
\sum_{j\in I} g_{ij}x_{j,a}.
\]
The substitution action sends \(x_{i,a}\) to
\[
\sum_{(j,b)\in I\times J} M_g((i,a),(j,b))\,x_{j,b}.
\]
By the definition of \(M_g\), the entry \(M_g((i,a),(j,b))\) vanishes unless \(b=a\), so the double sum reduces to
\[
\sum_{j\in I} g_{ij}x_{j,a}.
\]
Thus \(\rho_g\) and \(\sigma_{M_g}\) agree on every generator, hence on all of \(P_{r,n}\). ∎

<!-- lean: Formalism.GradedWeylDivisibility.LFocks_rowMat_conjTranspose -->
**Lemma 3 (Conjugate transpose of the block-diagonal matrix).** For every complex \(r\times r\) matrix \(g\),
\[
(M_g)^*=M_{g^*}.
\]

*Proof.* Compare the entry of both sides at the pair of indices \((i,a)\) and \((j,b)\). If \(a=b\), then
\[
(M_g)^*((i,a),(j,a))
=\overline{M_g((j,a),(i,a))}
=\overline{g_{ji}}
=(g^*)_{ij}
=M_{g^*}((i,a),(j,a)).
\]
If \(a\neq b\), then both sides vanish: the entry of \(M_g\) at \(((j,b),(i,a))\) is zero because \(b\neq a\), and the defining condition for \(M_{g^*}\) also fails. Hence the two matrices are equal. ∎

<!-- lean: Formalism.GradedWeylDivisibility.fischerInnerRowActionAdjoint -->
**Theorem 4 (Fischer adjunction for the row action).** For all nonnegative integers \(r,n\), every complex \(r\times r\) matrix \(g\), and all polynomials \(F,H\in P_{r,n}\),
\[
\langle \rho_g F,H\rangle
=
\langle F,\rho_{g^*}H\rangle,
\]
where \(\langle\cdot,\cdot\rangle\) denotes the Fock pairing on \(P_{r,n}\). Equivalently, the row action by \(g\) is adjoint to the row action by its conjugate transpose \(g^*\).

*Proof.* By Lemma 2, \(\rho_g=\sigma_{M_g}\) and \(\rho_{g^*}=\sigma_{M_{g^*}}\). The standard substitution-adjointness identity for the Fock pairing states that for every finite index set \(S\), every complex \(S\times S\) matrix \(U\), and all polynomials \(X,Y\) in the corresponding polynomial ring,
\[
\langle \sigma_U X,Y\rangle
=
\langle X,\sigma_{U^*}Y\rangle.
\]
Applying this identity with \(U=M_g\) gives
\[
\langle \rho_g F,H\rangle
=
\langle \sigma_{M_g}F,H\rangle
=
\langle F,\sigma_{(M_g)^*}H\rangle.
\]
By Lemma 3, \((M_g)^*=M_{g^*}\), hence
\[
\langle F,\sigma_{(M_g)^*}H\rangle
=
\langle F,\sigma_{M_{g^*}}H\rangle
=
\langle F,\rho_{g^*}H\rangle.
\]
Therefore \(\langle \rho_g F,H\rangle=\langle F,\rho_{g^*}H\rangle\) for all such \(F,H\). ∎
