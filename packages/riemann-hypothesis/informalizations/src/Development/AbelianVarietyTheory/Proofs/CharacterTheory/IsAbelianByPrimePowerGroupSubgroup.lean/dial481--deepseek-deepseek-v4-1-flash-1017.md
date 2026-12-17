---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsAbelianByPrimePowerGroupSubgroup.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

A group $H$ is said to have the **abelian-by-prime-power property** if there exist a prime $p$ and a normal abelian subgroup $A \le H$ such that every element of $H$ has some $p$-power lying in $A$: for every $h \in H$, there is a nonnegative integer $k$ with $h^{p^k} \in A$.

The main result is that this property passes to every subgroup: if $G$ has the abelian-by-prime-power property and $T \le G$, then $T$, with its inherited group structure, also has the abelian-by-prime-power property. The central idea is to intersect a witnessing normal abelian subgroup of $G$ with $T$; the power condition for elements of $T$ is inherited because powers of elements of $T$ remain in $T$.

*Lemma.* Let $G$ be a group, let $T \le G$, and let $A \trianglelefteq G$ be an abelian normal subgroup. Define

$$
A_T = \{t \in T : t \in A\},
$$

viewing elements of $T$ as elements of $G$. Then $A_T$ is an abelian normal subgroup of $T$.

*Proof.* Since both $A$ and $T$ are subgroups of $G$, their intersection $A_T = A \cap T$ is a subgroup of $T$. It is abelian because it is contained in the abelian subgroup $A$. For normality in $T$, let $t \in T$ and $a \in A_T$. Then $tat^{-1} \in T$ because $T$ is a subgroup, and $tat^{-1} \in A$ because $A$ is normal in $G$. Hence $tat^{-1} \in A_T$. Thus $A_T$ is normal in $T$. $\square$

<!-- lean: GlobalTheory.BI.AbByP.subgroup -->
**Theorem.** Let $G$ be a group and let $T \le G$. If $G$ has the abelian-by-prime-power property, then $T$ has the abelian-by-prime-power property.

*Proof.* Let $p$ be a prime and let $A \trianglelefteq G$ be a normal abelian subgroup witnessing the property for $G$. By the lemma, $A_T = A \cap T$ is an abelian normal subgroup of $T$. Now take any $t \in T$. Since $t \in G$, the defining property of $A$ gives some nonnegative integer $k$ such that $t^{p^k} \in A$. Because $T$ is a subgroup, $t^{p^k} \in T$. Therefore $t^{p^k} \in A \cap T = A_T$. Thus $p$ and $A_T$ witness the abelian-by-prime-power property for $T$. $\square$
