---
module: "src/Development/AbelianVarietyTheory/Definitions/TwistedInnerProducts/LeviEmbMemNormalizerLower.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, $k$ is a commutative ring. All index sets are finite, and matrices are indexed by finite sets. For a finite set $S$, let $\operatorname{GL}_S(k)$ be the group of invertible $S\times S$ matrices over $k$. If $g\in \operatorname{GL}_S(k)$, write $g_{st}$ for its $(s,t)$-entry. Let $\delta_{uv}$ denote the identity matrix entries.

The module constructs block upper and lower parabolics in $\operatorname{GL}_S(k)$, their Levi factors, unipotent radicals, normalizers, and the associated two-block and Borel specializations. The main structural results are the block determinant formula, the Levi decomposition of a parabolic, the fact that the parabolic normalizes its unipotent radical, the determinant formulas for the Levi and two-block embeddings, and the continuity of the Levi embedding, two-block Levi identification, and torus identification.

## 1. Block decomposition and the upper parabolic

Let $I$ be a finite linearly ordered set, and for each $i\in I$ let $X_i$ be a finite set. Let

$$
e\colon \bigsqcup_{i\in I} X_i \longrightarrow S
$$

be a bijection, so $S$ is partitioned into blocks $e(i,X_i)$.

<!-- lean: GlobalTheory.SmGL.blk -->
<!-- lean: GlobalTheory.SmGL.blk_apply -->
For $s\in S$, define the block index $\beta_e(s)\in I$ by

$$
\beta_e(s)=i \quad\Longleftrightarrow\quad s=e(i,x)\text{ for some }x\in X_i.
$$

Equivalently, $\beta_e(s)$ is the first component of $e^{-1}(s)$. The basic identity is

$$
\beta_e(e(i,x))=i.
$$

<!-- lean: GlobalTheory.SmGL.parab -->
<!-- lean: GlobalTheory.SmGL.mem_parab -->
The upper parabolic subgroup $P_e\subseteq \operatorname{GL}_S(k)$ is

$$
P_e=\left\{g\in \operatorname{GL}_S(k): g_{st}=0\text{ whenever }\beta_e(t)<\beta_e(s)\right\}.
$$

Thus $P_e$ consists of block upper triangular matrices with respect to the ordered block decomposition. It is a subgroup because the identity matrix has the required zero pattern, and the zero pattern is preserved by multiplication and inversion of block triangular matrices.

<!-- lean: GlobalTheory.SmGL.mem_parab_iff -->
Membership can be described equivalently in terms of the indexing map:

$$
g\in P_e
\iff
\forall i,j\in I,\ \forall x\in X_i,\ y\in X_j,\quad
j<i \implies g_{e(i,x),e(j,y)}=0.
$$

Here the row block is $i$ and the column block is $j$; entries below the block diagonal vanish.

## 2. Levi subgroup, projection, and embedding

<!-- lean: GlobalTheory.SmGL.Levi -->
Define the Levi group

$$
L=\prod_{i\in I}\operatorname{GL}_{X_i}(k).
$$

An element $g\in L$ is a tuple $(g_i)_{i\in I}$ with $g_i\in \operatorname{GL}_{X_i}(k)$.

<!-- lean: GlobalTheory.SmGL.diagBlock -->
For $i\in I$, the $i$-th diagonal block map sends $p\in P_e$ to the $X_i\times X_i$ matrix

$$
D_i(p)_{xy}=p_{e(i,x),e(i,y)}.
$$

This map is multiplicative: if $p,q\in P_e$, then

$$
D_i(pq)_{xy}
=\sum_{z\in S}p_{e(i,x),z}q_{z,e(i,y)}
=\sum_{u\in X_i}p_{e(i,x),e(i,u)}q_{e(i,u),e(i,y)}
=(D_i(p)D_i(q))_{xy}.
$$

The sum over $S$ collapses to the block $X_i$ because $p$ and $q$ are block upper triangular. Moreover $D_i(p)$ is invertible, since $p$ is invertible and block upper triangular; its inverse is the corresponding diagonal block of $p^{-1}$.

<!-- lean: GlobalTheory.SmGL.leviProj -->
<!-- lean: GlobalTheory.SmGL.leviProj_apply -->
Thus there is a group homomorphism

