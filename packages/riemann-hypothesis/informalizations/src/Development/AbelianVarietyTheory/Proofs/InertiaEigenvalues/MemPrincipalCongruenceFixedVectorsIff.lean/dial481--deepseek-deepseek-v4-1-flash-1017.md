---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/MemPrincipalCongruenceFixedVectorsIff.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the block-matrix and $p$-adic lifting tools used to construct parallel vectors in congruence-fixed spaces. The main results are the determinant factorization for block upper-triangular matrices, the splitting of invertible block upper-triangular matrices into diagonal blocks, the lifting of residue matrices while preserving a zero lower-left block, the congruence-equivariance formula on fixed vectors, and finally the existence of a nonzero parallel vector with nonzero image under an equivariant linear map.

Throughout, $R$ is a commutative ring, and $GL_n(R)$ denotes the group of invertible $n\times n$ matrices over $R$. For a matrix $M$ of size $N\times N$ over a ring with zero, define the truncated entry

$$
\operatorname{ent}_N(M,i,j)=
\begin{cases}
M_{i,j}, & i<N \text{ and } j<N,\\
0, & \text{otherwise}.
\end{cases}
$$

<!-- lean: GlobalTheory.GLp.ParInd.entN_tl -->
**Lemma (Top-left entries).** Let $M$ be an $(a+b)\times(a+b)$ matrix over $R$, and let $i,j<a$. Then

$$
\operatorname{ent}_{a+b}(M,i,j)=M_{i,j}.
$$

This is immediate from the definition, since both indices are less than $a+b$.

<!-- lean: GlobalTheory.GLp.ParInd.entN_br -->
**Lemma (Bottom-right entries).** Let $M$ be an $(a+b)\times(a+b)$ matrix over $R$, and let $i,j<b$. Then

$$
\operatorname{ent}_{a+b}(M,a+i,a+j)=M_{a+i,a+j}.
$$

Again this follows directly from the definition, because $a+i$ and $a+j$ are less than $a+b$.

<!-- lean: GlobalTheory.GLp.ParInd.entN_self -->
**Lemma (Self-entries).** Let $M$ be an $m\times m$ matrix over $R$, and let $i,j<m$. Then

$$
\operatorname{ent}_m(M,i,j)=M_{i,j}.
$$

This is the definition of $\operatorname{ent}_m$ in the case where both indices are in range.

<!-- lean: GlobalTheory.GLp.ParInd.det_par -->
**Lemma (Determinant of a block upper-triangular matrix).** Let $M$ be an $(a+b)\times(a+b)$ matrix over $R$. Suppose that $M_{i,j}=0$ whenever $j<a\le i$, i.e. the lower-left $b\times a$ block vanishes. Then

$$
\det M
=
\det\bigl(\operatorname{ent}_{a+b}(M,i,j)\bigr)_{i,j<a}
\,
\det\bigl(\operatorname{ent}_{a+b}(M,a+i,a+j)\bigr)_{i,j<b}.
$$

Reindexing the rows and columns by the disjoint union of the first $a$ and the last $b$ indices turns $M$ into a block upper-triangular matrix with lower-left block $0$. The determinant of such a block matrix is the product of the determinants of its diagonal blocks; this uses commutativity of $R$ and no division. The two diagonal blocks are exactly the two matrices displayed above.

<!-- lean: GlobalTheory.GLp.ParInd.exists_blocks -->
**Lemma (Splitting invertible block upper-triangular matrices).** Let $P\in GL_{a+b}(R)$ have $P_{i,j}=0$ whenever $j<a\le i$. Then there exist $A\in GL_a(R)$ and $B\in GL_b(R)$ such that

$$
A_{i,j}=\operatorname{ent}_{a+b}(P,i,j)\quad (i,j<a),
\qquad
B_{i,j}=\operatorname{ent}_{a+b}(P,a+i,a+j)\quad (i,j<b).
$$

Since $P$ is invertible, its determinant is a unit of $R$. By the preceding determinant factorization, $\det P=\det A_0\det B_0$, where $A_0$ and $B_0$ are the two diagonal blocks. A product is a unit only if both factors are units, so $\det A_0$ and $\det B_0$ are units. Over a commutative ring, a square matrix is invertible if and only if its determinant is a unit; hence $A_0$ and $B_0$ define elements $A\in GL_a(R)$ and $B\in GL_b(R)$ with the required entries.

