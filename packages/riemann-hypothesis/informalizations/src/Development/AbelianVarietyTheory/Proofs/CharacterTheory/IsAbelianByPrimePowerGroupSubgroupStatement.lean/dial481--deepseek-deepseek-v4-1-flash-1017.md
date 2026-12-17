---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsAbelianByPrimePowerGroupSubgroupStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that the property of being abelian by a prime power passes to arbitrary subgroups. The central idea is simple: if a group has a normal abelian subgroup whose cosets carry only prime-power order behavior, then intersecting that subgroup with a given subgroup produces the required normal abelian subgroup inside the subgroup.

A group $H$ is abelian-by-prime-power if there exist a prime $q$ and a normal subgroup $N$ of $H$ such that $N$ is abelian and

$$
\forall h\in H,\ \exists m\in\mathbb N,\quad h^{q^m}\in N.
$$

Thus the prime $q$ is fixed, while the exponent $m$ may depend on the element $h$.

<!-- lean: GlobalTheory.T.isAbelianByPrimePowerGroup_subgroup -->
**Theorem.** Let $G$ be a group and let $T$ be a subgroup of $G$. If $G$ is abelian-by-prime-power, then $T$, with the group operation inherited from $G$, is abelian-by-prime-power.

**Proof.** Suppose $p$ is a prime and $A$ is a normal abelian subgroup of $G$ witnessing that $G$ is abelian-by-prime-power. Thus every element of $G$ has some $p^k$-th power in $A$. Let

$$
B=A\cap T.
$$

Then $B$ is a subgroup of $T$.

First, $B$ is normal in $T$. Indeed, take $t\in T$ and $b\in B$. Since $b\in A$ and $A$ is normal in $G$, while $t\in T\subseteq G$, we have $tbt^{-1}\in A$. Also $t,b\in T$, and $T$ is a subgroup, so $tbt^{-1}\in T$. Hence $tbt^{-1}\in A\cap T=B$.

Second, $B$ is abelian. If $x,y\in B$, then $x,y\in A$, and since $A$ is abelian, $xy=yx$.

Finally, let $t\in T$. Since $t\in G$, the defining property of $G$ gives some $k\in\mathbb N$ such that $t^{p^k}\in A$. Because $t\in T$ and $T$ is a subgroup, $t^{p^k}\in T$. Therefore $t^{p^k}\in A\cap T=B$.

Thus the same prime $p$ and the normal abelian subgroup $B$ of $T$ witness that $T$ is abelian-by-prime-power. This proves the theorem.