$$
\pi_e\colon P_e\longrightarrow L,
\qquad
\pi_e(p)_i=D_i(p).
$$

Explicitly,

$$
(\pi_e(p)_i)_{xy}=p_{e(i,x),e(i,y)}.
$$

<!-- lean: GlobalTheory.SmGL.leviEmb -->
<!-- lean: GlobalTheory.SmGL.leviEmb_apply_same -->
<!-- lean: GlobalTheory.SmGL.leviEmb_apply_ne -->
<!-- lean: GlobalTheory.SmGL.leviEmb_mem_parab -->
Conversely, define the Levi embedding

$$
\iota_e\colon L\longrightarrow \operatorname{GL}_S(k)
$$

by block diagonal placement:

$$
(\iota_e(g))_{e(i,x),e(i,y)}=(g_i)_{xy},
\qquad
(\iota_e(g))_{e(i,x),e(j,y)}=0\quad(i\neq j).
$$

Equivalently, $\iota_e(g)$ is the reindexed block diagonal matrix with blocks $g_i$. It is a group homomorphism. Its entries satisfy

$$
(\iota_e(g))_{e(i,x),e(i,y)}=(g_i)_{xy},
$$

and all off-block entries vanish:

$$
(\iota_e(g))_{e(i,x),e(j,y)}=0\qquad(i\neq j).
$$

In particular, $\iota_e(g)\in P_e$ for every $g\in L$, because for $j<i$ the blocks are distinct and the corresponding entry is zero.

<!-- lean: GlobalTheory.SmGL.leviProj_leviEmb -->
The projection and embedding are inverse on the Levi factor:

$$
\pi_e(\iota_e(g))=g
\qquad
(g\in L).
$$

Indeed, the diagonal block of $\iota_e(g)$ in block $i$ is exactly $g_i$.

### Lemma (block-fiber reindexing)

For each $i\in I$, the map

$$
X_i\longrightarrow S_i:=\{s\in S:\beta_e(s)=i\},
\qquad
x\mapsto e(i,x),
$$

is a bijection.

Proof. It is injective because $e$ is injective. It is surjective because if $s\in S_i$, then $s=e(i,x)$ for some $x\in X_i$ by definition of $\beta_e(s)=i$. $\square$

### Theorem (determinant of a parabolic element)

<!-- lean: GlobalTheory.SmGL.det_parab -->
For $p\in P_e$,

$$
\det(p)=\prod_{i\in I}\det(\pi_e(p)_i).
$$

The product is finite because $I$ is finite, and commutativity of $k$ is used for the determinant factorization.

Proof. Since $p$ is block upper triangular with diagonal blocks indexed by $I$, the determinant of $p$ is the product of the determinants of its diagonal blocks:

$$
\det(p)=\prod_{i\in I}\det\bigl(p_{S_i,S_i}\bigr).
$$

By the block-fiber reindexing lemma, the submatrix $p_{S_i,S_i}$ is conjugate by a permutation to the matrix $D_i(p)=\pi_e(p)_i$. Hence

$$
\det\bigl(p_{S_i,S_i}\bigr)=\det(\pi_e(p)_i).
$$

Taking the product over $i$ gives the result. $\square$

### Theorem (determinant of the Levi embedding)

<!-- lean: GlobalTheory.SmGL.det_leviEmb -->
For $g\in L$,

$$
\det(\iota_e(g))=\prod_{i\in I}\det(g_i).
$$

This formula does not depend on any choice of order on $I$. It follows directly from the fact that $\iota_e(g)$ is block diagonal, or by applying the parabolic determinant formula after choosing any linear order on $I$. $\square$

## 3. Unipotent radical, normalizer, and Levi decomposition

<!-- lean: GlobalTheory.SmGL.unipRad -->
Define the unipotent radical

$$
U_e=\{p\in P_e:\pi_e(p)=1\}.
$$

It is a subgroup of $\operatorname{GL}_S(k)$, namely the kernel of $\pi_e$ placed inside $\operatorname{GL}_S(k)$ via the inclusion $P_e\subseteq \operatorname{GL}_S(k)$.

<!-- lean: GlobalTheory.SmGL.mem_unipRad -->
Membership is characterized by