<!-- lean: GlobalTheory.GLp.ParInd.dg -->
**Definition (Block diagonal matrix).** For an $a\times a$ matrix $A$ and a $b\times b$ matrix $B$ over $R$, let $A\oplus B$ be the $(a+b)\times(a+b)$ matrix defined by

$$
(A\oplus B)_{i,j}=
\begin{cases}
\operatorname{ent}_a(A,i,j), & i<a \text{ and } j<a,\\
\operatorname{ent}_b(B,i-a,j-a), & i\ge a \text{ and } j\ge a,\\
0, & \text{otherwise}.
\end{cases}
$$

Thus $A\oplus B$ has $A$ in the top-left block, $B$ in the bottom-right block, and zeros elsewhere.

<!-- lean: GlobalTheory.GLp.ParInd.dg_par -->
**Lemma (Zero lower-left block).** For matrices $A$ and $B$, if $j<a\le i$, then

$$
(A\oplus B)_{i,j}=0.
$$

Both defining cases in the block diagonal construction are false: $i<a$ fails and $j\ge a$ fails.

<!-- lean: GlobalTheory.GLp.ParInd.dg_tl -->
**Lemma (Top-left block).** For $i,j<a$,

$$
\operatorname{ent}_{a+b}(A\oplus B,i,j)=A_{i,j}.
$$

The indices lie in the top-left block, so the first defining case applies and $\operatorname{ent}_a(A,i,j)=A_{i,j}$.

<!-- lean: GlobalTheory.GLp.ParInd.dg_br -->
**Lemma (Bottom-right block).** For $i,j<b$,

$$
\operatorname{ent}_{a+b}(A\oplus B,a+i,a+j)=B_{i,j}.
$$

The indices lie in the bottom-right block, so the second defining case applies and $\operatorname{ent}_b(B,i,j)=B_{i,j}$.

<!-- lean: GlobalTheory.GLp.ParInd.dg_det -->
**Lemma (Determinant of a block diagonal matrix).** For matrices $A$ and $B$,

$$
\det(A\oplus B)=\det A\,\det B.
$$

The lower-left block of $A\oplus B$ vanishes by the zero lower-left block lemma. The determinant factorization for block upper-triangular matrices therefore applies, and the two diagonal blocks are exactly $A$ and $B$.

<!-- lean: GlobalTheory.GLp.ParInd.dg_unit -->
**Lemma (Block diagonal matrices are invertible).** If $A\in GL_a(R)$ and $B\in GL_b(R)$, then $A\oplus B$ is an invertible matrix.
Indeed, $\det(A\oplus B)=\det A\det B$ is a product of units, hence a unit. Over a commutative ring, a matrix is invertible exactly when its determinant is a unit.

<!-- lean: GlobalTheory.GLp.ParInd.dg_one -->
**Lemma (Block diagonal identity).** The block diagonal of the two identity matrices is the identity:

$$
I_a\oplus I_b=I_{a+b}.
$$

This is checked entrywise in the two diagonal blocks and the zero off-diagonal blocks.

<!-- lean: GlobalTheory.GLp.ParInd.entN_map -->
**Lemma (Entries commute with ring homomorphisms).** Let $f:R\to R'$ be a homomorphism of commutative rings, let $M$ be an $m\times m$ matrix over $R$, let $f(M)$ denote the matrix obtained by applying $f$ entrywise to $M$, and let $i,j$ be natural numbers. Then

$$
\operatorname{ent}_m(f(M),i,j)=f\bigl(\operatorname{ent}_m(M,i,j)\bigr).
$$

One splits according to whether $i<m$ and $j<m$. In range, this is the definition of the entrywise image; out of range, both sides are zero because $f(0)=0$.

<!-- lean: GlobalTheory.GLp.ParInd.dg_map -->
**Lemma (Block diagonal commutes with ring homomorphisms).** For a ring homomorphism $f:R\to R'$ and matrices $A,B$ over $R$,

$$
f(A\oplus B)=f(A)\oplus f(B).
$$

This follows entrywise from the preceding lemma and the definition of block diagonal matrices.

