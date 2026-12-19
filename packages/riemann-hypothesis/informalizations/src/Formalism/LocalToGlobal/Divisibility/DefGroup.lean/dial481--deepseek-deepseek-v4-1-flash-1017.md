---
module: "src/Formalism/LocalToGlobal/Divisibility/DefGroup.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops matrix and adelic infrastructure for level structures on reductive groups over a quadratic CM extension \(E/F\) of number fields. Its main constructions are: block-triangular subgroups of general linear groups and their determinant characters; upper unitriangular groups with additive characters obtained by summing selected matrix entries; residue maps from an integral adelic subring to residue fields at height-one primes; reduction of adelic matrices at those primes; and the level subgroup and level character used to form a double-coset class set. The main structural results are that the comparison map at a nonzero ideal is bijective, that the level character is a well-defined multiplicative character on the level subgroup, and that the principal congruence subgroup at a finite set of primes is contained in the corresponding level subgroup.

## Block-triangular matrix groups

<!-- lean: Formalism.L2.DIV.blk2 -->
<!-- lean: Formalism.L2.DIV.blkOf -->
**Definition (Two-step and refined block index functions).** Let \(N_{\mathrm{mat}}\) be a natural number and let \(r_{\mathrm{blk}},t_{\mathrm{blk}}\) be natural numbers. The two-step index function \(B^{(2)}_{r_{\mathrm{blk}}}\) on \(\mathrm{Fin}(N_{\mathrm{mat}})\) is defined by
\[
B^{(2)}_{r_{\mathrm{blk}}}(i)=
\begin{cases}
0,& \mathrm{val}(i)<r_{\mathrm{blk}},\\
1,& \mathrm{val}(i)\ge r_{\mathrm{blk}}.
\end{cases}
\]
The refined index function \(B^{(\mathrm{ref})}_{r_{\mathrm{blk}},t_{\mathrm{blk}}}\) is defined by
\[
B^{(\mathrm{ref})}_{r_{\mathrm{blk}},t_{\mathrm{blk}}}(i)=
\begin{cases}
0,& \mathrm{val}(i)<r_{\mathrm{blk}},\\
\left\lfloor (\mathrm{val}(i)-r_{\mathrm{blk}})/t_{\mathrm{blk}}\right\rfloor+1,& \mathrm{val}(i)\ge r_{\mathrm{blk}},
\end{cases}
\]
where division is natural-number division (with the convention \(q/0=0\)). When \(t_{\mathrm{blk}}>0\), the first \(r_{\mathrm{blk}}\) indices (if any) form block \(0\) and the remaining indices are divided into consecutive blocks of size \(t_{\mathrm{blk}}\) (with the last block possibly smaller); when \(t_{\mathrm{blk}}=0\), this agrees with \(B^{(2)}_{r_{\mathrm{blk}}}\).

<!-- lean: Formalism.L2.DIV.blockTri -->
**Definition (Block-triangular subgroup).** Let \(\mathcal{R}_{\mathrm{mat}}\) be a commutative ring, let \(N_{\mathrm{mat}}\) be a natural number, and let \(B_{\mathrm{blk}}:\mathrm{Fin}(N_{\mathrm{mat}})\to\mathbb{N}\) be a block index. The block-triangular subgroup \(G_{\mathrm{tri}}(B_{\mathrm{blk}})\) is the subgroup of \(\mathrm{GL}_{N_{\mathrm{mat}}}(\mathcal{R}_{\mathrm{mat}})\) consisting of matrices \(g\) such that
\[
B_{\mathrm{blk}}(j)<B_{\mathrm{blk}}(i)\quad\Longrightarrow\quad g_{ij}=0.
\]
Equivalently, entries are allowed only on or above the block diagonal determined by \(B_{\mathrm{blk}}\).

<!-- lean: Formalism.L2.DIV.mem_blockTri -->
**Lemma (Membership in the block-triangular subgroup).** For a matrix \(g\in\mathrm{GL}_{N_{\mathrm{mat}}}(\mathcal{R}_{\mathrm{mat}})\), one has \(g\in G_{\mathrm{tri}}(B_{\mathrm{blk}})\) if and only if \(g_{ij}=0\) for every pair of indices with \(B_{\mathrm{blk}}(j)<B_{\mathrm{blk}}(i)\).

<!-- lean: Formalism.L2.DIV.blockTri_blkOf_le -->
**Lemma (Refined block-triangularity implies two-step block-triangularity).** For all natural numbers \(r_{\mathrm{blk}},t_{\mathrm{blk}}\),
\[
G_{\mathrm{tri}}\big(B^{(\mathrm{ref})}_{r_{\mathrm{blk}},t_{\mathrm{blk}}}\big)
\le
G_{\mathrm{tri}}\big(B^{(2)}_{r_{\mathrm{blk}}}\big).
\]
Indeed, if \(B^{(2)}_{r_{\mathrm{blk}}}(j)<B^{(2)}_{r_{\mathrm{blk}}}(i)\), then \(B^{(\mathrm{ref})}_{r_{\mathrm{blk}},t_{\mathrm{blk}}}(j)<B^{(\mathrm{ref})}_{r_{\mathrm{blk}},t_{\mathrm{blk}}}(i)\), so the refined zero condition gives the required two-step zero condition.

<!-- lean: Formalism.L2.DIV.submatrix_mul_of_zero -->
**Lemma (Submatrix of a product when mixed products vanish).** Let \(e:\iota\to\mathrm{Fin}(N_{\mathrm{mat}})\) be an injective map, and let \(M,N\) be \(N_{\mathrm{mat}}\times N_{\mathrm{mat}}\) matrices over \(\mathcal{R}_{\mathrm{mat}}\). Suppose that for all \(i,j\in\iota\) and all \(l\notin e(\iota)\),
\[
M_{e(i),l}\,N_{l,e(j)}=0.
\]
Then
\[
(MN)_{e(i),e(j)}=(M_eN_e)_{ij},
\]
where \(M_e\) and \(N_e\) are the submatrices obtained by restricting rows and columns along \(e\). In other words, the submatrix of the product equals the product of the submatrices.

<!-- lean: Formalism.L2.DIV.blkMat -->
**Definition (Diagonal block map).** For a block index \(B_{\mathrm{blk}}\) and a natural number \(c_{\mathrm{blk}}\), there is a monoid homomorphism
\[
G_{\mathrm{tri}}(B_{\mathrm{blk}})\longrightarrow
\mathrm{Mat}_{\{a:B_{\mathrm{blk}}(a)=c_{\mathrm{blk}}\}}(\mathcal{R}_{\mathrm{mat}})
\]
sending \(g\) to the submatrix \((g_{ij})\) with \(i,j\) ranging over the block \(B_{\mathrm{blk}}=c_{\mathrm{blk}}\). The block-triangular hypothesis guarantees that this submatrix is multiplicative.

<!-- lean: Formalism.L2.DIV.blkDet -->
**Definition (Determinant of a diagonal block).** For a block index \(B_{\mathrm{blk}}\) and a natural number \(c_{\mathrm{blk}}\), the determinant of the block \(B_{\mathrm{blk}}=c_{\mathrm{blk}}\) defines a monoid homomorphism
\[
G_{\mathrm{tri}}(B_{\mathrm{blk}})\longrightarrow \mathcal{R}_{\mathrm{mat}}^\times.
\]

<!-- lean: Formalism.L2.DIV.blkR -->
**Definition (Upper-left block homomorphism).** Let \(r_{\mathrm{blk}}\le N_{\mathrm{mat}}\). The map
\[
G_{\mathrm{tri}}\big(B^{(2)}_{r_{\mathrm{blk}}}\big)\longrightarrow
\mathrm{GL}_{r_{\mathrm{blk}}}(\mathcal{R}_{\mathrm{mat}})
\]
sends a block-triangular matrix to its upper-left \(r_{\mathrm{blk}}\times r_{\mathrm{blk}}\) submatrix. It is a monoid homomorphism.

<!-- lean: Formalism.L2.DIV.ext1 -->
**Definition (Extension by the identity outside a subgroup).** Let \(G\) be a group, let \(N\) be a type with an identity \(1\) and a multiplication, let \(P\le G\) be a subgroup, and let \(f:P\to N\) be a function. Define \(\widetilde f:G\to N\) by
\[
\widetilde f(x)=
\begin{cases}
f(x),& x\in P,\\
1,& x\notin P.
\end{cases}
\]

<!-- lean: Formalism.L2.DIV.extendOne_of_mem -->
**Lemma (Extension agrees on the subgroup).** If \(x\in P\), then
\[
\widetilde f(x)=f(x).
\]

<!-- lean: Formalism.L2.DIV.blockDiagonalExtendByOnePrimeField_one -->
**Lemma (Extension by the identity sends the identity to the identity).** Let \(N\) be a type with a multiplication and an identity, let \(P\le G\) be a subgroup, and let \(f:P\to N\) be a monoid homomorphism. Then
\[
\widetilde f(1)=1.
\]

