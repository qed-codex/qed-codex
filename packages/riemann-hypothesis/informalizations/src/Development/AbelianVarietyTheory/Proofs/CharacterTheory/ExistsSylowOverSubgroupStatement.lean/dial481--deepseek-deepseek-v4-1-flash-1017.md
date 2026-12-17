---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsSylowOverSubgroupStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The main result is a Sylow existence theorem over an arbitrary subgroup. For a finite group $G$, a subgroup $C\le G$, and a prime $p$, it produces a subgroup $H$ containing $C$ such that $H$ normalizes $C$, every element of $H$ has a $p$-power in $C$, and $H$ has index prime to $p$ in the normalizer of $C$. Equivalently, $H/C$ is a Sylow $p$-subgroup of $\operatorname{Norm}_G(C)/C$. The central idea is to pass to that quotient, choose a Sylow $p$-subgroup there, and take its preimage in the normalizer.

**Notation.** For subgroups $A\le B$, write $[B:A]$ for the index of $A$ in $B$, i.e. the number of left cosets. For a subgroup $C\le G$, define

$$
\operatorname{Norm}_G(C)=\{\,g\in G : g c g^{-1}\in C \text{ for every } c\in C\,\}.
$$

Since $G$ is finite, this is the usual normalizer: the one-sided inclusion $g C g^{-1}\subseteq C$ is an equality, and $C$ is normal in $\operatorname{Norm}_G(C)$.

*Lemma (Sylow existence).* If $Q$ is a finite group and $p$ is prime, then $Q$ contains a $p$-subgroup $P$, meaning a subgroup in which every element has order a power of $p$, such that $p\nmid[Q:P]$.

<!-- lean: GlobalTheory.T.exists_subgroup_ge_normalizing_not_dvd_relIndex -->
**Theorem.** Let $G$ be a finite group, let $C\le G$, and let $p$ be prime. Then there exists a subgroup $H\le G$ such that:

1. $C\le H$;
2. $h c h^{-1}\in C$ for all $h\in H$ and $c\in C$;
3. for every $h\in H$ there is an integer $k\ge 0$ with $h^{p^k}\in C$;
4. for every subgroup $M\le G$ satisfying

$$
g\in M \iff \bigl(\forall c\in C,\; g c g^{-1}\in C\bigr) \quad\text{for all }g\in G,
$$

one has $p\nmid[M:H]$. Here $[M:H]$ is the ordinary relative index, which is defined because the preceding conditions force $H\le M$.

**Proof.** Let $Q=\operatorname{Norm}_G(C)/C$. Finiteness of $G$ makes $Q$ finite, and $C$ is normal in $\operatorname{Norm}_G(C)$, so $Q$ is a group. By the Sylow lemma, choose a $p$-subgroup $P\le Q$ with $p\nmid[Q:P]$. Let $\pi:\operatorname{Norm}_G(C)\to Q$ be the quotient map and set $H=\pi^{-1}(P)$.

Since $\pi(C)$ is the identity subgroup, which lies in $P$, we have $C\le H$. Also $H\le\operatorname{Norm}_G(C)$, so every $h\in H$ normalizes $C$, proving property 2. For $h\in H$, the coset $hC=\pi(h)$ lies in $P$. Because $P$ is a $p$-group, some power $(hC)^{p^k}$ is the identity of $Q$, which means $h^{p^k}\in C$; this gives property 3.

Finally, if $M\le G$ satisfies the membership condition in property 4, then that condition says exactly $M=\operatorname{Norm}_G(C)$. Hence $H\le M$ and

$$
[M:H]=[\operatorname{Norm}_G(C):H]=[Q:P].
$$

The last index is not divisible by $p$ by the choice of $P$, so $p\nmid[M:H]$. This proves property 4.