<!-- lean: GlobalTheory.GLp.ParInd.mul_par -->
**Lemma (Products preserve a zero lower-left block).** Let $M$ and $N$ be $(a+b)\times(a+b)$ matrices over $R$. Suppose both have zero lower-left block, i.e. $M_{i,j}=N_{i,j}=0$ whenever $j<a\le i$. Then $MN$ has zero lower-left block.
For $j<a\le i$, write $(MN)_{i,j}=\sum_r M_{i,r}N_{r,j}$. If $r<a$, then $M_{i,r}=0$ because $i\ge a>r$. If $r\ge a$, then $N_{r,j}=0$ because $j<a\le r$. Every summand is zero, hence the sum is zero.

<!-- lean: GlobalTheory.GLp.ParInd.mul_tl -->
**Lemma (Top-left block of a product).** Let $M$ and $N$ be $(a+b)\times(a+b)$ matrices over $R$, and suppose $N$ has zero lower-left block. Then for $i,j<a$,

$$
\operatorname{ent}_{a+b}(MN,i,j)
=
\sum_{r<a}\operatorname{ent}_{a+b}(M,i,r)\operatorname{ent}_{a+b}(N,r,j).
$$

Expand $(MN)_{i,j}=\sum_{r<a+b}M_{i,r}N_{r,j}$. If $r\ge a$, then $N_{r,j}=0$ because $j<a\le r$. Hence only the terms with $r<a$ survive, and on those indices the truncated entries are the ordinary matrix entries.

Next let $g$ be a prime. Write $\mathcal O_g$ for the ring of $g$-adic integers, $K_g$ for the field of $g$-adic numbers, and $F_g=\mathbb Z/g\mathbb Z$ for the residue field. Let

$$
i_n:GL_n(\mathcal O_g)\to GL_n(K_g),
\qquad
r_n:GL_n(\mathcal O_g)\to GL_n(F_g)
$$

be the entrywise maps induced by $\mathcal O_g\to K_g$ and by reduction modulo $g$, respectively.

<!-- lean: GlobalTheory.GLp.ParInd.inc_val -->
**Lemma (Underlying matrix of the $p$-adic inclusion).** For $k\in GL_n(\mathcal O_g)$, the underlying matrix of $i_n(k)$ is the entrywise image of the underlying matrix of $k$ under $\mathcal O_g\to K_g$.
This is exactly the definition of the entrywise map.

<!-- lean: GlobalTheory.GLp.ParInd.red_val -->
**Lemma (Underlying matrix of reduction).** For $k\in GL_n(\mathcal O_g)$, the underlying matrix of $r_n(k)$ is the entrywise reduction of the underlying matrix of $k$ modulo $g$.
This is again the definition of the entrywise reduction.

<!-- lean: GlobalTheory.GLp.ParInd.det_inc -->
**Lemma (Determinant and inclusion).** For $k\in GL_n(\mathcal O_g)$,

$$
\det(i_n(k))
=
(\det k)\text{ mapped to }K_g^\times
$$

under the unit map induced by $\mathcal O_g\to K_g$.
A ring homomorphism commutes with determinants, so the determinant of $i_n(k)$ is the image of $\det k$ under $\mathcal O_g\to K_g$.

<!-- lean: GlobalTheory.GLp.ParInd.det_red -->
**Lemma (Determinant and reduction).** For $k\in GL_n(\mathcal O_g)$,

$$
\det(r_n(k))
=
(\det k)\text{ reduced modulo }g
$$

under the unit map induced by $\mathcal O_g\to F_g$.
Again reduction is a ring homomorphism, hence it commutes with determinants.

For a complex representation $\pi$ of $GL_n(K_g)$ on a complex vector space $V$, define $\operatorname{Fix}_{K1}(\pi)$ to be the set of vectors $v\in V$ such that $\pi(i_n(k))v=v$ for every $k\in GL_n(\mathcal O_g)$ with $r_n(k)=1$. Equivalently, it is the intersection of the kernels of $\pi(i_n(k))-\mathrm{id}$ over all such $k$.

<!-- lean: GlobalTheory.GLp.ParInd.mem_principalCongruenceFixedVectors_iff -->
**Lemma (Membership in the congruence-fixed space).** Let $\pi$ be a complex representation of $GL_n(K_g)$ on $V$, and let $v\in V$. Then $v\in\operatorname{Fix}_{K1}(\pi)$ if and only if

