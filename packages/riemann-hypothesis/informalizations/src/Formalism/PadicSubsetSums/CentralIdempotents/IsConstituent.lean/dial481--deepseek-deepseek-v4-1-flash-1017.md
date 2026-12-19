---
module: "src/Formalism/PadicSubsetSums/CentralIdempotents/IsConstituent.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up matrix and representation-theoretic language for counting and labeling irreducible complex representations of general linear groups over a finite field \(K\). The central constructions are block upper triangular matrices relative to a block map, the associated parabolic subgroup and its unipotent radical, Levi blocks, induced representations from tensor products of Levi-block representations, cuspidal representations, and central idempotents in the complex group algebra. The only proved results are two elementary matrix facts: block upper triangular matrices are closed under multiplication, and the diagonal block of a product is the product of the corresponding diagonal blocks. The remaining items are definitions and named propositions; these propositions encode statements such as cuspidal counting, polynomial labels, Gelfand-Graev multiplicity, Galois and dual equivariance, and central idempotent decompositions, and they are not proved in this module.

Throughout, \(K\) is a finite field. For a finite set \(I\), write \(G_I=\mathrm{GL}_I(K)\) for the group of invertible \(I\times I\) matrices over \(K\), and for \(n\in\mathbb N\) write \(G_n=\mathrm{GL}_n(K)\). For a finite integer \(s\), let \(\mathrm{Fin}_s=\{0,\dots,s-1\}\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.IsBlockUT -->
**Definition 1 (Block upper triangular matrices).** Let \(I\) be a set, \(s\in\mathbb N\), and \(b:I\to\mathrm{Fin}_s\). A matrix \(M=(M_{ij})_{i,j\in I}\) with entries in \(K\) is block upper triangular with respect to \(b\) if
\[
b(j)<b(i)\quad\Longrightarrow\quad M_{ij}=0
\]
for all \(i,j\in I\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.isBlockUT_mul -->
**Theorem 2 (Closure under multiplication).** Let \(I\) be finite, let \(s\in\mathbb N\), and let \(b:I\to\mathrm{Fin}_s\). If \(A\) and \(B\) are block upper triangular with respect to \(b\), then \(AB\) is block upper triangular with respect to \(b\).

Indeed, fix \(i,j\) with \(b(j)<b(i)\). The \((i,j)\)-entry of \(AB\) is \(\sum_{k\in I}A_{ik}B_{kj}\). If \(b(k)<b(i)\), then \(A_{ik}=0\); otherwise \(b(i)\le b(k)\), so \(b(j)<b(i)\le b(k)\), hence \(B_{kj}=0\). Thus every summand vanishes.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.parab -->
**Definition 3 (Parabolic subgroup associated with a block map).** Let \(I\) be finite, \(s\in\mathbb N\), and \(b:I\to\mathrm{Fin}_s\). The parabolic subgroup \(\mathrm{Par}_b\subseteq G_I\) consists of those \(g\in G_I\) such that both \(g\) and \(g^{-1}\) are block upper triangular with respect to \(b\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.unip -->
**Definition 4 (Unipotent radical of a parabolic subgroup).** With the same notation, the unipotent radical \(U_b\subseteq \mathrm{Par}_b\) consists of all \(g\in \mathrm{Par}_b\) such that, whenever \(b(i)=b(j)\), one has
\[
g_{ij}=\begin{cases}1,& i=j,\\ 0,& i\ne j.\end{cases}
\]
Thus \(g\) acts as the identity matrix inside every block of \(b\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.IsCuspidal -->
**Definition 5 (Cuspidal finite-dimensional representation).** Let \(I\) be finite. A finite-dimensional complex representation \(\tau\) of \(G_I\) is cuspidal if, for every \(s\ge 2\) and every surjective block map \(b:I\to\mathrm{Fin}_s\), every vector \(v\) satisfying
\[
\tau(u)v=v\qquad\text{for all }u\in U_b
\]
is zero.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.Nd -->
**Definition 6 (Number of irreducible polynomials of prescribed degree).** For \(d\in\mathbb N\), let \(N_d\) be the number of monic irreducible polynomials \(P\in K[X]\) such that \(P\ne X\) and \(\deg P=d\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.blk -->
**Definition 7 (Diagonal block of a matrix).** Let \(I\) be a set, \(s\in\mathbb N\), \(b:I\to\mathrm{Fin}_s\), and \(c\in\mathrm{Fin}_s\). For a matrix \(M\) indexed by \(I\), its \(c\)-th diagonal block is the submatrix
\[
\mathrm{blk}_c(M)=(M_{ij})_{b(i)=b(j)=c}
\]
indexed by \(I_c=\{i\in I:b(i)=c\}\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.blk_mul -->
**Theorem 8 (Diagonal blocks of products).** Let \(I\) be finite, \(s\in\mathbb N\), \(b:I\to\mathrm{Fin}_s\), and \(c\in\mathrm{Fin}_s\). If \(A\) and \(B\) are block upper triangular with respect to \(b\), then
\[
\mathrm{blk}_c(AB)=\mathrm{blk}_c(A)\,\mathrm{blk}_c(B).
\]
For indices \(i,j\in I_c\), the \((i,j)\)-entry of \(AB\) is \(\sum_{k\in I}A_{ik}B_{kj}\). If \(b(k)\ne c\), then either \(b(k)<c=b(i)\), in which case \(A_{ik}=0\), or \(c=b(j)<b(k)\), in which case \(B_{kj}=0\). Hence only the summands with \(k\in I_c\) survive.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.levi -->
**Definition 9 (Levi block projection).** Let \(I\) be finite, \(s\in\mathbb N\), \(b:I\to\mathrm{Fin}_s\), and \(c\in\mathrm{Fin}_s\). For \(p\in\mathrm{Par}_b\), the \(c\)-th Levi block is
\[
p_c=\mathrm{blk}_c(p)\in G_{I_c}.
\]
Its inverse is \(\mathrm{blk}_c(p^{-1})\), so \(p_c\) is indeed an invertible matrix on the block \(I_c\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.infl -->
**Definition 10 (Inflation map for a tensor product representation).** Let \(I\) be finite, \(s\in\mathbb N\), and \(b:I\to\mathrm{Fin}_s\). For each \(c\in\mathrm{Fin}_s\), let \(\lambda_c\) be a finite-dimensional complex representation of \(G_{I_c}\), with underlying vector space \(V_{\lambda_c}\). For \(p\in\mathrm{Par}_b\), define the inflation map
\[
\mathrm{infl}_p:\bigotimes_{c\in\mathrm{Fin}_s}V_{\lambda_c}\longrightarrow
\bigotimes_{c\in\mathrm{Fin}_s}V_{\lambda_c}
\]
as the tensor product over \(c\) of the linear maps \(\lambda_c(p_c)\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.hcSpace -->
**Definition 11 (Induced representation space).** With \(I,b\) and the representations \(\lambda_c\) as above, let
\[
\mathcal H(b,\lambda)\subseteq
\left\{f:G_I\to\bigotimes_{c\in\mathrm{Fin}_s}V_{\lambda_c}\right\}
\]
be the complex subspace of all functions satisfying
\[
f(px)=\mathrm{infl}_p(f(x))
\]
for every \(p\in\mathrm{Par}_b\) and every \(x\in G_I\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.hcRep -->
**Definition 12 (Right-translation representation on the induced space).** The representation \(R\) of \(G_I\) on \(\mathcal H(b,\lambda)\) is defined by right translation:
\[
(R(g)f)(x)=f(xg)
\]
for \(g,x\in G_I\) and \(f\in\mathcal H(b,\lambda)\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.Intw -->
**Definition 13 (Intertwining maps).** Let \(\Gamma\) be a group, and let \(\rho\) and \(\rho'\) be complex representations of \(\Gamma\) on vector spaces \(V\) and \(V'\). The intertwining space
\[
\operatorname{Hom}_\Gamma(\rho,\rho')
\]
is the complex subspace of linear maps \(\varphi:V\to V'\) satisfying
\[
\varphi\circ\rho(g)=\rho'(g)\circ\varphi
\]
for all \(g\in\Gamma\). Equivalently, applying \(\rho(g)\) first and then \(\varphi\) gives the same map as applying \(\varphi\) first and then \(\rho'(g)\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.IsConstituent -->
**Definition 14 (Constituent representation).** Let \(\tau\) be a finite-dimensional complex representation of a group \(\Gamma\), and let \(\rho\) be a complex representation of \(\Gamma\). Then \(\tau\) is a constituent of \(\rho\) if there exists a nonzero element of \(\operatorname{Hom}_\Gamma(\tau,\rho)\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.IsIrrRep -->
**Definition 15 (Irreducible representation).** A complex representation \(\rho\) of a group \(\Gamma\) on a vector space \(V\) is irreducible if \(V\) is nontrivial and the only complex subspaces \(W\subseteq V\) invariant under all operators \(\rho(g)\), \(g\in\Gamma\), are \(W=0\) and \(W=V\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.zIdem -->
**Definition 16 (Central idempotent associated with a finite-dimensional representation).** Let \(\Gamma\) be a finite group and let \(\tau\) be a finite-dimensional complex representation of \(\Gamma\). Define the element \(z_\tau\) of the complex group algebra \(\mathbb C[\Gamma]\) by
\[
z_\tau=\sum_{\gamma\in\Gamma}\frac{\dim\tau}{|\Gamma|}
\operatorname{tr}\tau(\gamma^{-1})\,[\gamma],
\]
where \([\gamma]\) denotes the basis element of \(\mathbb C[\Gamma]\) corresponding to \(\gamma\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.LabelConv -->
**Definition 17 (Label conventions).** Write \(\overline K\) for an algebraic closure of \(K\). A label convention for \(K\) is data
\[
C=\bigl(\iota_C,(\eta_{C,d})_{d\ge 1}\bigr),
\]
where \(\iota_C:\overline K\to\mathbb C\) is a multiplicative map whose restriction to \(\overline K^\times\) is injective, and where \(\eta_{C,d}\in\overline K\) for each \(d\ge 1\) satisfies:
\[
\operatorname{ord}(\eta_{C,d})=|K|^d-1
\]
for every \(d\ge 1\), and
\[
\eta_{C,de}^{\frac{|K|^{de}-1}{|K|^d-1}}=\eta_{C,d}
\]
for all \(d,e\ge 1\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.rootsBar -->
**Definition 18 (Roots of a polynomial in an algebraic closure).** For \(f\in K[X]\), let \(\mathcal R(f)\) be the multiset of roots of \(f\) in \(\overline K\), counted with multiplicity.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.HasCuspLabel -->
**Definition 19 (Cuspidal label condition).** Let \(C\) be a label convention, let \(I\) be finite with \(n=|I|\), let \(\tau\) be a finite-dimensional complex representation of \(G_I\), and let \(P\in K[X]\). The representation \(\tau\) has cuspidal label \(P\) with respect to \(C\) if:
- \(P\) is monic, irreducible, \(P\ne X\), and \(\deg P=n\);
- for every \(x\in\overline K\) with \(P(x)=0\), for every \(\gamma\in G_I\) whose characteristic polynomial \(\chi_\gamma\) is irreducible over \(K\), for every root \(z\in\overline K\) of \(\chi_\gamma\), and for every \(m\in\mathbb N\) satisfying \(\eta_{C,n}^{\,m}=z\), one has
\[
\operatorname{tr}\tau(\gamma)=(-1)^{n-1}
\sum_{a=0}^{n-1}\iota_C(x)^{m|K|^a}.
\]

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.HasLabel -->
**Definition 20 (Label of a representation).** Let \(C\) be a label convention, let \(I\) be finite, let \(\tau\) be a finite-dimensional complex representation of \(G_I\), and let \(f\in K[X]\). Then \(\tau\) has label \(f\) with respect to \(C\) if there exist:
- \(s\in\mathbb N\) and a surjective block map \(b:I\to\mathrm{Fin}_s\);
- finite-dimensional complex representations \(\lambda_c\) of \(G_{I_c}\) for \(c\in\mathrm{Fin}_s\), where \(I_c=\{i\in I:b(i)=c\}\);
- polynomials \(P_c\in K[X]\) for \(c\in\mathrm{Fin}_s\);

such that each \(\lambda_c\) is simple, cuspidal, and has cuspidal label \(P_c\); the representation \(\tau\) is a constituent of the induced representation \(R\) on \(\mathcal H(b,\lambda)\); and
\[
f=\prod_{c\in\mathrm{Fin}_s}P_c.
\]

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.q -->
**Definition 21 (Cardinality of the field).** Put \(q=|K|\).

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.CuspCountDim -->
**Proposition statement 22 (Cuspidal counting and dimension formula).** The following named proposition asserts that, for every \(d\ge 1\):
- there exists a family \((\tau_i)_{i\in\mathrm{Fin}_{N_d}}\) of simple cuspidal finite-dimensional complex representations of \(G_d\) such that the \(\tau_i\) are pairwise non-isomorphic and every simple cuspidal representation of \(G_d\) is isomorphic to exactly one of them;
- every simple cuspidal representation \(\sigma\) of \(G_d\) satisfies
\[
\dim\sigma=\prod_{a=1}^{d-1}(q^a-1).
\]
This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.RegOrbitCount -->
**Proposition statement 23 (Regular orbit count).** The following named proposition asserts that, for every finite field \(L\) containing \(K\) as a finite extension of degree \(d\ge 1\), the number of multiplicative characters
\[
\theta:L^\times\to\mathbb C^\times
\]
such that \(\theta^{q^a}\ne\theta\) for every integer \(a\) with \(0<a<d\) is equal to \(dN_d\). Here \(\theta^{q^a}\) denotes the character \(x\mapsto\theta(x)^{q^a}\). This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.CuspParam -->
**Proposition statement 24 (Cuspidal parameters).** Fix a label convention \(C\). The following named proposition asserts that, for every \(d\ge 1\):
- for every simple cuspidal representation \(\tau\) of \(G_d\), there exists a unique \(P\in K[X]\) such that \(\tau\) has cuspidal label \(P\) with respect to \(C\), and moreover
\[
\dim\tau=\prod_{a=1}^{d-1}(q^a-1);
\]
- for every monic irreducible \(P\in K[X]\) with \(P\ne X\) and \(\deg P=d\), there exists a simple cuspidal representation \(\tau\) of \(G_d\) having cuspidal label \(P\);
- if two simple cuspidal representations \(\tau,\tau'\) of \(G_d\) share a cuspidal label \(P\), then \(\tau\) and \(\tau'\) are isomorphic.

This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.ConvExists -->
**Proposition statement 25 (Existence of a label convention).** The following named proposition asserts that there exists a label convention \(C\) for \(K\). This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.HCLabel -->
**Proposition statement 26 (Unique labels for simple representations).** Fix a label convention \(C\). The following named proposition asserts that, for every \(n\ge 1\) and every simple finite-dimensional complex representation \(\tau\) of \(G_n\), there exists \(f\in K[X]\) such that \(\tau\) has label \(f\) with respect to \(C\), and any two such labels are equal. This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.LabelSurj -->
**Proposition statement 27 (Surjectivity of labels).** Fix a label convention \(C\). The following named proposition asserts that, for every \(n\ge 1\) and every monic \(f\in K[X]\) with \(\deg f=n\) and nonzero constant coefficient, there exists a simple finite-dimensional complex representation \(\tau\) of \(G_n\) having label \(f\) with respect to \(C\). This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.Sqfree -->
**Proposition statement 28 (Squarefree label condition).** Fix a label convention \(C\). The following named proposition has two parts.

First, for every \(n,s\ge 0\), every surjective \(b:\mathrm{Fin}_n\to\mathrm{Fin}_s\), every family \(\lambda_c\) of finite-dimensional complex representations of \(G_{I_c}\), and every family \(P_c\in K[X]\), if each \(\lambda_c\) is simple, cuspidal, and has cuspidal label \(P_c\), and if the map \(c\mapsto P_c\) is injective, then the induced representation on \(\mathcal H(b,\lambda)\) is irreducible and
\[
\dim\mathcal H(b,\lambda)\prod_{c\in\mathrm{Fin}_s}(q^{|I_c|}-1)
=\prod_{a=1}^{n}(q^a-1).
\]

Second, for every \(n\), every squarefree \(f\in K[X]\), and every pair of simple representations \(\tau,\tau'\) of \(G_n\), if both \(\tau\) and \(\tau'\) have label \(f\) with respect to \(C\), then \(\tau\) and \(\tau'\) are isomorphic.

This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.MackeyPerm -->
**Proposition statement 29 (Mackey permutation dimension).** Fix a label convention \(C\). The following named proposition asserts that, for every \(n,s\ge 0\), every surjective \(b:\mathrm{Fin}_n\to\mathrm{Fin}_s\), every family \(\lambda_c\) of simple cuspidal representations of \(G_{I_c}\), and every family \(P_c\) giving their cuspidal labels, one has
\[
\dim\operatorname{Hom}_{G_n}\!\bigl(R,R\bigr)
=
\#\{\pi\in S_s:\ P_{\pi(c)}=P_c\text{ for all }c\in\mathrm{Fin}_s\},
\]
where \(R\) is the representation on \(\mathcal H(b,\lambda)\). This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.DisjointMult -->
**Proposition statement 30 (Disjoint multiplicity).** Fix a label convention \(C\). The following named proposition asserts that, for every \(n\), every surjective \(b:\mathrm{Fin}_n\to\mathrm{Fin}_2\), every four finite-dimensional complex representations \(\tau_0,\tau_1,\sigma_0,\sigma_1\) of the two block subgroups, and every four polynomials \(f_0,f_1,f'_0,f'_1\in K[X]\), if each \(\tau_c\) and \(\sigma_c\) is simple, \(\tau_c\) has label \(f_c\), and \(\sigma_c\) has label \(f'_c\), and if \(f_0\) is coprime to \(f'_1\) and \(f_1\) is coprime to \(f'_0\), then
\[
\dim\operatorname{Hom}_{G_n}\!\bigl(R_b(\tau),R_b(\sigma)\bigr)
=
\dim\operatorname{Hom}_{G_{I_0}}\!\bigl(\tau_0,\sigma_0\bigr)
\cdot
\dim\operatorname{Hom}_{G_{I_1}}\!\bigl(\tau_1,\sigma_1\bigr),
\]
where \(R_b(\tau)\) and \(R_b(\sigma)\) are the corresponding induced representations. This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.unitri -->
**Definition 31 (Upper unitriangular matrices).** For \(n\in\mathbb N\), let \(U_n\subseteq G_n\) be the set of matrices \(u=(u_{ij})\) such that
\[
u_{ij}=0\quad\text{if }j<i,
\qquad
u_{ii}=1.
\]
Equivalently, \(u_{ij}=1\) when \(i=j\) and \(u_{ij}=0\) when \(j<i\); entries above the diagonal are arbitrary.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.psiU -->
**Definition 32 (Gelfand-Graev character on unitriangular matrices).** Let \(\psi_0:K\to\mathbb C^\times\) be an additive character. For \(n\in\mathbb N\) and \(u\in U_n\), define
\[
\Psi_{\psi_0}(u)=\psi_0\!\left(\sum_{\substack{i\in\mathrm{Fin}_n\\ i+1\in\mathrm{Fin}_n}}u_{i,i+1}\right).
\]
Thus \(\Psi_{\psi_0}(u)\) is the additive character evaluated at the sum of the entries immediately above the diagonal.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.ggSub -->
**Definition 33 (Gelfand-Graev subspace).** Let \(\psi_0:K\to\mathbb C^\times\) be an additive character, and let \(\rho\) be a complex representation of \(G_n\) on a vector space \(V\). Define the Gelfand-Graev subspace \(V^{\psi_0}\subseteq V\) by
\[
V^{\psi_0}=\{v\in V:\ \rho(u)v=\Psi_{\psi_0}(u)v
\text{ for all }u\in U_n\}.
\]

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.GelfandGraev -->
**Proposition statement 34 (Gelfand-Graev multiplicity).** The following named proposition asserts that, for every \(n\) and every nontrivial additive character \(\psi_0:K\to\mathbb C^\times\):
- for every simple finite-dimensional complex representation \(\tau\) of \(G_n\), one has
\[
\dim V_\tau^{\psi_0}\le 1;
\]
- for every surjective \(b:\mathrm{Fin}_n\to\mathrm{Fin}_s\) and every family \(\lambda_c\) of simple cuspidal representations of the block subgroups, the induced representation on \(\mathcal H(b,\lambda)\) satisfies
\[
\dim \mathcal H(b,\lambda)^{\psi_0}=1.
\]
This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.GaloisLabel -->
**Proposition statement 35 (Galois equivariance of labels).** Fix a label convention \(C\). The following named proposition asserts that, for every \(n\), every ring automorphism \(\alpha:\mathbb C\to\mathbb C\), and every \(a\in\mathbb N\), if
\[
\alpha(\zeta)=\zeta^a
\]
for every root of unity \(\zeta\) satisfying
\[
\zeta^{\prod_{d=1}^{n}(q^d-1)}=1,
\]
then for every simple representation \(\tau\) of \(G_n\), every label \(f\) of \(\tau\), and every monic \(f'\in K[X]\) whose multiset of roots is \(\{\xi^a:\xi\in\mathcal R(f)\}\), there exists a simple representation \(\tau'\) of \(G_n\) such that:
- \(\tau'\) has label \(f'\);
- \(\operatorname{tr}\tau'(\gamma)=\alpha(\operatorname{tr}\tau(\gamma))\) for all \(\gamma\in G_n\);
- \(\alpha((z_\tau)_\gamma)=(z_{\tau'})_\gamma\) for all \(\gamma\in G_n\), where \((z_\tau)_\gamma\) denotes the coefficient of \([\gamma]\) in \(z_\tau\).

This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.DualLabel -->
**Proposition statement 36 (Dual labels).** Fix a label convention \(C\). The following named proposition asserts that, for every \(n\), every simple representation \(\tau\) of \(G_n\), every label \(f\) of \(\tau\), and every monic \(f'\in K[X]\) whose multiset of roots is \(\{\xi^{-1}:\xi\in\mathcal R(f)\}\), there exists a simple representation \(\tau'\) of \(G_n\) such that \(\tau'\) has label \(f'\) and
\[
\operatorname{tr}\tau'(\gamma)=\operatorname{tr}\tau(\gamma^{-1})
\]
for all \(\gamma\in G_n\). This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.HowlettLehrer -->
**Proposition statement 37 (Howlett-Lehrer averaging).** Let \(n,s\in\mathbb N\) and \(b:\mathrm{Fin}_n\to\mathrm{Fin}_s\). Let \(U=U_b\) be the unipotent radical of the parabolic subgroup attached to \(b\). Let \(r:\mathrm{Fin}_s\to\mathrm{Fin}_s\) be the reversal permutation \(r(c)=s-1-c\), and let \(U_{\mathrm{rev}}=U_{r\circ b}\). Let \(V\) be a finite-dimensional complex representation of \(G_n\) with action \(\rho\), and define
\[
E_{\rho,b}(v)=\sum_{u\in U}\rho(u)v.
\]
The named proposition asserts that \(E_{\rho,b}\) maps the \(U_{\mathrm{rev}}\)-fixed subspace
\[
\{v\in V:\rho(u)v=v\text{ for all }u\in U_{\mathrm{rev}}\}
\]
bijectively onto the \(U\)-fixed subspace
\[
\{v\in V:\rho(u)v=v\text{ for all }u\in U\}.
\]
This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.GGIdem -->
**Proposition statement 38 (Idempotent from the unitriangular average).** Let \(n\in\mathbb N\) and let \(\psi_0:K\to\mathbb C^\times\) be an additive character. In the complex group algebra \(\mathbb C[G_n]\), define
\[
e_{\psi_0}=\frac{1}{|U_n|}
\sum_{u\in U_n}\Psi_{\psi_0}(u)^{-1}[u],
\]
where \([u]\) is the basis element corresponding to \(u\). The named proposition asserts that
\[
e_{\psi_0}^2=e_{\psi_0}.
\]
This statement is not proved in this module.

<!-- lean: Formalism.IrreducibleCountingLemmas.TYPES.CentralIdem -->
**Proposition statement 39 (Central idempotents).** The following named proposition asserts that, for every \(n\):
- for every simple finite-dimensional complex representation \(\tau\) of \(G_n\), the element \(z_\tau\in\mathbb C[G_n]\) satisfies
\[
z_\tau^2=z_\tau
\]
and \(z_\tau a=az_\tau\) for every \(a\in\mathbb C[G_n]\);
- for any two simple representations \(\tau,\tau'\) of \(G_n\) that are not isomorphic, one has
\[
z_\tau z_{\tau'}=0;
\]
- for every finite family \((\tau_i)_{i\in\mathrm{Fin}_m}\) of pairwise non-isomorphic simple representations of \(G_n\) that exhausts all simple representations of \(G_n\) up to isomorphism, one has
\[
\sum_{i\in\mathrm{Fin}_m}z_{\tau_i}=1
\]
in \(\mathbb C[G_n]\).

This statement is not proved in this module.
