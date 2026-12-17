---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsAbelianByPrimePowerNotDvdCardFixedByStatement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $K$ be a group. Say that $K$ has the abelian-by-prime-power property if there exist a prime $q$, a normal abelian subgroup $A$ of $K$, and for every element $k\in K$ a natural number $n$ such that $k^{q^n}\in A$.

For a group $L$ acting on a set $S$ and an element $y\in L$, let $\operatorname{Fix}_S(y)$ denote the set of points $s\in S$ satisfying $y\cdot s=s$. The theorem below concerns the left action of $G$ on the left coset space $G/H$ by left multiplication, so that $x$ sends a coset $C$ to $xC$.

<!-- lean: GlobalTheory.T.exists_abelianByPrimePower_not_dvd_card_fixedBy -->
**Theorem.** Let $G$ be a finite group, let $x\in G$, and let $p$ be a prime. Then there exists a subgroup $H\le G$ such that $H$ has the abelian-by-prime-power property and $p\nmid \lvert \operatorname{Fix}_{G/H}(x)\rvert$.

**Proof.** This is an immediate application of the existence theorem already established in the development, whose hypotheses and conclusion are exactly those stated above. Applying that theorem to the finite group $G$, the element $x$, and the prime $p$ gives the required subgroup $H$. The finiteness of $G$ ensures that the coset space $G/H$ and its fixed-point set are finite, so their cardinalities are defined; the primality of $p$ is precisely the hypothesis needed for the divisibility conclusion.