$$
\pi(i_n(k))v=v
$$

for every $k\in GL_n(\mathcal O_g)$ satisfying $r_n(k)=1$.
This is the definition of $\operatorname{Fix}_{K1}(\pi)$ as an intersection of kernels.

Say that a matrix $P$ has a zero lower-left $a$-block if $P_{i,j}=0$ whenever $j<a\le i$.

<!-- lean: GlobalTheory.GLp.ParInd.exists_par_lift -->
**Lemma (Lifting while preserving a zero lower-left block).** Let $p\in GL_n(F_g)$ have a zero lower-left $a$-block. Then there exists $k\in GL_n(\mathcal O_g)$ such that

$$
r_n(k)=p
\qquad\text{and}\qquad
k_{i,j}=0 \text{ whenever } j<a\le i.
$$

Choose integral representatives of the entries of $p$; because the lower-left entries of $p$ vanish, the representatives can be chosen to vanish there. Let $M$ be the resulting matrix over $\mathcal O_g$. Its reduction is $p$. Since $p$ is invertible, $\det p$ is a unit in $F_g$. If $\det M$ were not a unit in $\mathcal O_g$, then it would lie in the kernel of reduction, so its reduction $\det p$ would be zero, contradicting that it is a unit. Thus $\det M$ is a unit, so $M$ is invertible over $\mathcal O_g$. Taking $k$ to be this invertible matrix gives the required lift and preserves the zero lower-left block.

<!-- lean: GlobalTheory.GLp.ParInd.Eqv -->
**Definition (Block equivariance relation).** Let $V$ and $W$ be complex vector spaces. Let $\pi$ be a complex representation of $GL_{a+b}(K_g)$ on $V$, let $\sigma$ be a complex representation of $GL_a(K_g)$ on $W$, let $\nu_1,\nu_2:K_g^\times\to\mathbb C^\times$ be characters, and let $\Lambda:V\to W$ be complex-linear. The relation $\mathcal E(\pi,\sigma,\nu_1,\nu_2,\Lambda)$ holds if for every $P\in GL_{a+b}(K_g)$, every $P_{\mathrm{tl}}\in GL_a(K_g)$ and $P_{\mathrm{br}}\in GL_b(K_g)$ such that

$$
P_{i,j}=0 \text{ for } j<a\le i,\qquad
(P_{\mathrm{tl}})_{i,j}=\operatorname{ent}_{a+b}(P,i,j),\qquad
(P_{\mathrm{br}})_{i,j}=\operatorname{ent}_{a+b}(P,a+i,a+j),
$$

and every $v\in V$, one has

$$
\Lambda(\pi(P)v)
=
\bigl(\nu_1(\det P_{\mathrm{tl}})\nu_2(\det P_{\mathrm{br}})\bigr)\cdot
\sigma(P_{\mathrm{tl}})(\Lambda v).
$$

<!-- lean: GlobalTheory.GLp.ParInd.eqv_int -->
**Lemma (Equivariance for integral matrices).** Assume $\mathcal E(\pi,\sigma,\nu_1,\nu_2,\Lambda)$. Suppose that for every unit $u\in\mathcal O_g^\times$,

$$
\nu_1(u\text{ in }K_g^\times)=1,
\qquad
\nu_2(u\text{ in }K_g^\times)=\chi(u\bmod g),
$$

where $\chi:F_g^\times\to\mathbb C^\times$ is a character. Let $k\in GL_{a+b}(\mathcal O_g)$ have a zero lower-left $a$-block, let $A\in GL_a(\mathcal O_g)$ and $B\in GL_b(\mathcal O_g)$ be its top-left and bottom-right blocks, and let $v\in V$. Then

$$
\Lambda(\pi(i_{a+b}(k))v)
=
\chi(\det r_b(B))\cdot
\sigma(i_a(A))(\Lambda v).
$$

Apply the block equivariance relation to $P=i_{a+b}(k)$, $P_{\mathrm{tl}}=i_a(A)$, and $P_{\mathrm{br}}=i_b(B)$. The zero lower-left condition is preserved by the inclusion, and the block entries agree by the entrywise description of $i_{a+b}$ and the entry commutation lemma. The determinant formulas for $i_a$ and $i_b$ rewrite the two character values. The first is $1$ by the hypothesis on $\nu_1$. The second is $\chi$ applied to the reduction of $\det B$, which is $\det r_b(B)$ by the determinant-reduction lemma.

