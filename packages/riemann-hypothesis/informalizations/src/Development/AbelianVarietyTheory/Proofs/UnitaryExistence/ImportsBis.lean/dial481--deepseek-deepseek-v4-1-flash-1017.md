---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/ImportsBis.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that the integral finite adeles form an open subset of the finite adele ring of a number field. The central idea is that the finite adele ring is the restricted product of the local completions with respect to the local integer rings, and each of those local integer rings is open in its local field.

Let $F$ be a number field. For each height-one prime $v$ of the ring of integers $\mathcal O_F$ — equivalently, each finite place of $F$ — let $F_v$ be the $v$-adic completion and let $\mathcal O_v$ be the corresponding adic completion of the integers, that is, the valuation ring of $F_v$. The finite adele ring $\mathbb A_F^{\mathrm{fin}}$ is the restricted product of the local fields $F_v$ with respect to the local integer rings $\mathcal O_v$: its elements are tuples $(a_v)_v$ with $a_v\in F_v$ and $a_v\in\mathcal O_v$ for all but finitely many $v$, equipped with the restricted-product topology.

<!-- lean: GlobalTheory.IntegralOpen.isOpen_integral -->
**Theorem 1 (Openness of the integral finite adeles).** In the finite adele ring of a number field $F$, the set of integral finite adeles
$$ \mathbb A_{F,\mathrm{int}}^{\mathrm{fin}} = \{\, a\in\mathbb A_F^{\mathrm{fin}} : a_v\in\mathcal O_v \text{ for every height-one prime } v \,\} $$
is open.

**Proof.** For each height-one prime $v$, the local integer ring $\mathcal O_v$ is the valuation subring of the nonarchimedean local field $F_v$, hence is open in $F_v$. By the definition of the restricted-product topology, a product of open subsets of the local fields is open whenever the chosen subset equals the distinguished local integer ring in all but finitely many coordinates. Choosing $\mathcal O_v$ as the open subset in every coordinate satisfies this condition vacuously, so $\prod_v \mathcal O_v$ is open in $\mathbb A_F^{\mathrm{fin}}$. This product is precisely the set of restricted tuples all of whose components lie in $\mathcal O_v$, namely the integral finite adeles. Therefore the integral finite adeles are open. The number-field assumption supplies the ring of integers and its height-one primes, while the local openness statement uses the nonarchimedean local field structure of each completion. $\square$