$$
u\in U_e
\iff
u\in P_e
\quad\text{and}\quad
u_{e(i,x),e(i,y)}=\delta_{xy}
\text{ for all }i\in I,\ x,y\in X_i.
$$

Thus $U_e$ consists of block upper triangular matrices whose diagonal blocks are identity matrices.

<!-- lean: GlobalTheory.SmGL.unipRad_le_parab -->
<!-- lean: GlobalTheory.SmGL.coe_mem_unipRad -->
<!-- lean: GlobalTheory.SmGL.det_eq_one_of_mem_unipRad -->
Clearly $U_e\subseteq P_e$. Also, for $p\in P_e$,

$$
p\in U_e
\iff
\pi_e(p)=1.
$$

If $u\in U_e$, then the parabolic determinant formula gives

$$
\det(u)=\prod_{i\in I}\det(1)=1.
$$

So every element of the unipotent radical has determinant $1$.

### Lemma (conjugation preserves the unipotent radical)

If $p\in P_e$ and $u\in U_e$, then

$$
p\,u\,p^{-1}\in U_e.
$$

Proof. Since $P_e$ is a subgroup, $p u p^{-1}\in P_e$. Using that $\pi_e$ is a homomorphism and $\pi_e(u)=1$,

$$
\pi_e(p u p^{-1})
=\pi_e(p)\pi_e(u)\pi_e(p)^{-1}
=\pi_e(p)\pi_e(p)^{-1}
=1.
$$

Hence $p u p^{-1}\in U_e$. $\square$

### Theorem (the parabolic normalizes the unipotent radical)

<!-- lean: GlobalTheory.SmGL.parab_le_normalizer -->
The parabolic subgroup $P_e$ is contained in the normalizer of $U_e$ in $\operatorname{GL}_S(k)$:

$$
P_e\subseteq N_{\operatorname{GL}_S(k)}(U_e).
$$

Proof. Let $p\in P_e$. The conjugation lemma gives $p U_e p^{-1}\subseteq U_e$. Since $p^{-1}\in P_e$, the same lemma applied to $p^{-1}$ gives $p^{-1}U_e p\subseteq U_e$, hence $U_e\subseteq p U_e p^{-1}$. Therefore $p U_e p^{-1}=U_e$, so $p$ lies in the normalizer. $\square$

<!-- lean: GlobalTheory.SmGL.leviEmb_mem_normalizer -->
In particular, every Levi element lies in the normalizer:

$$
\iota_e(g)\in N_{\operatorname{GL}_S(k)}(U_e)
\qquad(g\in L),
$$

because $\iota_e(g)\in P_e$.

### Theorem (Levi decomposition of the parabolic)

<!-- lean: GlobalTheory.SmGL.exists_levi_mul_unip -->
Every $p\in P_e$ admits a decomposition

$$
p=\iota_e(\pi_e(p))\,u
$$

with $u\in U_e$.

Proof. Set

$$
u=\iota_e(\pi_e(p))^{-1}p.
$$

Both $\iota_e(\pi_e(p))$ and $p$ lie in $P_e$, so $u\in P_e$. Using $\pi_e(\iota_e(\pi_e(p)))=\pi_e(p)$,

$$
\pi_e(u)
=\pi_e(\iota_e(\pi_e(p)))^{-1}\pi_e(p)
=\pi_e(p)^{-1}\pi_e(p)
=1.
$$

Hence $u\in U_e$, and the displayed decomposition is immediate. $\square$

### Continuity of the Levi embedding

<!-- lean: GlobalTheory.SmGL.continuous_leviEmb -->
Assume $k$ carries a topology, give each matrix space $\operatorname{Mat}_{T\times T}(k)$ the product topology, and give each unit group $\operatorname{GL}_T(k)=\operatorname{Mat}_{T\times T}(k)^\times$ the topology induced by the embedding $u\mapsto (u,u^{-1})$ into $\operatorname{Mat}_{T\times T}(k)\times \operatorname{Mat}_{T\times T}(k)$, with $L=\prod_{i\in I}\operatorname{GL}_{X_i}(k)$ carrying the product topology. Then