<!-- lean: GlobalTheory.GLp.ParInd.map_fix -->
**Lemma (The linear map sends fixed vectors to fixed vectors).** Under the same hypotheses on $\mathcal E(\pi,\sigma,\nu_1,\nu_2,\Lambda)$ and on $\nu_1,\nu_2$, if $v\in\operatorname{Fix}_{K1}(\pi)$, then $\Lambda v\in\operatorname{Fix}_{K1}(\sigma)$.
Let $A\in GL_a(\mathcal O_g)$ satisfy $r_a(A)=1$. Put $k=A\oplus I_b\in GL_{a+b}(\mathcal O_g)$. This $k$ has zero lower-left block, top-left block $A$, and bottom-right block $I_b$. Its reduction is the identity because $r_a(A)=1$ and $I_b$ reduces to $I_b$. Since $v\in\operatorname{Fix}_{K1}(\pi)$, we have $\pi(i_{a+b}(k))v=v$. The integral equivariance formula gives

$$
\Lambda v
=
\chi(\det r_b(I_b))\cdot \sigma(i_a(A))(\Lambda v)
=
\sigma(i_a(A))(\Lambda v),
$$

because $r_b(I_b)=I_b$ and $\chi(1)=1$. Since $A$ was arbitrary with $r_a(A)=1$, this says exactly that $\Lambda v\in\operatorname{Fix}_{K1}(\sigma)$.

For $P\in GL_n(F_g)$, let $\operatorname{Lift}(P)\in GL_n(K_g)$ be a chosen lift, obtained by applying $i_n$ to a chosen integral lift of $P$ under $r_n$. On fixed vectors, chosen lifts are compatible with multiplication: if $v\in\operatorname{Fix}_{K1}(\pi)$, then

$$
\pi(\operatorname{Lift}(P))\pi(\operatorname{Lift}(Q))v
=
\pi(\operatorname{Lift}(PQ))v,
$$

and if $k\in GL_n(\mathcal O_g)$ reduces to $P$, then $\pi(\operatorname{Lift}(P))v=\pi(i_n(k))v$.

<!-- lean: GlobalTheory.GLp.ParInd.eqv_fin -->
**Lemma (Equivariance for residue matrices on fixed vectors).** Assume $\mathcal E(\pi,\sigma,\nu_1,\nu_2,\Lambda)$ and the two character hypotheses on $\nu_1,\nu_2$ as above. Let $p\in GL_{a+b}(F_g)$ have a zero lower-left $a$-block, let $p_{\mathrm{tl}}\in GL_a(F_g)$ and $p_{\mathrm{br}}\in GL_b(F_g)$ be its top-left and bottom-right blocks, and let $v\in\operatorname{Fix}_{K1}(\pi)$. Then

$$
\Lambda(\pi(\operatorname{Lift}(p))v)
=
\chi(\det p_{\mathrm{br}})\cdot
\sigma(\operatorname{Lift}(p_{\mathrm{tl}}))(\Lambda v).
$$

By the lifting lemma, choose $k\in GL_{a+b}(\mathcal O_g)$ with $r_{a+b}(k)=p$ and with zero lower-left block. By the splitting lemma, choose integral top-left and bottom-right blocks $A$ and $B$ of $k$. Their reductions are $p_{\mathrm{tl}}$ and $p_{\mathrm{br}}$, because reduction is entrywise and agrees with $p$ on the corresponding blocks. The integral equivariance formula applies to $k,A,B$. Since $v$ is fixed, replacing the action of $i_{a+b}(k)$ by the chosen lift of $p$ does not change the value. Since $\Lambda v$ is fixed for $\sigma$ by the preceding lemma, replacing the action of $i_a(A)$ by the chosen lift of $p_{\mathrm{tl}}$ also does not change the value. Finally $r_b(B)=p_{\mathrm{br}}$, giving the displayed formula.

