---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/ImportsBis.lean"
declarations: ["GlobalTheory.IntegralOpen.isOpen_integral"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "853218a859353976bdfffc4a04b34657f48ca440c505a2ef397b093b6f3e93b7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `GlobalTheory.IntegralOpen` and opens the namespaces `IsDedekindDomain` and `NumberField`. There are no global variables, no notation declarations, and no definitions in the module. The only declaration is a theorem.

For D1, the parameter $F$ is a type in `Type` (not a universe-polymorphic type), equipped with a field structure and a number field structure, in that order. Thus $F$ is a number field for the purposes of this theorem. No noncomputability assumptions are involved.

For $v : \operatorname{HeightOneSpectrum}(\operatorname{RingOfIntegers} F)$, we write

$$
F_v = \operatorname{HeightOneSpectrum.adicCompletion} F v
$$

for the adic completion at $v$, and

$$
\mathcal O_v = \operatorname{HeightOneSpectrum.adicCompletionIntegers} F v \subseteq F_v
$$

for the corresponding adic completion integers, viewed as a subset of $F_v$. The finite adele ring is

$$
\mathbb A_{F,f} = \operatorname{FiniteAdeleRing}(\operatorname{RingOfIntegers} F, F).
$$

It has its restricted product topology, and there is a canonical component map from $\mathbb A_{F,f}$ to the dependent product of the $F_v$. For $a \in \mathbb A_{F,f}$, we write $a_v$ for the $v$-component of its image in $F_v$.

## D1. `GlobalTheory.IntegralOpen.isOpen_integral`

Let $F$ be a type in `Type` with `[Field F]` and `[NumberField F]`. Then the subset of the finite adele ring

$$
\mathbb A_{F,f}
=
\operatorname{FiniteAdeleRing}(\operatorname{RingOfIntegers} F, F)
$$

defined by

$$
S
=
\left\{
a \in \mathbb A_{F,f}
\;\middle|\;
\forall v : \operatorname{HeightOneSpectrum}(\operatorname{RingOfIntegers} F),\ 
a_v \in \operatorname{HeightOneSpectrum.adicCompletionIntegers} F v
\right\}
$$

is open in the restricted product topology on $\mathbb A_{F,f}$.

The proof applies the restricted-product openness criterion
`RestrictedProduct.isOpen_forall_mem`. It uses index type

$$
\operatorname{HeightOneSpectrum}(\operatorname{RingOfIntegers} F),
$$

factor types

$$
R_v = \operatorname{HeightOneSpectrum.adicCompletion} F v,
$$

and subsets

$$
A_v = \operatorname{HeightOneSpectrum.adicCompletionIntegers} F v \subseteq R_v.
$$

For each $v$, the set $A_v$ is open in $R_v$; this is supplied by
`Valued.isOpen_valuationSubring`, applied to the valuation subring of the adic completion. The restricted-product criterion then states that the set of restricted-product elements all of whose components lie in the corresponding open subsets $A_v$ is open. This set is exactly $S$, so the theorem follows.