$$
\iota_e\colon L\longrightarrow \operatorname{GL}_S(k)
$$

is continuous. Indeed, a map into $\operatorname{GL}_S(k)$ is continuous if and only if both its underlying matrix map and the underlying matrix map of its pointwise inverse are continuous into $\operatorname{Mat}_{S\times S}(k)$. For the underlying matrix map

$$
\Phi\colon g\longmapsto \bigl((\iota_e(g))_{st}\bigr)_{s,t\in S},
$$

each $(s,t)$-entry is either an entry $(g_i)_{xy}$ when $s=e(i,x)$ and $t=e(i,y)$ for the same block $i$ (obtained by projecting $g$ to $g_i\in\operatorname{GL}_{X_i}(k)$, passing to its underlying matrix, and evaluating the $(x,y)$-entry), or the constant $0$ otherwise; hence $\Phi$ is continuous. Moreover, inversion $g\mapsto g^{-1}$ on $L$ is continuous, since on each factor $\operatorname{GL}_{X_i}(k)$ both $u\mapsto u^{-1}$ and $u\mapsto (u^{-1})^{-1}=u$ have continuous underlying matrix maps. Since $\iota_e$ is a group homomorphism, the inverse matrix map $g\mapsto (\iota_e(g)^{-1})_{s,t}$ equals $g\mapsto \Phi(g^{-1})$, which is the composition of two continuous maps and therefore continuous. Thus $\iota_e$ is continuous.

## 4. Lower parabolic and lower unipotent radical

<!-- lean: GlobalTheory.SmGL.opp -->
Let $I^{\mathrm{op}}$ be the order dual of $I$. Define

$$
e^{\mathrm{op}}\colon \bigsqcup_{i\in I^{\mathrm{op}}} X_i\longrightarrow S
$$

by the same underlying map $e^{\mathrm{op}}(i,x)=e(i,x)$. Only the order on the block index set is reversed.

<!-- lean: GlobalTheory.SmGL.parabLower -->
<!-- lean: GlobalTheory.SmGL.unipRadLower -->
<!-- lean: GlobalTheory.SmGL.leviProjLower -->
<!-- lean: GlobalTheory.SmGL.mem_parabLower_iff -->
Define

$$
P_e^{-}=P_{e^{\mathrm{op}}},
\qquad
U_e^{-}=U_{e^{\mathrm{op}}},
\qquad
\pi_e^{-}=\pi_{e^{\mathrm{op}}}.
$$

Thus $P_e^{-}$ is the lower parabolic subgroup. Membership is given by

$$
g\in P_e^{-}
\iff
\forall i,j\in I,\ \forall x\in X_i,\ y\in X_j,\quad
i<j \implies g_{e(i,x),e(j,y)}=0.
$$

So entries above the block diagonal vanish.

<!-- lean: GlobalTheory.SmGL.leviProjLower_apply -->
The lower Levi projection satisfies

$$
(\pi_e^{-}(p)_i)_{xy}=p_{e(i,x),e(i,y)}
\qquad(p\in P_e^{-}).
$$

<!-- lean: GlobalTheory.SmGL.mem_unipRadLower -->
The lower unipotent radical is characterized by

$$
g\in U_e^{-}
\iff
g\in P_e^{-}
\quad\text{and}\quad
g_{e(i,x),e(i,y)}=\delta_{xy}
\text{ for all }i,x,y.
$$

<!-- lean: GlobalTheory.SmGL.leviEmb_mem_parabLower -->
<!-- lean: GlobalTheory.SmGL.leviEmb_mem_normalizer_lower -->
The Levi embedding lands in the lower parabolic as well:

$$
\iota_e(g)\in P_e^{-}
\qquad(g\in L),
$$

because all off-block entries of $\iota_e(g)$ vanish. Consequently, by the normalizer theorem applied to $e^{\mathrm{op}}$,

$$
\iota_e(g)\in N_{\operatorname{GL}_S(k)}(U_e^{-})
\qquad(g\in L).
$$

## 5. Standard combinatorial equivalences

<!-- lean: GlobalTheory.SmGL.stdBlocks -->
<!-- lean: GlobalTheory.SmGL.stdBlocks_val -->
For natural numbers $q,D$ and a function $d\colon\{0,\dots,q-1\}\to\mathbb N$ with $\sum_{a=0}^{q-1}d_a=D$, define the standard block enumeration