For $A\in GL_a(F_g)$ and $B\in GL_b(F_g)$, let $\operatorname{Blk}(A,B)\in GL_{a+b}(F_g)$ be the block diagonal matrix with $A$ in the top-left block and $B$ in the bottom-right block.

<!-- lean: GlobalTheory.GLp.ParInd.blk_val -->
**Lemma (Underlying matrix of a block diagonal group element).** For $A\in GL_a(F_g)$ and $B\in GL_b(F_g)$, the underlying matrix of $\operatorname{Blk}(A,B)$ is $A\oplus B$.
The block diagonal matrix $A\oplus B$ is invertible by the determinant product formula, since $\det A$ and $\det B$ are units in the field $F_g$. The group element $\operatorname{Blk}(A,B)$ is this invertible block diagonal matrix, so its underlying matrix is $A\oplus B$.

<!-- lean: GlobalTheory.GLp.ParInd.InQ -->
**Definition (The congruence subgroup $Q_a$).** For $P\in GL_n(F_g)$, say that $P\in\mathcal Q_a$ if $P$ has a zero lower-left $a$-block and its top-left $a\times a$ block is the identity matrix.

<!-- lean: GlobalTheory.GLp.ParInd.InQ.ent -->
**Lemma (Entries of elements of $Q_a$).** If $P\in GL_{a+b}(F_g)$ lies in $\mathcal Q_a$, then for all $i,j<a$,

$$
\operatorname{ent}_{a+b}(P,i,j)=
\begin{cases}
1,& i=j,\\
0,& i\ne j.
\end{cases}
$$

This is exactly the statement that the top-left $a\times a$ block of $P$ is the identity.

<!-- lean: GlobalTheory.GLp.ParInd.InQ.mul -->
**Lemma ($Q_a$ is closed under multiplication).** If $P,Q\in GL_{a+b}(F_g)$ both lie in $\mathcal Q_a$, then $PQ\in\mathcal Q_a$.
The zero lower-left block is preserved by the product lemma. For $i,j<a$, the top-left entry of $PQ$ is, by the product top-left lemma,

$$
\sum_{r<a}\operatorname{ent}_{a+b}(P,i,r)\operatorname{ent}_{a+b}(Q,r,j).
$$

Using the preceding lemma for $P$ and $Q$, this sum is $\sum_{r<a}\delta_{i,r}\delta_{r,j}=\delta_{i,j}$. Hence the top-left block of $PQ$ is the identity.

<!-- lean: GlobalTheory.GLp.ParInd.InQ.det -->
**Lemma (Determinant of an element of $Q_a$).** Let $P\in GL_{a+b}(F_g)$ lie in $\mathcal Q_a$, and let $P_{\mathrm{br}}\in GL_b(F_g)$ be its bottom-right block. Then

$$
\det P=\det P_{\mathrm{br}}.
$$

The determinant factorization for block upper-triangular matrices applies because $P$ has zero lower-left block. The top-left block is the identity by membership in $\mathcal Q_a$, so the determinant is $1\cdot\det P_{\mathrm{br}}=\det P_{\mathrm{br}}$.

<!-- lean: GlobalTheory.GLp.ParInd.lift_one -->
**Lemma (The chosen lift of the identity acts trivially on fixed vectors).** Let $\pi$ be a complex representation of $GL_n(K_g)$ on $V$, and let $v\in\operatorname{Fix}_{K1}(\pi)$. Then

$$
\pi(\operatorname{Lift}(1))v=v.
$$

The identity in $GL_n(F_g)$ has the identity matrix in $GL_n(\mathcal O_g)$ as an integral lift, and this integral lift reduces to the identity. Since $v$ is fixed by every integral matrix reducing to the identity, the compatibility of chosen lifts on fixed vectors gives $\pi(\operatorname{Lift}(1))v=v$.

For a complex representation $\pi$ of $GL_{a+b}(K_g)$ on $V$ and a character $\chi:F_g^\times\to\mathbb C^\times$, say that $v\in V$ is $(a,b,\chi)$-parallel if:

1. $v\in\operatorname{Fix}_{K1}(\pi)$;
2. for every $U\in GL_{a+b}(F_g)$ with zero lower-left $a$-block, top-left $a\times a$ block $I_a$, and bottom-right $b\times b$ block $I_b$, one has $\pi(\operatorname{Lift}(U))v=v$;
3. for every $B\in GL_b(F_g)$,

