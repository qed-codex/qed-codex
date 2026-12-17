---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/IsOpenStabOfMemNhds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This development has two parts. First, for a cut $r$ in the matrix indices, it constructs square-zero matrices supported on the cross-block $i<r\le j$; adding such a matrix to the identity gives a unipotent unit. It also records the inverse-transpose automorphism of general linear groups and the operation of twisting a complex representation by a character. The main theorem is the stabilizer-openness criterion: for a representation of a topological group on a complex vector space, if the stabilizer of a vector is a neighborhood of the identity, then that stabilizer is open.

<!-- lean: GlobalTheory.CuspRep.BlockIx -->
**Definition 1 (Cross-block index set).** For natural numbers $a$ and $r$, let $B_{a,r}$ be the set of pairs $(i,j)$ with $i,j\in\{0,\ldots,a-1\}$ and $i<r\le j$. Equivalently, $B_{a,r}$ is the set of positions crossing the cut at $r$: rows $i<r$ and columns $j\ge r$.

<!-- lean: GlobalTheory.CuspRep.nilM -->
**Definition 2 (Cross-block matrix).** Let $R$ be a commutative ring and let $c:B_{a,r}\to R$. Define the $a\times a$ matrix $M_c$ over $R$ by $(M_c)_{ij}=c(i,j)$ when $i<r\le j$, and $(M_c)_{ij}=0$ otherwise.

<!-- lean: GlobalTheory.CuspRep.nilM_mul_self -->
**Lemma 1.** For every $c:B_{a,r}\to R$, one has $M_c^2=0$.

*Proof.* The $(i,j)$-entry of $M_c^2$ is the sum over $k$ of $(M_c)_{ik}(M_c)_{kj}$. The first factor is nonzero only if $i<r\le k$, while the second is nonzero only if $k<r\le j$. These two conditions cannot both hold, so every summand is zero. Hence $M_c^2=0$. $\square$

<!-- lean: GlobalTheory.CuspRep.nilM_mul -->
**Lemma 2.** For every $c,d:B_{a,r}\to R$, one has $M_cM_d=0$.

*Proof.* The $(i,j)$-entry of $M_cM_d$ is the sum over $k$ of $(M_c)_{ik}(M_d)_{kj}$. The first factor is nonzero only if $i<r\le k$, and the second is nonzero only if $k<r\le j$. No $k$ satisfies both inequalities, so every summand is zero. Thus $M_cM_d=0$. $\square$

<!-- lean: GlobalTheory.CuspRep.unip -->
**Definition 3 (Unipotent matrix).** Let $GL_a(R)$ be the group of units of the matrix ring $\operatorname{Mat}_{a\times a}(R)$. For $u:B_{a,r}\to R$, define $U_u=I+M_u\in GL_a(R)$. Its inverse is $I-M_u$.

*Proof.* By Lemma 1, $M_u^2=0$. Therefore

$$
(I+M_u)(I-M_u)=I-M_u^2=I
$$

and

$$
(I-M_u)(I+M_u)=I-M_u^2=I.
$$

Thus $I+M_u$ is a unit with inverse $I-M_u$. $\square$

<!-- lean: GlobalTheory.CuspRep.invT -->
**Definition 4 (Inverse-transpose homomorphism).** For each natural $a$ and commutative ring $R$, define $\iota_{a,R}:GL_a(R)\to GL_a(R)$ by $\iota_{a,R}(x)=(x^{-1})^T$. This is the group homomorphism underlying the inverse-transpose automorphism.

*Proof.* For $x,y\in GL_a(R)$,

$$
\iota_{a,R}(xy)=((xy)^{-1})^T=(y^{-1}x^{-1})^T=(x^{-1})^T(y^{-1})^T=\iota_{a,R}(x)\iota_{a,R}(y),
$$

using that both inversion and transposition reverse the order of multiplication. Also $\iota_{a,R}(1)=1$. Hence $\iota_{a,R}$ is a group homomorphism. $\square$

<!-- lean: GlobalTheory.CuspRep.twRep -->
**Definition 5 (Character twist of a representation).** Let $G$ be a group, let $V$ be a complex vector space, let $\rho:G\to\operatorname{End}_{\mathbb C}(V)$ be a representation, and let $\chi:G\to\mathbb{C}^\times$ be a character. Define $\rho_\chi(g)=\chi(g)\rho(g)$ for $g\in G$, where the scalar $\chi(g)$ multiplies the linear endomorphism $\rho(g)$.

*Proof.* For $g,h\in G$ and $w\in V$,

$$
\rho_\chi(gh)w=\chi(gh)\rho(gh)w=\chi(g)\chi(h)\rho(g)\rho(h)w.
$$

Since complex scalars commute with all linear maps, this equals

$$
\chi(g)\rho(g)\bigl(\chi(h)\rho(h)w\bigr)=\rho_\chi(g)\rho_\chi(h)w.
$$

Also, if $e_G$ is the identity of $G$, then

$$
\rho_\chi(e_G)w=\chi(e_G)\rho(e_G)w=w.
$$

Thus $\rho_\chi$ is a representation. $\square$

<!-- lean: GlobalTheory.CuspRep.isOpen_stab_of_mem_nhds -->
**Theorem 1 (Stabilizer openness criterion).** Let $H$ be a topological group, let $W$ be a complex vector space, and let $\sigma:H\to\operatorname{End}_{\mathbb C}(W)$ be a representation. Fix $v\in W$ and set $S=\{h\in H:\sigma(h)v=v\}$. If $S$ is a neighborhood of the identity in $H$, then $S$ is open.

*Proof.* The set $S$ is a subgroup. It contains the identity $e$. If $h_1,h_2\in S$, then

$$
\sigma(h_1h_2)v=\sigma(h_1)\sigma(h_2)v=v,
$$

so $h_1h_2\in S$. If $h\in S$, then

$$
v=\sigma(h^{-1}h)v=\sigma(h^{-1})\sigma(h)v=\sigma(h^{-1})v,
$$

so $h^{-1}\in S$.

Suppose $S$ is a neighborhood of $e$. For $s\in S$, the left translation $L_s(x)=sx$ is a homeomorphism of $H$, using the topological group structure. Since $s\in S$ and $S$ is a subgroup, $L_s(S)=sS=S$. Therefore $S=L_s(S)$ is a neighborhood of $s$. As $s\in S$ was arbitrary, $S$ is open. $\square$
