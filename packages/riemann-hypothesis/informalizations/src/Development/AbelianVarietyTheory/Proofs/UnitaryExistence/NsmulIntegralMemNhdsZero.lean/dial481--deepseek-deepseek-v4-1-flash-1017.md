---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/NsmulIntegralMemNhdsZero.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $F$ be a number field, $A_F$ its finite adele ring, and for each height-one prime $v$ of the ring of integers let $F_v$ be the corresponding completion and $O_v\subset F_v$ the adic completion integers, equivalently the valuation ring of the $v$-adic valuation. The finite adele ring is the restricted product of the $F_v$ with distinguished open subgroups $O_v$. Let

$$
I=\{a\in A_F : a_v\in O_v \text{ for every }v\}
$$

be the set of integral finite adeles. The two main results are that $I$ is open in $A_F$, and that for every positive integer $M$, the set of all natural scalar multiples $M a$ with $a\in I$ is a neighborhood of zero. The central idea is that each $O_v$ is open in $F_v$, so the restricted-product topology makes the simultaneous integrality condition open; for the second result, one inverts $M$ inside $F$, embeds the inverse into $A_F$, and takes the preimage of $I$ under multiplication by this inverse.

<!-- lean: GlobalTheory.IntegralNeighbourhoodZero.isOpen_integral -->
**Theorem 1.** Let $F$ be a field which is a number field. With the notation above, the set $I$ of integral finite adeles is open in $A_F$.

*Proof.* For each height-one prime $v$, the $v$-adic valuation on $F_v$ is nontrivial, and $O_v$ is its valuation ring; the valuation ring of a nontrivially valued field is open in the valuation topology. The restricted-product openness criterion says that in a restricted product with distinguished open subgroups, the set of elements whose component at every index lies in a prescribed open subset is open provided the prescribed subset equals the distinguished subgroup for all but finitely many indices. Applying this criterion with the prescribed open subset $O_v$ for every $v$, which is exactly the distinguished subgroup at every index, shows that the set of restricted-product elements all of whose components lie in $O_v$ is open. This set is precisely $I$. Hence $I$ is open. $\square$

<!-- lean: GlobalTheory.IntegralNeighbourhoodZero.nsmul_integral_mem_nhds_zero -->
**Theorem 2.** Let $F$ be a field which is a number field, and let $M$ be a positive integer. Then the set

$$
S_M=\{\,c\in A_F : \exists a\in I \text{ such that } c=M\cdot a\,\},
$$

where $M\cdot a$ denotes the natural scalar multiple of $a$, is a neighborhood of zero in $A_F$.

*Proof.* Since $F$ is a number field, it has characteristic zero, so the positive integer $M$ is nonzero in $F$. Because $F$ is a field, $M$ is invertible in $F$; let $m$ be the image of $M^{-1}$ under the diagonal embedding $F\to A_F$, and let $\overline{M}$ be the image of $M$ in $A_F$. The embedding is a ring homomorphism, so $\overline{M}m=1$.

Define

$$
U=\{\,c\in A_F : mc\in I\,\}.
$$

Multiplication by the fixed element $m$ is continuous in the topological ring $A_F$. Since $I$ is open by Theorem 1, its preimage $U$ under the continuous map $c\mapsto mc$ is open. Moreover $0\in U$, because $m\cdot 0=0$ and $0\in I$. Thus $U$ is an open neighborhood of zero.

Now take $c\in U$, and set $a=mc$. By the definition of $U$, we have $a\in I$. Using $\overline{M}m=1$, we compute

$$
c=1\cdot c=(\overline{M}m)c=\overline{M}(mc)=\overline{M}a=M\cdot a.
$$

Therefore $c\in S_M$. Hence $U\subseteq S_M$, so $S_M$ contains the open neighborhood $U$ of zero. Thus $S_M$ is a neighborhood of zero. $\square$