$$
\pi(\operatorname{Lift}(\operatorname{Blk}(I_a,B)))v
=
\chi(\det B)\,v.
$$

<!-- lean: GlobalTheory.GLp.ParInd.exists_parVec -->
**Theorem (Existence of a nonzero parallel vector).** Assume $\mathcal E(\pi,\sigma,\nu_1,\nu_2,\Lambda)$ and the two character hypotheses on $\nu_1,\nu_2$:

$$
\nu_1(u\text{ in }K_g^\times)=1,
\qquad
\nu_2(u\text{ in }K_g^\times)=\chi(u\bmod g)
$$

for every $u\in\mathcal O_g^\times$. Let $w\in\operatorname{Fix}_{K1}(\pi)$ satisfy $\Lambda w\ne0$. Then there exists $v\in V$ such that $v$ is $(a,b,\chi)$-parallel and $\Lambda v\ne0$.

Let $\Phi(P)=\chi(\det P)\in\mathbb C^\times$ for $P\in GL_{a+b}(F_g)$. Since $F_g$ is finite, the subgroup $\mathcal Q_a$ is finite and nonempty. Define

$$
v=
\sum_{P\in\mathcal Q_a}\Phi(P)^{-1}\,
\pi(\operatorname{Lift}(P))w.
$$

Each summand lies in $\operatorname{Fix}_{K1}(\pi)$, because $w\in\operatorname{Fix}_{K1}(\pi)$ and $\operatorname{Fix}_{K1}(\pi)$ is stable under the lifted action of $GL_{a+b}(F_g)$; hence $v\in\operatorname{Fix}_{K1}(\pi)$.

For $Q\in\mathcal Q_a$, the lift compatibility on fixed vectors and closure of $\mathcal Q_a$ under multiplication allow the change of variables $P\mapsto QP$ in the sum. Since $\Phi(QP)=\Phi(Q)\Phi(P)$, one obtains

$$
\pi(\operatorname{Lift}(Q))v=\Phi(Q)v.
$$

Now let $U$ have zero lower-left $a$-block, top-left block $I_a$, and bottom-right block $I_b$. Then $U\in\mathcal Q_a$, and the determinant lemma for elements of $\mathcal Q_a$ gives $\det U=\det I_b=1$. Thus $\Phi(U)=1$, so $\pi(\operatorname{Lift}(U))v=v$. This is the second parallel-vector condition.

For $B\in GL_b(F_g)$, put $Q=\operatorname{Blk}(I_a,B)$. Then $Q\in\mathcal Q_a$, and its underlying matrix is $I_a\oplus B$. The determinant is $\det B$, so

$$
\pi(\operatorname{Lift}(Q))v=\Phi(Q)v=\chi(\det B)v.
$$

This is the third parallel-vector condition.

It remains to show $\Lambda v\ne0$. Fix $P\in\mathcal Q_a$, and split $P$ into its top-left block $I_a$ and bottom-right block $P_{\mathrm{br}}$. The residue equivariance lemma gives

$$
\Lambda(\pi(\operatorname{Lift}(P))w)
=
\chi(\det P_{\mathrm{br}})\,
\sigma(\operatorname{Lift}(I_a))(\Lambda w).
$$

By the mapping-fixed-vectors lemma, $\Lambda w\in\operatorname{Fix}_{K1}(\sigma)$, so the lift of the identity acts trivially on $\Lambda w$; hence

$$
\Lambda(\pi(\operatorname{Lift}(P))w)
=
\chi(\det P_{\mathrm{br}})\Lambda w.
$$

The determinant lemma for elements of $\mathcal Q_a$ gives $\det P_{\mathrm{br}}=\det P$, so this equals $\Phi(P)\Lambda w$. Therefore

$$
\Lambda v
=
\sum_{P\in\mathcal Q_a}\Phi(P)^{-1}\Phi(P)\Lambda w
=
|\mathcal Q_a|\,\Lambda w.
$$

Since $\mathcal Q_a$ is nonempty and $\mathbb C$ has characteristic zero, $|\mathcal Q_a|\ne0$. Because $\Lambda w\ne0$, we conclude $\Lambda v\ne0$. Thus $v$ is the required parallel vector.