$$
\sigma_d\colon
\bigsqcup_{a=0}^{q-1}\{0,\dots,d_a-1\}
\longrightarrow
\{0,\dots,D-1\}
$$

by

$$
\sigma_d(a,i)=\sum_{b=0}^{a-1}d_b+i.
$$

This is a bijection. It is the usual enumeration of a disjoint union of finite initial segments placed consecutively.

<!-- lean: GlobalTheory.SmGL.stdSum -->
<!-- lean: GlobalTheory.SmGL.stdSum_inl -->
<!-- lean: GlobalTheory.SmGL.stdSum_inr -->
For natural numbers $r,t,M$ with $r+t=M$, define the standard sum equivalence

$$
\tau_{r,t,M}\colon
\{0,\dots,r-1\}\sqcup\{0,\dots,t-1\}
\longrightarrow
\{0,\dots,M-1\}
$$

by

$$
\tau_{r,t,M}(\mathrm{inl}\,i)=i,
\qquad
\tau_{r,t,M}(\mathrm{inr}\,j)=r+j.
$$

It is a bijection, and its values on the two summands are exactly the displayed formulas.

<!-- lean: GlobalTheory.SmGL.Two -->
<!-- lean: GlobalTheory.SmGL.instFintypeTwo -->
<!-- lean: GlobalTheory.SmGL.instDecidableEqTwo -->
For two sets $A,B$, define the Boolean block type

$$
\operatorname{Two}(A,B)(\mathrm{false})=A,
\qquad
\operatorname{Two}(A,B)(\mathrm{true})=B.
$$

If $A$ and $B$ are finite, each fiber of $\operatorname{Two}(A,B)$ is finite; equality on each fiber is inherited from $A$ or $B$.

<!-- lean: GlobalTheory.SmGL.two -->
<!-- lean: GlobalTheory.SmGL.two_false -->
<!-- lean: GlobalTheory.SmGL.two_true -->
Given a bijection $E\colon A\sqcup B\to S$, define

$$
\mathrm{two}(E)\colon
\bigsqcup_{x\in\{\mathrm{false},\mathrm{true}\}}
\operatorname{Two}(A,B)(x)
\longrightarrow S
$$

by

$$
\mathrm{two}(E)(\mathrm{false},a)=E(\mathrm{inl}\,a),
\qquad
\mathrm{two}(E)(\mathrm{true},b)=E(\mathrm{inr}\,b).
$$

This is a bijection.

## 6. Two-block parabolic and embedding

<!-- lean: GlobalTheory.SmGL.leviTwo -->
<!-- lean: GlobalTheory.SmGL.continuous_leviTwo -->
Let $A,B$ be finite sets and $E\colon A\sqcup B\to S$ a bijection. Define the Levi identification

$$
\Lambda_{A,B}\colon
\operatorname{GL}_A(k)\times \operatorname{GL}_B(k)
\longrightarrow
\prod_{x\in\{\mathrm{false},\mathrm{true}\}}
\operatorname{GL}_{\operatorname{Two}(A,B)(x)}(k)
$$

by

$$
\Lambda_{A,B}(g,h)(\mathrm{false})=g,
\qquad
\Lambda_{A,B}(g,h)(\mathrm{true})=h.
$$

This is a group isomorphism. If $k$ carries a topology, it is continuous with respect to the product topologies.

<!-- lean: GlobalTheory.SmGL.emb₂ -->
<!-- lean: GlobalTheory.SmGL.val_emb₂ -->
<!-- lean: GlobalTheory.SmGL.det_emb₂ -->
Define the two-block embedding

$$
\varepsilon_E\colon
\operatorname{GL}_A(k)\times \operatorname{GL}_B(k)
\longrightarrow
\operatorname{GL}_S(k)
$$

by

$$
\varepsilon_E=\iota_{\mathrm{two}(E)}\circ \Lambda_{A,B}.
$$

Its matrix is the reindexing by $E$ of the block matrix

$$
\begin{pmatrix}
g & 0\\
0 & h
\end{pmatrix}.
$$

Equivalently,