<!-- lean: Formalism.L2.DIV.extendMatrixByIdentityAlongIndices_mul -->
**Lemma (Extension by the identity is multiplicative on the subgroup).** Let \(N\) be a type with a multiplication and an identity, let \(P\le G\) be a subgroup, and let \(f:P\to N\) be a monoid homomorphism. If \(x,y\in P\), then
\[
\widetilde f(xy)=\widetilde f(x)\widetilde f(y).
\]

<!-- lean: Formalism.L2.DIV.extendOne_inv -->
**Lemma (Extension by the identity commutes with inverses).** Let \(N\) be a group, let \(P\le G\) be a subgroup, and let \(f:P\to N\) be a group homomorphism. If \(x\in P\), then
\[
\widetilde f(x^{-1})=\widetilde f(x)^{-1}.
\]

<!-- lean: Formalism.L2.DIV.upperLeftBlock -->
**Definition (Upper-left block on all matrices).** Let \(r_{\mathrm{blk}}\le N_{\mathrm{mat}}\). The upper-left block map is the extension by the identity outside \(G_{\mathrm{tri}}(B^{(2)}_{r_{\mathrm{blk}}})\) of the upper-left block homomorphism:
\[
\mathrm{GL}_{N_{\mathrm{mat}}}(\mathcal{R}_{\mathrm{mat}})
\longrightarrow
\mathrm{GL}_{r_{\mathrm{blk}}}(\mathcal{R}_{\mathrm{mat}}).
\]

<!-- lean: Formalism.L2.DIV.dBlk -->
**Definition (Diagonal block determinant on all matrices).** For a block index \(B_{\mathrm{blk}}\) and a natural number \(c_{\mathrm{blk}}\), the diagonal block determinant map is the extension by the identity outside \(G_{\mathrm{tri}}(B_{\mathrm{blk}})\) of the block determinant homomorphism:
\[
\mathrm{GL}_{N_{\mathrm{mat}}}(\mathcal{R}_{\mathrm{mat}})
\longrightarrow
\mathcal{R}_{\mathrm{mat}}^\times.
\]

<!-- lean: Formalism.L2.DIV.upper_block_val_submatrix -->
**Lemma (Upper-left block agrees with the submatrix on block-triangular matrices).** If \(g\in G_{\mathrm{tri}}(B^{(2)}_{r_{\mathrm{blk}}})\), then the upper-left block of \(g\) equals the submatrix obtained by restricting to the first \(r_{\mathrm{blk}}\) rows and columns.

<!-- lean: Formalism.L2.DIV.diag_block_det_val -->
**Lemma (Diagonal block determinant agrees with the block determinant).** If \(g\in G_{\mathrm{tri}}(B_{\mathrm{blk}})\), then the value of the diagonal block determinant at \(c_{\mathrm{blk}}\) equals the determinant of the submatrix on the block \(B_{\mathrm{blk}}=c_{\mathrm{blk}}\).

<!-- lean: Formalism.L2.DIV.diag_block_det_mul -->
**Lemma (Multiplicativity of diagonal block determinants).** If \(x,y\in G_{\mathrm{tri}}(B_{\mathrm{blk}})\), then
\[
\mathrm{dBlk}_{B_{\mathrm{blk}},c_{\mathrm{blk}}}(xy)
=
\mathrm{dBlk}_{B_{\mathrm{blk}},c_{\mathrm{blk}}}(x)\,
\mathrm{dBlk}_{B_{\mathrm{blk}},c_{\mathrm{blk}}}(y).
\]

## Upper unitriangular groups and additive characters

<!-- lean: Formalism.L2.DIV.unip -->
**Definition (Upper unitriangular subgroup).** Let \(\mathcal{R}_{\mathrm{uni}}\) be a commutative ring and let \(r_{\mathrm{uni}}\) be a natural number. The subgroup \(U_{r_{\mathrm{uni}}}(\mathcal{R}_{\mathrm{uni}})\le \mathrm{GL}_{r_{\mathrm{uni}}}(\mathcal{R}_{\mathrm{uni}})\) consists of upper-triangular matrices with all diagonal entries equal to \(1\).

<!-- lean: Formalism.L2.DIV.unip_lower -->
**Lemma (Entries below the diagonal vanish).** If \(g\in U_{r_{\mathrm{uni}}}(\mathcal{R}_{\mathrm{uni}})\) and \(j<i\), then \(g_{ij}=0\).

<!-- lean: Formalism.L2.DIV.unip_diag -->
**Lemma (Diagonal entries are one).** If \(g\in U_{r_{\mathrm{uni}}}(\mathcal{R}_{\mathrm{uni}})\), then \(g_{ii}=1\) for every \(i\).

<!-- lean: Formalism.L2.DIV.unip_mul_entry -->
**Lemma (Addition formula for entries above the diagonal).** Let \(x,y\in U_{r_{\mathrm{uni}}}(\mathcal{R}_{\mathrm{uni}})\) and suppose \(i<j\). If
\[
x_{i\ell}y_{\ell j}=0
\]
for every \(\ell\) with \(i<\ell<j\), then
\[
(xy)_{ij}=x_{ij}+y_{ij}.
\]
The proof uses the vanishing of entries below the diagonal and the unit diagonal entries.

<!-- lean: Formalism.L2.DIV.unipCol -->
**Definition (Unitriangular subgroup with a zero column segment).** For natural numbers \(a_{\mathrm{col}},c_{\mathrm{col}}\), the subgroup
\[
U_{r_{\mathrm{uni}}}(a_{\mathrm{col}},c_{\mathrm{col}})
\le
U_{r_{\mathrm{uni}}}(\mathcal{R}_{\mathrm{uni}})
\]
consists of upper unitriangular matrices whose entry in column \(c_{\mathrm{col}}\) vanishes in every row \(i\) with \(a_{\mathrm{col}}\le i<c_{\mathrm{col}}\).

<!-- lean: Formalism.L2.DIV.unipCol_le -->
**Lemma (The zero-column subgroup is unitriangular).** For all \(r_{\mathrm{uni}},a_{\mathrm{col}},c_{\mathrm{col}}\),
\[
U_{r_{\mathrm{uni}}}(a_{\mathrm{col}},c_{\mathrm{col}})
\le
U_{r_{\mathrm{uni}}}(\mathcal{R}_{\mathrm{uni}}).
\]

<!-- lean: Formalism.L2.DIV.edgeSum -->
**Definition (Edge sum).** Let \(E_{\mathrm{edge}}\) be a decidable relation on the index set \(\mathrm{Fin}(r_{\mathrm{uni}})\). For \(g\in\mathrm{GL}_{r_{\mathrm{uni}}}(\mathcal{R}_{\mathrm{uni}})\), define
\[
S_{E_{\mathrm{edge}}}(g)=\sum_{i}\sum_{j}
\begin{cases}
g_{ij},& E_{\mathrm{edge}}(i,j),\\
0,& \text{otherwise}.
\end{cases}
\]

<!-- lean: Formalism.L2.DIV.supEdge -->
**Definition (Superdiagonal edge relation).** For \(i,j\in\mathrm{Fin}(r_{\mathrm{uni}})\), write \(\mathrm{val}(i)\) for the underlying natural number of \(i\). The superdiagonal relation is
\[
E_{\mathrm{sup}}(i,j)\quad\Longleftrightarrow\quad \mathrm{val}(j)=\mathrm{val}(i)+1.
\]

<!-- lean: Formalism.L2.DIV.symEdge -->
**Definition (Symmetric edge relation).** For natural numbers \(\rho_{\mathrm{sym}},k_{\mathrm{sym}}\), the symmetric edge relation \(E_{\mathrm{sym}}(\rho_{\mathrm{sym}},k_{\mathrm{sym}})\) on \(\mathrm{Fin}(r_{\mathrm{uni}})\) is defined by
\[
E_{\mathrm{sym}}(\rho_{\mathrm{sym}},k_{\mathrm{sym}})(i,j)
\]
if and only if either
\[
\mathrm{val}(j)=\mathrm{val}(i)+1,\quad \mathrm{val}(i)+1\ne \rho_{\mathrm{sym}},\quad \mathrm{val}(i)+1\ne \rho_{\mathrm{sym}}+k_{\mathrm{sym}},
\]
or
\[
\mathrm{val}(i)+1=\rho_{\mathrm{sym}},\quad \mathrm{val}(j)=\rho_{\mathrm{sym}}+k_{\mathrm{sym}}.
\]
Thus, when \(0<\rho_{\mathrm{sym}}\), \(0<k_{\mathrm{sym}}\), and \(\rho_{\mathrm{sym}}+k_{\mathrm{sym}}<r_{\mathrm{uni}}\), one removes the two superdiagonal edges whose targets are \(\rho_{\mathrm{sym}}\) and \(\rho_{\mathrm{sym}}+k_{\mathrm{sym}}\), and inserts the long edge from \(\rho_{\mathrm{sym}}-1\) to \(\rho_{\mathrm{sym}}+k_{\mathrm{sym}}\) (with the corresponding boundary degeneracies when \(\rho_{\mathrm{sym}}=0\), \(k_{\mathrm{sym}}=0\), or \(\rho_{\mathrm{sym}}+k_{\mathrm{sym}}\ge r_{\mathrm{uni}}\)).