$$
(\varepsilon_E(g,h))_{st}
=
\bigl(\operatorname{reindex}_E
\begin{pmatrix}g&0\\0&h\end{pmatrix}\bigr)_{st}.
$$

Its determinant satisfies

$$
\det(\varepsilon_E(g,h))=\det(g)\det(h).
$$

This follows from the determinant formula for the Levi embedding and the two-block identification.

<!-- lean: GlobalTheory.SmGL.mem_parab_two -->
<!-- lean: GlobalTheory.SmGL.mem_parabLower_two -->
For the upper two-block parabolic, with the order $\mathrm{false}<\mathrm{true}$ on the Boolean index set, one has

$$
g\in P_{\mathrm{two}(E)}
\iff
\forall b\in B,\ a\in A,\quad
g_{E(\mathrm{inr}\,b),E(\mathrm{inl}\,a)}=0.
$$

For the lower two-block parabolic,

$$
g\in P_{\mathrm{two}(E)}^{-}
\iff
\forall a\in A,\ b\in B,\quad
g_{E(\mathrm{inl}\,a),E(\mathrm{inr}\,b)}=0.
$$

## 7. Diagonal torus and Borel subgroups

<!-- lean: GlobalTheory.SmGL.points -->
<!-- lean: GlobalTheory.SmGL.points_apply -->
Let $S$ be a finite linearly ordered set. Define the singleton-block indexing

$$
\eta_S\colon \bigsqcup_{i\in S}\{\ast\}\longrightarrow S,
\qquad
\eta_S(i,\ast)=i.
$$

It is a bijection.

<!-- lean: GlobalTheory.SmGL.leviTorus -->
<!-- lean: GlobalTheory.SmGL.continuous_leviTorus -->
The corresponding Levi group is

$$
L_{\eta_S}=\prod_{i\in S}\operatorname{GL}_{\{\ast\}}(k).
$$

Each factor is canonically $k^\times$, the units of $k$. Define the torus identification

$$
\lambda_S\colon (S\to k^\times)
\longrightarrow
L_{\eta_S}
$$

by sending $t=(t_i)_{i\in S}$ to the tuple of $1\times1$ matrices with entries $t_i$. Its inverse sends a tuple of $1\times1$ invertible matrices to their determinants. Thus $\lambda_S$ is a group isomorphism. If $k$ carries a topology, $\lambda_S$ is continuous.

<!-- lean: GlobalTheory.SmGL.diagT -->
<!-- lean: GlobalTheory.SmGL.val_diagT -->
Define the diagonal embedding

$$
\delta_S=\iota_{\eta_S}\circ \lambda_S\colon
(S\to k^\times)
\longrightarrow
\operatorname{GL}_S(k).
$$

Its matrix is diagonal:

$$
(\delta_S(t))_{ij}=
\begin{cases}
t_i,& i=j,\\
0,& i\neq j.
\end{cases}
$$

<!-- lean: GlobalTheory.SmGL.borel -->
<!-- lean: GlobalTheory.SmGL.unipB -->
<!-- lean: GlobalTheory.SmGL.unipBLower -->
<!-- lean: GlobalTheory.SmGL.mem_borel -->
<!-- lean: GlobalTheory.SmGL.mem_unipB -->
Define the Borel subgroup and its unipotent radicals by

$$
B_S=P_{\eta_S},
\qquad
U_S=U_{\eta_S},
\qquad
U_S^{-}=U_{\eta_S}^{-}.
$$

Then

$$
g\in B_S
\iff
\forall i,j\in S,\quad
j<i \implies g_{ij}=0,
$$

so $B_S$ is the upper triangular Borel subgroup. Moreover,

$$
g\in U_S
\iff
\bigl(\forall i,j\in S,\ j<i \implies g_{ij}=0\bigr)
\quad\text{and}\quad
\forall i\in S,\ g_{ii}=1.
$$

Thus $U_S$ is the upper unitriangular subgroup. The lower subgroup $U_S^{-}$ is, by the lower membership formula, the lower unitriangular subgroup.

Finally, the construction of the unipotent radical is compatible with equality of indexing maps: if two bijections $e,e'$ from the same block decomposition to $S$ are equal, then $U_e=U_{e'}$.