<!-- lean: Formalism.L2.DIV.edgeHom -->
**Definition (Edge-sum character).** Let \(H\le \mathrm{GL}_{r_{\mathrm{uni}}}(\mathcal{R}_{\mathrm{uni}})\), let \(E_{\mathrm{edge}}\) be a decidable edge relation, and suppose:
1. if \(E_{\mathrm{edge}}(i,j)\), then \(i\ne j\);
2. for all \(x,y\in H\) and all edges \(i,j\),
\[
(xy)_{ij}=x_{ij}+y_{ij}.
\]
Then the edge sum defines a monoid homomorphism
\[
H\longrightarrow \mathrm{Multiplicative}(\mathcal{R}_{\mathrm{uni}}),
\qquad
g\longmapsto \mathrm{ofAdd}\big(S_{E_{\mathrm{edge}}}(g)\big),
\]
where \(\mathrm{Multiplicative}(\mathcal{R}_{\mathrm{uni}})\) is the additive group of \(\mathcal{R}_{\mathrm{uni}}\) written multiplicatively, and \(\mathrm{ofAdd}\) is the canonical map from the additive group to this multiplicative notation. The irreflexivity hypothesis ensures that the identity has zero edge sum.

<!-- lean: Formalism.L2.DIV.supHom -->
**Definition (Superdiagonal character of the unitriangular group).** The superdiagonal edge-sum construction gives a monoid homomorphism
\[
U_{r_{\mathrm{uni}}}(\mathcal{R}_{\mathrm{uni}})
\longrightarrow
\mathrm{Multiplicative}(\mathcal{R}_{\mathrm{uni}}),
\qquad
g\longmapsto \mathrm{ofAdd}\left(\sum_{i,j:\ \mathrm{val}(j)=\mathrm{val}(i)+1} g_{ij}\right).
\]
It is multiplicative because, for superdiagonal entries, there are no intermediate indices, so the addition formula applies.

<!-- lean: Formalism.L2.DIV.unipSym -->
**Definition (Symmetric unitriangular subgroup).** For natural numbers \(r_{\mathrm{uni}},\rho_{\mathrm{sym}},k_{\mathrm{sym}}\),
\[
U^{\mathrm{sym}}_{r_{\mathrm{uni}}}(\rho_{\mathrm{sym}},k_{\mathrm{sym}})
=
U_{r_{\mathrm{uni}}}(\rho_{\mathrm{sym}},\rho_{\mathrm{sym}}+k_{\mathrm{sym}}).
\]

<!-- lean: Formalism.L2.DIV.symHom -->
**Definition (Symmetric edge-sum character).** The symmetric edge relation gives a monoid homomorphism
\[
U^{\mathrm{sym}}_{r_{\mathrm{uni}}}(\rho_{\mathrm{sym}},k_{\mathrm{sym}})
\longrightarrow
\mathrm{Multiplicative}(\mathcal{R}_{\mathrm{uni}}),
\qquad
g\longmapsto \mathrm{ofAdd}\big(S_{E_{\mathrm{sym}}(\rho_{\mathrm{sym}},k_{\mathrm{sym}})}(g)\big).
\]

<!-- lean: Formalism.L2.DIV.addCharHom -->
**Definition (Transport of an additive character).** Let \(\psi\) be an additive character from the additive group of \(\mathcal{R}_{\mathrm{uni}}\) to the multiplicative monoid of a commutative ring \(\mathcal{L}\) (so \(\psi(x+y)=\psi(x)\psi(y)\) and \(\psi(0)=1\)), and let \(f:G\to\mathrm{Multiplicative}(\mathcal{R}_{\mathrm{uni}})\) be a monoid homomorphism. Then
\[
g\longmapsto \psi(f(g)),
\]
viewing \(f(g)\) as an element of the additive group of \(\mathcal{R}_{\mathrm{uni}}\), is a monoid homomorphism \(G\to\mathcal{L}^\times\).

## Residue maps from integral adeles to local residue fields

Let \(F\subseteq E\) be number fields. Write \(\mathcal{O}_E\) for the ring of integers of \(E\), \(\mathbb{A}_F\) for the finite adele ring of \(F\), and
\[
\mathcal{A}_{F,E}=E\otimes_F\mathbb{A}_F.
\]
Let \(\mathcal{I}_{F,E}\) be the subring of \(\mathcal{A}_{F,E}\) generated by \(\mathcal{O}_E\otimes 1\) and \(1\otimes \mathbb{A}_{F,\mathrm{int}}\), where \(\mathbb{A}_{F,\mathrm{int}}\) is the subring of integral finite adeles of \(F\). For a ring homomorphism \(\phi\), write \(\mathrm{bc}(\phi)\) for the induced monoid homomorphism on general linear groups obtained by applying \(\phi\) entrywise. For a commutative \(F\)-algebra \(R\), write \(\mathrm{inclE}_R:E\to E\otimes_F R\) for \(e\mapsto e\otimes1\). For a submodule \(\Lambda\subseteq E^n\), let \(\mathrm{latS}(\mathcal{I}_{F,E},\Lambda)\) be the \(\mathcal{I}_{F,E}\)-submodule of \((E\otimes_F\mathbb{A}_F)^n\) spanned by the entrywise images of elements of \(\Lambda\) under \(\mathrm{inclE}_{\mathbb{A}_F}\). For \(g\in\mathrm{GL}_n(\mathcal{A}_{F,E})\), let
\[
\mathrm{globLat}(g,\Lambda)=\{x\in E^n:\ g^{-1}\cdot \mathrm{inclE}_{\mathbb{A}_F}(x)\in \mathrm{latS}(\mathcal{I}_{F,E},\Lambda)\}.
\]

<!-- lean: Formalism.L2.DIV.oToS -->
**Definition (Integral element to integral adelic element).** The ring homomorphism
\[
\iota_{F,E}:\mathcal{O}_E\longrightarrow \mathcal{I}_{F,E}
\]
is defined by \(\iota_{F,E}(b)=b\otimes 1\).

<!-- lean: Formalism.L2.DIV.idS -->
**Definition (Ideal generated by an integral ideal).** For an ideal \(I\subseteq\mathcal{O}_E\), let
\[
I_{\mathrm{id}}=\iota_{F,E}(I)\mathcal{I}_{F,E}
\]
be the ideal of \(\mathcal{I}_{F,E}\) generated by the image of \(I\).

<!-- lean: Formalism.L2.DIV.cmpS -->
**Definition (Comparison map on quotients).** The ring homomorphism \(\iota_{F,E}\) induces a ring homomorphism
\[
\mathrm{cmp}_{F,I}:\mathcal{O}_E/I\longrightarrow \mathcal{I}_{F,E}/I_{\mathrm{id}}.
\]

<!-- lean: Formalism.L2.DIV.oToS_coe -->
**Lemma (Description of the integral embedding).** For \(b\in\mathcal{O}_E\),
\[
\iota_{F,E}(b)=b\otimes 1
\]
as an element of \(E\otimes_F\mathbb{A}_F\), where \(b\in\mathcal{O}_E\) is viewed in \(E\) via the canonical inclusion.

<!-- lean: Formalism.L2.DIV.cmpS_surj -->
**Theorem (Surjectivity at a nonzero ideal).** If \(I\ne 0\), then \(\mathrm{cmp}_{F,I}\) is surjective. The proof uses the absolute norm \(D=\mathrm{absNorm}(I)\) and integral-adele approximation over \(F\): for a nonzero integer \(D\) and an integral finite adele \(y\in\mathbb{A}_{F,\mathrm{int}}\), there exist \(r\in\mathcal{O}_F\) and \(y'\in\mathbb{A}_{F,\mathrm{int}}\) such that
\[
y=r+D y'
\]
in \(\mathbb{A}_F\), where \(r\in\mathcal{O}_F\) is embedded diagonally into \(\mathbb{A}_F\). This approximation is applied to the integral finite adele occurring in the second generating set of \(\mathcal{I}_{F,E}\), reducing an arbitrary element of \(\mathcal{I}_{F,E}\) modulo \(I_{\mathrm{id}}\) to an element in the image of \(\iota_{F,E}\).

<!-- lean: Formalism.L2.DIV.cmpS_inj -->
**Theorem (Injectivity at a nonzero ideal).** If \(I\ne 0\), then \(\mathrm{cmp}_{F,I}\) is injective. The proof uses the global-lattice-one theorem: when a lattice \(\Lambda\subseteq E^1\) is finitely generated over \(\mathcal{O}_E\) and spans \(E^1\) over \(E\), the global lattice \(\mathrm{globLat}(1,\Lambda)\) equals \(\Lambda\). Applying this to the image of the nonzero ideal \(I\) in \(E^1\) shows that an element of \(\mathcal{O}_E\) mapped into \(I_{\mathrm{id}}\) already lies in \(I\).

<!-- lean: Formalism.L2.DIV.cmpS_bij -->
**Theorem (Bijectivity at a nonzero ideal).** If \(I\ne 0\), then \(\mathrm{cmp}_{F,I}\) is bijective.

<!-- lean: Formalism.L2.DIV.Pl -->
**Definition (Height-one primes).** The set \(\mathrm{Pl}(E)\) is the set of height-one primes of \(\mathcal{O}_E\), equivalently the nonzero prime ideals of \(\mathcal{O}_E\).

<!-- lean: Formalism.L2.DIV.kP -->
**Definition (Residue field at a height-one prime).** For \(\mathfrak{p}\in\mathrm{Pl}(E)\), the residue field is
\[
k_{\mathfrak{p}}=\mathcal{O}_E/\mathfrak{p}.
\]

<!-- lean: Formalism.L2.DIV.resS -->
**Definition (Residue map).** For \(\mathfrak{p}\in\mathrm{Pl}(E)\), the ideal \(\mathfrak{p}\) is nonzero, so \(\mathrm{cmp}_{F,\mathfrak{p}}\) is bijective. The residue map
\[
\mathrm{res}_{F,\mathfrak{p}}:\mathcal{I}_{F,E}\longrightarrow k_{\mathfrak{p}}
\]
is the inverse of this bijection on the quotient, composed with the quotient map \(\mathcal{I}_{F,E}\to \mathcal{I}_{F,E}/\mathfrak{p}_{\mathrm{id}}\).

<!-- lean: Formalism.L2.DIV.resS_oToS -->
**Lemma (Residue of an integral element).** For \(a\in\mathcal{O}_E\),
\[
\mathrm{res}_{F,\mathfrak{p}}(\iota_{F,E}(a))=a\bmod \mathfrak{p}.
\]

## Reduction of adelic matrices

Let \(\mathcal{A}_{F,E}=E\otimes_F\mathbb{A}_F\) and \(\mathcal{I}_{F,E}\) be as above.

<!-- lean: Formalism.L2.DIV.intGL -->
**Definition (Entrywise inclusion of integral adelic matrices).** For a natural number \(n\), the inclusion \(\mathcal{I}_{F,E}\subseteq\mathcal{A}_{F,E}\) induces a monoid homomorphism
\[
\mathrm{intGL}_{F,E,n}:\mathrm{GL}_n(\mathcal{I}_{F,E})\longrightarrow \mathrm{GL}_n(\mathcal{A}_{F,E})
\]
by applying the inclusion entrywise.

<!-- lean: Formalism.L2.DIV.frGL -->
**Definition (Conjugation of integral adelic matrices).** For \(\beta\in\mathrm{GL}_n(\mathcal{A}_{F,E})\), define
\[
\mathrm{frGL}_\beta:\mathrm{GL}_n(\mathcal{I}_{F,E})\longrightarrow \mathrm{GL}_n(\mathcal{A}_{F,E}),
\qquad
y\longmapsto \beta\,\mathrm{intGL}_{F,E,n}(y)\,\beta^{-1}.
\]
Thus \(\mathrm{frGL}_\beta\) is conjugation by \(\beta\) after the entrywise inclusion.

<!-- lean: Formalism.L2.DIV.intGL_injective -->
**Lemma (Injectivity of the entrywise inclusion).** The map \(\mathrm{intGL}_{F,E,n}\) is injective.

<!-- lean: Formalism.L2.DIV.frGL_injective -->
**Lemma (Injectivity of conjugated inclusion).** For every \(\beta\in\mathrm{GL}_n(\mathcal{A}_{F,E})\), the map \(\mathrm{frGL}_\beta\) is injective, because conjugation by \(\beta\) is an automorphism.

<!-- lean: Formalism.L2.DIV.St -->
**Definition (Conjugated integral adelic subgroup).** For \(\beta\in\mathrm{GL}_n(\mathcal{A}_{F,E})\), let
\[
\mathrm{St}(\beta)=\mathrm{im}(\mathrm{frGL}_\beta)
=\beta\,\mathrm{GL}_n(\mathcal{I}_{F,E})\,\beta^{-1}.
\]

<!-- lean: Formalism.L2.DIV.pullFr -->
**Definition (Inverse parametrization of the conjugated subgroup).** Since \(\mathrm{frGL}_\beta\) is injective onto \(\mathrm{St}(\beta)\), it induces a group isomorphism
\[
\mathrm{pullFr}_\beta:\mathrm{St}(\beta)\longrightarrow \mathrm{GL}_n(\mathcal{I}_{F,E}).
\]

<!-- lean: Formalism.L2.DIV.frGL_pullFr -->
**Lemma (Left inverse on the image).** For \(x\in\mathrm{St}(\beta)\),
\[
\mathrm{frGL}_\beta(\mathrm{pullFr}_\beta(x))=x.
\]

<!-- lean: Formalism.L2.DIV.pullFr_frGL -->
**Lemma (Right inverse on the integral matrices).** For \(y\in\mathrm{GL}_n(\mathcal{I}_{F,E})\),
\[
\mathrm{pullFr}_\beta(\mathrm{frGL}_\beta(y))=y.
\]

<!-- lean: Formalism.L2.DIV.redAt -->
**Definition (Reduction on the conjugated subgroup).** For \(\beta\in\mathrm{GL}_n(\mathcal{A}_{F,E})\) and \(\mathfrak{p}\in\mathrm{Pl}(E)\), the reduction map
\[
\mathrm{redAt}_{\beta,\mathfrak{p}}:\mathrm{St}(\beta)\longrightarrow \mathrm{GL}_n(k_{\mathfrak{p}})
\]
is the composite of \(\mathrm{pullFr}_\beta\) with entrywise application of \(\mathrm{res}_{F,\mathfrak{p}}\).

<!-- lean: Formalism.L2.DIV.redFn -->
**Definition (Reduction extended by the identity).** For \(\beta\in\mathrm{GL}_n(\mathcal{A}_{F,E})\) and \(\mathfrak{p}\in\mathrm{Pl}(E)\), the map
\[
\mathrm{red}_{\beta,\mathfrak{p}}:\mathrm{GL}_n(\mathcal{A}_{F,E})\longrightarrow \mathrm{GL}_n(k_{\mathfrak{p}})
\]
is the extension by the identity outside \(\mathrm{St}(\beta)\) of \(\mathrm{redAt}_{\beta,\mathfrak{p}}\).

<!-- lean: Formalism.L2.DIV.redFn_frGL -->
**Lemma (Reduction of conjugated integral matrices).** For \(y\in\mathrm{GL}_n(\mathcal{I}_{F,E})\),
\[
\mathrm{red}_{\beta,\mathfrak{p}}(\mathrm{frGL}_\beta(y))
=
\mathrm{bc}(\mathrm{res}_{F,\mathfrak{p}})(y),
\]
where the right-hand side is entrywise reduction modulo \(\mathfrak{p}\).

<!-- lean: Formalism.L2.DIV.redFn_int -->
**Lemma (Reduction of integral elements at \(\beta=1\)).** For \(g\in\mathrm{GL}_n(\mathcal{O}_E)\),
\[
\mathrm{red}_{1,\mathfrak{p}}\big(\mathrm{intGL}_{F,E,n}(\mathrm{bc}(\iota_{F,E})(g))\big)
=
\mathrm{bc}(\mathrm{quot}_{\mathfrak{p}})(g),
\]
where \(\mathrm{quot}_{\mathfrak{p}}\) is reduction modulo \(\mathfrak{p}\).

<!-- lean: Formalism.L2.DIV.IsFrame -->
**Definition (Frame condition for a lattice).** For \(\beta\in\mathrm{GL}_n(\mathcal{A}_{F,E})\) and a lattice \(\Lambda\subseteq E^n\), the matrix \(\beta\) is a frame for \(\Lambda\) if, for every \(x\in\mathcal{A}_{F,E}^n\),
\[
x\in \widehat{\Lambda}
\quad\Longleftrightarrow\quad
\text{every coordinate of }\beta^{-1}x\text{ lies in }\mathcal{I}_{F,E}.
\]
Here \(\widehat{\Lambda}=\mathrm{latS}(\mathcal{I}_{F,E},\Lambda)\) is the adelic lattice generated by \(\Lambda\) inside \(\mathcal{A}_{F,E}^n\).

<!-- lean: Formalism.L2.DIV.parah -->
**Definition (Parabolic reduction subgroup at one prime).** For \(\beta\in\mathrm{GL}_n(\mathcal{A}_{F,E})\), \(\mathfrak{p}\in\mathrm{Pl}(E)\), and a block index \(B_{\mathrm{blk}}\), let
\[
\mathrm{Par}(\beta,\mathfrak{p},B_{\mathrm{blk}})
\]
be the image in \(\mathrm{GL}_n(\mathcal{A}_{F,E})\) of the preimage under \(\mathrm{redAt}_{\beta,\mathfrak{p}}\) of \(G_{\mathrm{tri}}(B_{\mathrm{blk}})\).

<!-- lean: Formalism.L2.DIV.mem_parah -->
**Lemma (Membership in the parabolic reduction subgroup).** For \(x\in\mathrm{GL}_n(\mathcal{A}_{F,E})\),
\[
x\in\mathrm{Par}(\beta,\mathfrak{p},B_{\mathrm{blk}})
\quad\Longleftrightarrow\quad
x\in\mathrm{St}(\beta)\text{ and }
\mathrm{red}_{\beta,\mathfrak{p}}(x)\in G_{\mathrm{tri}}(B_{\mathrm{blk}}).
\]

<!-- lean: Formalism.L2.DIV.princAt -->
**Definition (Principal reduction subgroup at one prime).** For \(\beta\in\mathrm{GL}_n(\mathcal{A}_{F,E})\) and \(\mathfrak{p}\in\mathrm{Pl}(E)\), let
\[
\mathrm{Princ}(\beta,\mathfrak{p})
\]
be the image in \(\mathrm{GL}_n(\mathcal{A}_{F,E})\) of the kernel of \(\mathrm{redAt}_{\beta,\mathfrak{p}}\).

<!-- lean: Formalism.L2.DIV.mem_princAt -->
**Lemma (Membership in the principal reduction subgroup).** For \(x\in\mathrm{GL}_n(\mathcal{A}_{F,E})\),
\[
x\in\mathrm{Princ}(\beta,\mathfrak{p})
\quad\Longleftrightarrow\quad
x\in\mathrm{St}(\beta)\text{ and }
\mathrm{red}_{\beta,\mathfrak{p}}(x)=1.
\]

## Hermitian spaces and unitary subgroups

Let \(\mathcal{C}\) be CM data for \(E/F\): \(E\) is a quadratic CM extension of a totally real number field \(F\), the involution \(\sigma\) of \(\mathcal{C}\) fixes exactly \(F\), and the extension is unramified CM. For a matrix \(J\) over \(E\) and a ring homomorphism \(\sigma:E\to E\) over \(F\), write
\[
cT_\sigma(M)=\overline{M}^{\,t}
\]
for the transpose of the matrix obtained by applying \(\sigma\) entrywise, and
\[
h_{\sigma,J}(x,y)=\sum_{i,j}\sigma(x_i)J_{ij}y_j.
\]
Also write
\[
UJ(\sigma,J)=\{g\in\mathrm{GL}_n(E):cT_\sigma(g)Jg=J\}.
\]
For a commutative \(F\)-algebra \(R\), let \(\mathrm{sigR}(\sigma,R):E\otimes_F R\to E\otimes_F R\) be the ring homomorphism induced by \(\sigma\) on the first tensor factor and the identity on \(R\). For a matrix \(J\) over \(E\), let \(J\otimes1\) be the matrix over \(E\otimes_F R\) obtained by applying \(e\mapsto e\otimes1\) entrywise. Set
\[
\mathrm{UPts}(\sigma,J,R)=\mathrm{UJ}(\mathrm{sigR}(\sigma,R),J\otimes1).
\]

<!-- lean: Formalism.L2.DIV.stdSpace -->
**Definition (Standard diagonal Hermitian space).** For a natural number \(n_{\mathrm{std}}\) and a Boolean sign \(neg\), the standard space \(\mathrm{Std}(n_{\mathrm{std}},neg)\) is the Hermitian space on \(E^{n_{\mathrm{std}}}\) with diagonal form
\[
(x,y)\longmapsto \sum_{i=1}^{n_{\mathrm{std}}} \mathrm{sgn}(neg)\,\overline{x_i}y_i,
\]
where \(\mathrm{sgn}(neg)=-1\) if \(neg\) is true and \(\mathrm{sgn}(neg)=1\) otherwise. Its signature is \((0,n_{\mathrm{std}})\) when \(neg\) is true and \((n_{\mathrm{std}},0)\) otherwise, and its standard lattice is \(\mathcal{O}_E^{n_{\mathrm{std}}}\).

<!-- lean: Formalism.L2.DIV.stdSpace_gram -->
**Lemma (Gram matrix of the standard space).** The Gram matrix of \(\mathrm{Std}(n_{\mathrm{std}},neg)\) is the diagonal matrix with every diagonal entry equal to \(\mathrm{sgn}(neg)\).

<!-- lean: Formalism.L2.DIV.IsDefUnimod -->
**Definition (Definite unimodular lattice datum).** For CM data \(\mathcal{C}\), a matrix \(J\in\mathrm{Mat}_n(E)\), and a lattice \(\Lambda\subseteq E^n\), the property \(\mathrm{IsDefUnimod}(\mathcal{C},J,\Lambda)\) means:
1. \(J\) is Hermitian with respect to the CM involution \(\sigma\);
2. \(\det J\) is a unit;
3. \(\mathrm{IsTotDef}(\sigma,J)\) holds, meaning \(F\) is totally real and \(J\) is definite at every real embedding of \(F\);
4. \(\Lambda\) is an \(\mathcal{O}_E\)-lattice in \(E^n\);
5. \(\Lambda\) is self-dual:
\[
\{y\in E^n:\ h_{\sigma,J}(x,y)\in\mathcal{O}_E\text{ for all }x\in\Lambda\}=\Lambda.
\]

<!-- lean: Formalism.L2.DIV.IsPosUnimod -->
**Definition (Positive definite unimodular lattice datum).** A datum \((\mathcal{C},J,\Lambda)\) is positive unimodular if it is definite unimodular and \(\mathrm{IsTotPosDef}(\sigma,J)\) holds, meaning \(J\) is totally positive definite at every real embedding.

<!-- lean: Formalism.L2.DIV.UR -->
**Definition (Unitary subgroup over \(E\)).** For CM data \(\mathcal{C}\) with involution \(\sigma\) and a matrix \(J\),
\[
UR(\mathcal{C},J)=UJ(\sigma,J)\le \mathrm{GL}_n(E).
\]
Thus \(UR(\mathcal{C},J)\) is the group of \(E\)-linear automorphisms preserving the Hermitian form \(J\).

<!-- lean: Formalism.L2.DIV.UA -->
**Definition (Unitary subgroup over the adelic tensor product).** For CM data \(\mathcal{C}\) and a matrix \(J\),
\[
UA(\mathcal{C},J)=\mathrm{UPts}(\sigma,J,\mathbb{A}_F)
\le
\mathrm{GL}_n(E\otimes_F\mathbb{A}_F).
\]

<!-- lean: Formalism.L2.DIV.UQ -->
**Definition (Rational points inside the adelic unitary group).** For a commutative \(F\)-algebra \(R\), let
\[
\mathrm{ratPts}(\sigma,J,R)=\mathrm{bc}(\mathrm{inclE}_R)\bigl(UJ(\sigma,J)\bigr)\le \mathrm{GL}_n(E\otimes_F R)
\]
be the image of \(UJ(\sigma,J)\) under the entrywise inclusion \(E\to E\otimes_F R\). For CM data \(\mathcal{C}\) and a matrix \(J\), let \(UQ(\mathcal{C},J)\) be the subgroup of \(UA(\mathcal{C},J)\) consisting of elements whose underlying matrix in \(\mathrm{GL}_n(\mathcal{A}_{F,E})\) lies in \(\mathrm{ratPts}(\sigma,J,\mathbb{A}_F)\). Thus \(UQ(\mathcal{C},J)\) is the subgroup of \(UA(\mathcal{C},J)\) consisting of the rational points.

<!-- lean: Formalism.L2.DIV.UA_gram -->
**Theorem (Adelic unitary group of a Gram matrix).** For CM data \(\mathcal{C}\) and a Hermitian space \(S\) with Gram matrix \(G_S\), define
\[
UAf(\mathcal{C},S)=\mathrm{UPts}(\sigma,G_S,\mathbb{A}_F).
\]
Then
\[
UA(\mathcal{C},G_S)=UAf(\mathcal{C},S).
\]

<!-- lean: Formalism.L2.DIV.UQ_gram -->
**Theorem (Rational points of a Gram matrix).** For CM data \(\mathcal{C}\) and a Hermitian space \(S\) with Gram matrix \(G_S\), let \(UFin(\mathcal{C},S)\) be the subgroup of \(UAf(\mathcal{C},S)\) consisting of elements lying in \(\mathrm{ratPts}(\sigma,G_S,\mathbb{A}_F)\). Then
\[
UQ(\mathcal{C},G_S)=UFin(\mathcal{C},S).
\]

<!-- lean: Formalism.L2.DIV.UR_gram -->
**Theorem (Unitary group of a Gram matrix).** For CM data \(\mathcal{C}\) and a Hermitian space \(S\) with Gram matrix \(G_S\), define
\[
UF(\mathcal{C},S)=UJ(\sigma,G_S).
\]
Then
\[
UR(\mathcal{C},G_S)=UF(\mathcal{C},S).
\]

## Prime sets, level data, and local levels

<!-- lean: Formalism.L2.DIV.G0 -->
**Definition (Product of local general linear groups).** For a finite set \(Pg\) of height-one primes and a natural number \(r\),
\[
G0(Pg,r)=\prod_{\mathfrak{p}\in Pg}\mathrm{GL}_r(k_{\mathfrak{p}}).
\]

<!-- lean: Formalism.L2.DIV.primesOf -->
**Definition (Primes containing an integral element).** For \(a\in\mathcal{O}_E\), let \(\mathrm{primesOf}(a)\) be the empty set if \(a=0\), and otherwise the finite set of height-one primes \(\mathfrak{p}\) such that \(a\in\mathfrak{p}\).

<!-- lean: Formalism.L2.DIV.mem_primesOf -->
**Lemma (Membership in the prime set of an element).** For \(a\in\mathcal{O}_E\) and \(\mathfrak{p}\in\mathrm{Pl}(E)\),
\[
\mathfrak{p}\in\mathrm{primesOf}(a)
\quad\Longleftrightarrow\quad
a\ne 0\text{ and }a\in\mathfrak{p}.
\]

<!-- lean: Formalism.L2.DIV.IsTypeDatum -->
**Definition (Type datum for two primes).** A pair of functions
\[
gp:\{0,1\}\to\mathbb{N},\qquad pb:\{0,1\}\to\mathcal{O}_E
\]
is a type datum if:
1. \(gp_i\) is prime for \(i=0,1\);
2. \(gp_0\ne gp_1\);
3. \((pb_i)(\overline{pb_i})=gp_i\) in \(E\);
4. for every height-one prime \(\mathfrak{p}\) containing \(pb_i\), the residue field has cardinality \(gp_i\);
5. \(pb_i\notin\mathfrak{p}^2\) for every such \(\mathfrak{p}\);
6. for every such \(\mathfrak{p}\) and every \(c\in\mathcal{O}_E\) whose image in \(E\) equals \(\overline{pb_i}\), one has \(c\notin\mathfrak{p}\).

<!-- lean: Formalism.L2.DIV.LevelP -->
**Definition (Level structure).** For a finite set \(Pg\) of height-one primes, a natural number \(r\), and a commutative ring \(\mathcal{L}\), a level \(\mathcal{P}\) consists of a subgroup
\[
H_{\mathcal{P}}\le G0(Pg,r)
\]
and a monoid homomorphism
\[
\chi_{\mathcal{P}}:H_{\mathcal{P}}\longrightarrow \mathcal{L}^\times.
\]

<!-- lean: Formalism.L2.DIV.LevelP.conj -->
**Definition (Conjugate level).** The conjugate of a level \(\mathcal{P}\) is the level with the same subgroup \(H_{\mathcal{P}}\) and character \(\chi_{\mathcal{P}}^{-1}\).

<!-- lean: Formalism.L2.DIV.LevelP.triv -->
**Definition (Trivial level).** The trivial level has subgroup \(\{1\}\) and trivial character.

<!-- lean: Formalism.L2.DIV.LevelP.full -->
**Definition (Full level).** The full level has subgroup \(G0(Pg,r)\) and trivial character.

<!-- lean: Formalism.L2.DIV.LevelP.prj -->
**Definition (Projection to a local component).** For local subgroups \(Hl_{\mathfrak{p}}\le \mathrm{GL}_r(k_{\mathfrak{p}})\), the projection from the product subgroup
\[
\prod_{\mathfrak{p}\in Pg} Hl_{\mathfrak{p}}
\]
to the component at \(\mathfrak{p}\) is the coordinate projection.

<!-- lean: Formalism.L2.DIV.LevelP.ofLocal -->
**Definition (Level assembled from local data).** Given local subgroups \(Hl_{\mathfrak{p}}\le \mathrm{GL}_r(k_{\mathfrak{p}})\) and local characters
\[
cl_{\mathfrak{p}}:Hl_{\mathfrak{p}}\to\mathcal{L}^\times,
\]
the level assembled from this local data has subgroup \(\prod_{\mathfrak{p}\in Pg}Hl_{\mathfrak{p}}\) and character
\[
\chi=\prod_{\mathfrak{p}\in Pg} cl_{\mathfrak{p}}\circ \mathrm{prj}_{\mathfrak{p}}.
\]

<!-- lean: Formalism.L2.DIV.P0 -->
**Definition (Principal unipotent level).** For a finite set \(Pg\), a natural number \(r\), and additive characters \(\psi_{\mathfrak{p}}\) of \(k_{\mathfrak{p}}\), the level \(P0(Pg,r,\psi)\) is assembled from the local subgroups \(U_r(k_{\mathfrak{p}})\) and the local characters
\[
\mathrm{addCharHom}\big(\psi_{\mathfrak{p}},\mathrm{supHom}(k_{\mathfrak{p}},r)\big).
\]

<!-- lean: Formalism.L2.DIV.Psharp -->
**Definition (Zero-column level).** For natural numbers \(r,k\), the level \(P\sharp(Pg,r,k,\psi)\) is assembled from the local subgroups \(U_r(0,k)(k_{\mathfrak{p}})\) and the restrictions of the superdiagonal characters to those subgroups.

<!-- lean: Formalism.L2.DIV.PsharpSym -->
**Definition (Symmetric level).** For natural numbers \(r,\rho,k\), the level \(P\sharp\mathrm{Sym}(Pg,r,\rho,k,\psi)\) is assembled from the local subgroups \(U^{\mathrm{sym}}_r(\rho,k)(k_{\mathfrak{p}})\) and the symmetric edge-sum characters
\[
\mathrm{addCharHom}\big(\psi_{\mathfrak{p}},\mathrm{symHom}(k_{\mathfrak{p}},r,\rho,k)\big).
\]

<!-- lean: Formalism.L2.DIV.IsGenericPsi -->
**Definition (Generic additive characters).** A family \(\psi\) of additive characters is generic on \(Pg\) if \(\psi_{\mathfrak{p}}\ne 1\) for every \(\mathfrak{p}\in Pg\).

## Level data, parabolic level subgroups, and the level character

<!-- lean: Formalism.L2.DIV.LevDat -->
**Definition (Level datum).** A level datum \(D\) of size \(n\) over a commutative ring \(\mathcal{L}\) consists of:
1. a natural number \(r_D\le n\);
2. natural numbers \(t_D\) and \(s_D\);
3. finite sets \(Pg_D\) and \(Q_D\) of height-one primes;
4. a level \(\mathcal{P}_D\) on \(Pg_D\) of rank \(r_D\);
5. for each natural number \(c\) and each height-one prime \(\mathfrak{p}\), a monoid homomorphism
\[
cg_D(c,\mathfrak{p}):k_{\mathfrak{p}}^\times\to\mathcal{L}^\times;
\]
6. for each height-one prime \(\mathfrak{p}\), a monoid homomorphism
\[
xq_D(\mathfrak{p}):k_{\mathfrak{p}}^\times\to\mathcal{L}^\times.
\]

<!-- lean: Formalism.L2.DIV.Kg -->
**Definition (Principal congruence subgroup at a finite prime set).** For CM data \(\mathcal{C}\), a matrix \(J\), an adelic matrix \(\beta\), and a finite set \(T\) of height-one primes, define
\[
Kg(\mathcal{C},J,\beta,T)
=
UA(\mathcal{C},J)\cap \mathrm{St}(\beta)\cap
\bigcap_{\mathfrak{p}\in T}\mathrm{Princ}(\beta,\mathfrak{p}).
\]

<!-- lean: Formalism.L2.DIV.parLev -->
**Definition (Parabolic level subgroup).** For CM data \(\mathcal{C}\), a matrix \(J\), an adelic matrix \(\beta\), and a level datum \(D\), define
\[
\mathrm{ParLev}(\mathcal{C},J,\beta,D)
=
UA(\mathcal{C},J)\cap \mathrm{St}(\beta)
\cap
\bigcap_{\mathfrak{p}\in Pg_D}\mathrm{Par}\big(\beta,\mathfrak{p},B^{(\mathrm{ref})}_{r_D,t_D}\big)
\cap
\bigcap_{\mathfrak{p}\in Q_D}\mathrm{Par}\big(\beta,\mathfrak{p},B^{(2)}_{r_D}\big).
\]

<!-- lean: Formalism.L2.DIV.rTup -->
**Definition (Upper-left reduction tuple).** For \(\beta\), a level datum \(D\), and \(x\in\mathrm{GL}_n(\mathcal{A}_{F,E})\), define
\[
rTup_\beta^D(x)\in G0(Pg_D,r_D)
\]
by
\[
rTup_\beta^D(x)_{\mathfrak{p}}
=
\mathrm{upperLeftBlock}_{r_D\le n}\big(\mathrm{red}_{\beta,\mathfrak{p}}(x)\big).
\]
Here \(\mathrm{upperLeftBlock}_{r_D\le n}\) is the extension by the identity outside \(G_{\mathrm{tri}}(B^{(2)}_{r_D})\) of the upper-left block homomorphism. On \(\mathrm{ParLev}(\mathcal{C},J,\beta,D)\), the reduction lies in \(G_{\mathrm{tri}}(B^{(2)}_{r_D})\), so this value is the literal upper-left \(r_D\times r_D\) block.

<!-- lean: Formalism.L2.DIV.parLev_UA -->
**Lemma (Parabolic level lies in the adelic unitary group).** If \(x\in\mathrm{ParLev}(\mathcal{C},J,\beta,D)\), then \(x\in UA(\mathcal{C},J)\).

<!-- lean: Formalism.L2.DIV.parLev_St -->
**Lemma (Parabolic level lies in the conjugated integral group).** If \(x\in\mathrm{ParLev}(\mathcal{C},J,\beta,D)\), then \(x\in\mathrm{St}(\beta)\).

<!-- lean: Formalism.L2.DIV.parLev_g -->
**Lemma (Block-triangularity at primes of \(Pg\)).** If \(x\in\mathrm{ParLev}(\mathcal{C},J,\beta,D)\) and \(\mathfrak{p}\in Pg_D\), then
\[
\mathrm{red}_{\beta,\mathfrak{p}}(x)\in G_{\mathrm{tri}}\big(B^{(\mathrm{ref})}_{r_D,t_D}\big).
\]

<!-- lean: Formalism.L2.DIV.parLev_q -->
**Lemma (Block-triangularity at primes of \(Q\)).** If \(x\in\mathrm{ParLev}(\mathcal{C},J,\beta,D)\) and \(\mathfrak{p}\in Q_D\), then
\[
\mathrm{red}_{\beta,\mathfrak{p}}(x)\in G_{\mathrm{tri}}\big(B^{(2)}_{r_D}\big).
\]

<!-- lean: Formalism.L2.DIV.redFn_mul -->
**Lemma (Multiplicativity of reduction on \(\mathrm{St}(\beta)\)).** If \(x,y\in\mathrm{St}(\beta)\), then for every \(\mathfrak{p}\),
\[
\mathrm{red}_{\beta,\mathfrak{p}}(xy)
=
\mathrm{red}_{\beta,\mathfrak{p}}(x)\,
\mathrm{red}_{\beta,\mathfrak{p}}(y).
\]

<!-- lean: Formalism.L2.DIV.redFn_one -->
**Lemma (Reduction of the identity).** For every \(\mathfrak{p}\),
\[
\mathrm{red}_{\beta,\mathfrak{p}}(1)=1.
\]

<!-- lean: Formalism.L2.DIV.redFn_inv -->
**Lemma (Reduction of inverses).** If \(x\in\mathrm{St}(\beta)\), then for every \(\mathfrak{p}\),
\[
\mathrm{red}_{\beta,\mathfrak{p}}(x^{-1})
=
\mathrm{red}_{\beta,\mathfrak{p}}(x)^{-1}.
\]

<!-- lean: Formalism.L2.DIV.rTup_one -->
**Lemma (Reduction tuple of the identity).** \(rTup_\beta^D(1)=1\).

<!-- lean: Formalism.L2.DIV.rTup_mul -->
**Lemma (Multiplicativity of the reduction tuple).** If \(x,y\in\mathrm{ParLev}(\mathcal{C},J,\beta,D)\), then
\[
rTup_\beta^D(xy)=rTup_\beta^D(x)\,rTup_\beta^D(y).
\]
The proof uses multiplicativity of reduction on \(\mathrm{St}(\beta)\) and the fact that the refined block-triangular condition implies the two-step condition.

<!-- lean: Formalism.L2.DIV.rTup_inv -->
**Lemma (Inversion of the reduction tuple).** If \(x\in\mathrm{ParLev}(\mathcal{C},J,\beta,D)\), then
\[
rTup_\beta^D(x^{-1})=rTup_\beta^D(x)^{-1}.
\]

<!-- lean: Formalism.L2.DIV.rHom -->
**Definition (Reduction homomorphism from the parabolic level).** The reduction tuple defines a group homomorphism
\[
rHom_D:\mathrm{ParLev}(\mathcal{C},J,\beta,D)\longrightarrow G0(Pg_D,r_D),
\qquad
x\longmapsto rTup_\beta^D(x).
\]

<!-- lean: Formalism.L2.DIV.lev -->
**Definition (Level subgroup).** For CM data \(\mathcal{C}\), a matrix \(J\), an adelic matrix \(\beta\), and a level datum \(D\), define
\[
\mathrm{Lev}(\mathcal{C},J,\beta,D)
=
\{x\in \mathrm{ParLev}(\mathcal{C},J,\beta,D):
rTup_\beta^D(x)\in H_{\mathcal{P}_D}\}.
\]
This is a subgroup of the parabolic level subgroup.

<!-- lean: Formalism.L2.DIV.levFn -->
**Definition (Level function).** For \(x\in\mathrm{GL}_n(\mathcal{A}_{F,E})\), define
\[
\mathrm{levFn}_D(x)
=
\widetilde{\chi}_{\mathcal{P}_D}\big(rTup_\beta^D(x)\big)
\cdot
\prod_{\mathfrak{p}\in Pg_D}\prod_{c=0}^{s_D-1}
cg_D(c+1,\mathfrak{p})\big(\mathrm{dBlk}_{B^{(\mathrm{ref})}_{r_D,t_D},c+1}(\mathrm{red}_{\beta,\mathfrak{p}}(x))\big)
\cdot
\prod_{\mathfrak{p}\in Q_D}
xq_D(\mathfrak{p})\big(\mathrm{dBlk}_{B^{(2)}_{r_D},1}(\mathrm{red}_{\beta,\mathfrak{p}}(x))\big),
\]
where \(\widetilde{\chi}_{\mathcal{P}_D}\) is the extension by the identity outside \(H_{\mathcal{P}_D}\) of \(\chi_{\mathcal{P}_D}\), and \(\mathrm{dBlk}\) is the diagonal block determinant map extended by the identity outside the relevant block-triangular subgroup.

<!-- lean: Formalism.L2.DIV.mul3 -->
**Lemma (Commuting three factors in a commutative monoid).** In any commutative monoid, for elements \(a,a',b,b',c,c'\),
\[
a a' (b b') (c c')=a b c (a' b' c').
\]

<!-- lean: Formalism.L2.DIV.levChar -->
**Definition (Level character).** The level function defines a group homomorphism
\[
\ell_D:\mathrm{Lev}(\mathcal{C},J,\beta,D)\longrightarrow \mathcal{L}^\times,
\qquad
x\longmapsto \mathrm{levFn}_D(x).
\]
The proof uses multiplicativity of \(rTup_\beta^D\), multiplicativity of reduction on \(\mathrm{St}(\beta)\), multiplicativity of diagonal block determinants, and the commutation lemma above.

<!-- lean: Formalism.L2.DIV.levChar_apply -->
**Lemma (Value of the level character).** For \(x\in\mathrm{Lev}(\mathcal{C},J,\beta,D)\),
\[
\ell_D(x)=\mathrm{levFn}_D(x).
\]

<!-- lean: Formalism.L2.DIV.mem_lev -->
**Lemma (Membership in the level subgroup).** For \(x\in\mathrm{GL}_n(\mathcal{A}_{F,E})\),
\[
x\in\mathrm{Lev}(\mathcal{C},J,\beta,D)
\quad\Longleftrightarrow\quad
x\in\mathrm{ParLev}(\mathcal{C},J,\beta,D)
\text{ and }
rTup_\beta^D(x)\in H_{\mathcal{P}_D}.
\]

<!-- lean: Formalism.L2.DIV.mem_parLev -->
**Lemma (Membership in the parabolic level subgroup).** For \(x\in\mathrm{GL}_n(\mathcal{A}_{F,E})\),
\[
x\in\mathrm{ParLev}(\mathcal{C},J,\beta,D)
\]
if and only if all four conditions hold:
1. \(x\in UA(\mathcal{C},J)\);
2. \(x\in\mathrm{St}(\beta)\);
3. for every \(\mathfrak{p}\in Pg_D\), \(\mathrm{red}_{\beta,\mathfrak{p}}(x)\in G_{\mathrm{tri}}(B^{(\mathrm{ref})}_{r_D,t_D})\);
4. for every \(\mathfrak{p}\in Q_D\), \(\mathrm{red}_{\beta,\mathfrak{p}}(x)\in G_{\mathrm{tri}}(B^{(2)}_{r_D})\).

<!-- lean: Formalism.L2.DIV.lev_le_parLev -->
**Lemma (The level subgroup lies in the parabolic level).** \(\mathrm{Lev}(\mathcal{C},J,\beta,D)\le \mathrm{ParLev}(\mathcal{C},J,\beta,D)\).

<!-- lean: Formalism.L2.DIV.lev_le_UA -->
**Lemma (The level subgroup lies in the adelic unitary group).** \(\mathrm{Lev}(\mathcal{C},J,\beta,D)\le UA(\mathcal{C},J)\).

<!-- lean: Formalism.L2.DIV.Kg_le_lev -->
**Theorem (Principal congruence is contained in the level).** If \(Pg_D\subseteq T\) and \(Q_D\subseteq T\), then
\[
Kg(\mathcal{C},J,\beta,T)\le \mathrm{Lev}(\mathcal{C},J,\beta,D).
\]
Indeed, an element of \(Kg\) reduces to the identity at every prime in \(T\), hence lies in all required parabolic reduction subgroups and has reduction tuple \(1\), which lies in \(H_{\mathcal{P}_D}\).

<!-- lean: Formalism.L2.DIV.datX -->
**Definition (Level datum with repeated determinant layers).** Given \(r,t,m\), finite sets \(Pg,Q\), a level \(\mathcal{P}\) on \(Pg\) of rank \(r\), local determinant characters \(\chi\), and local quotient characters \(\xi\), define a level datum of size \(r+m t\) with
\[
r_D=r,\quad t_D=t,\quad s_D=m,\quad Pg_D=Pg,\quad Q_D=Q,\quad \mathcal{P}_D=\mathcal{P},
\]
\[
cg_D=\chi,\qquad xq_D(\mathfrak{p})=\xi(\mathfrak{p})^{-1}.
\]

<!-- lean: Formalism.L2.DIV.datV -->
**Definition (Level datum with one determinant layer and conjugate level).** Given \(r,t,j\), finite sets \(Pg,Q\), a level \(\mathcal{P}\) on \(Pg\) of rank \(r\), local determinant characters \(\chi\), and local quotient characters \(\xi\), define a level datum of size \(r+t\) with
\[
r_D=r,\quad t_D=t,\quad s_D=1,\quad Pg_D=Pg,\quad Q_D=Q,\quad \mathcal{P}_D=\mathcal{P}^{\mathrm{conj}},
\]
\[
cg_D(c,\mathfrak{p})=(\chi(j,\mathfrak{p}))^{-1},\qquad xq_D=\xi.
\]

<!-- lean: Formalism.L2.DIV.levX -->
**Definition (Repeated-layer level subgroup).** The subgroup \(\mathrm{levX}\) is the level subgroup \(\mathrm{Lev}(\mathcal{C},J,\beta,\mathrm{datX})\) associated to the level datum constructed by \(\mathrm{datX}\).

<!-- lean: Formalism.L2.DIV.levV -->
**Definition (One-layer conjugate level subgroup).** The subgroup \(\mathrm{levV}\) is the level subgroup \(\mathrm{Lev}(\mathcal{C},J,\beta,\mathrm{datV})\) associated to the level datum constructed by \(\mathrm{datV}\).

## Double-coset classes and induced characters

<!-- lean: Formalism.L2.DIV.Cl -->
**Definition (Double-coset class set).** For CM data \(\mathcal{C}\), a matrix \(J\), and a subgroup \(K\le\mathrm{GL}_n(\mathcal{A}_{F,E})\), let
\[
Cl(\mathcal{C},J,K)
=
UQ(\mathcal{C},J)\backslash UA(\mathcal{C},J)/(K\cap UA(\mathcal{C},J)),
\]
the set of double cosets of \(UQ(\mathcal{C},J)\) and \(K\cap UA(\mathcal{C},J)\) inside \(UA(\mathcal{C},J)\).

<!-- lean: Formalism.L2.DIV.rep -->
**Definition (Representative of a double-coset class).** For \(c\in Cl(\mathcal{C},J,K)\), let \(\mathrm{rep}(c)\in UA(\mathcal{C},J)\) be a chosen representative of the double coset \(c\).

<!-- lean: Formalism.L2.DIV.mk_rep -->
**Lemma (The representative represents the class).** For every \(c\in Cl(\mathcal{C},J,K)\),
\[
[\mathrm{rep}(c)]=c
\]
in the double-coset quotient.

<!-- lean: Formalism.L2.DIV.latAt -->
**Definition (Lattice transformed by a class representative).** For a lattice \(\Lambda\subseteq E^n\) and \(c\in Cl(\mathcal{C},J,K)\), let
\[
\mathrm{latAt}(\Lambda,c)
=
\mathrm{globLat}(\mathrm{rep}(c),\Lambda),
\]
where \(\mathrm{globLat}\) is the global lattice defined above.

<!-- lean: Formalism.L2.DIV.conjIn -->
**Definition (Conjugation of the rational unitary group into the adelic group).** For an adelic matrix \(y\in\mathrm{GL}_n(\mathcal{A}_{F,E})\), define
\[
\mathrm{conjIn}_y:UR(\mathcal{C},J)\longrightarrow \mathrm{GL}_n(\mathcal{A}_{F,E})
\]
by
\[
\gamma\longmapsto y^{-1}\,\mathrm{inclE}_{\mathbb{A}_F}(\gamma)\,y,
\]
where \(\mathrm{inclE}_{\mathbb{A}_F}:E\to E\otimes_F\mathbb{A}_F\) is the map \(e\mapsto e\otimes1\), applied entrywise to matrices.

<!-- lean: Formalism.L2.DIV.conjIn_apply -->
**Lemma (Formula for the conjugation map).** For \(y\in\mathrm{GL}_n(\mathcal{A}_{F,E})\) and \(\gamma\in UR(\mathcal{C},J)\),
\[
\mathrm{conjIn}_y(\gamma)
=
y^{-1}\,\mathrm{inclE}_{\mathbb{A}_F}(\gamma)\,y.
\]

<!-- lean: Formalism.L2.DIV.Gam -->
**Definition (Stabilizer subgroup of a class).** For \(c\in Cl(\mathcal{C},J,K)\), let \(y=\mathrm{rep}(c)\) and define
\[
\mathrm{Gam}(c)
=
\{\gamma\in UR(\mathcal{C},J): \mathrm{conjIn}_y(\gamma)\in K\}.
\]
Equivalently, \(\mathrm{Gam}(c)\) is the preimage of \(K\) under \(\mathrm{conjIn}_y\).

<!-- lean: Formalism.L2.DIV.gamTo -->
**Definition (Map from the stabilizer to \(K\)).** For \(c\in Cl(\mathcal{C},J,K)\), the conjugation map restricts to a group homomorphism
\[
\mathrm{gamTo}(c):\mathrm{Gam}(c)\longrightarrow K,
\qquad
\gamma\longmapsto \mathrm{conjIn}_{\mathrm{rep}(c)}(\gamma).
\]

<!-- lean: Formalism.L2.DIV.gamChar -->
**Definition (Character on the stabilizer induced from \(K\)).** For a character \(\lambda:K\to\mathcal{L}^\times\) and \(c\in Cl(\mathcal{C},J,K)\), define
\[
\mathrm{gamChar}(\lambda,c)=\lambda\circ \mathrm{gamTo}(c):
\mathrm{Gam}(c)\longrightarrow \mathcal{L}^\times.
\]

<!-- lean: Formalism.L2.DIV.minkExp -->
**Definition (Minkowski exponent).** For natural numbers \(N,p\),
\[
\mathrm{minkExp}(N,p)=\sum_{i=0}^{N}\left\lfloor\frac{N}{p^i(p-1)}\right\rfloor,
\]
where the quotient is natural-number division (so it equals the floor of the rational quotient when \(p\ge 2\), and evaluates to \(0\) when \(p\le 1\) under the convention \(N/0=0\)) and \(p-1\) is natural subtraction.

<!-- lean: Formalism.L2.DIV.minkNum -->
**Definition (Minkowski number).** For a natural number \(N\),
\[
\mathrm{minkNum}(N)=\prod_{\substack{p\le N+1\\ p\text{ prime}}} p^{\mathrm{minkExp}(N,p)}.
\]

<!-- lean: Formalism.L2.DIV.instDecidableRelFinSupEdge -->
**Instance (Decidability of the superdiagonal edge relation).** For every \(r\), the superdiagonal edge relation on \(\mathrm{Fin}(r)\) is decidable.

<!-- lean: Formalism.L2.DIV.instDecidableRelFinSymEdge -->
**Instance (Decidability of the symmetric edge relation).** For every \(r,\rho,k\), the symmetric edge relation \(E_{\mathrm{sym}}(\rho,k)\) on \(\mathrm{Fin}(r)\) is decidable.
