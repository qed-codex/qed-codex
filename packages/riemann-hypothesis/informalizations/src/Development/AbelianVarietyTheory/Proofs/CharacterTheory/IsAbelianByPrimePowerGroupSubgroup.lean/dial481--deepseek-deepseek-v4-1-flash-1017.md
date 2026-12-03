---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsAbelianByPrimePowerGroupSubgroup.lean"
declarations: ["GlobalTheory.BI.AbByP.subgroup"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "356541410241d1dfde4a70634b2c15f08cec7d81848876c3ef3f230d96506b1a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module lies in the namespace `GlobalTheory.BI`, and the single declaration has the full absolute name `GlobalTheory.BI.AbByP.subgroup`. No ambient variables, assumptions, or notation are introduced once for all. The only type variable occurring in the theorem is `G`, and it is fixed to `Type` rather than to an arbitrary universe. The theorem quantifies an explicit type `G` with an implicit group structure, an explicit subgroup `T` of `G`, and an explicit hypothesis that the property `GlobalTheory.BI.AbByP` holds for `G`. The conclusion is that `GlobalTheory.BI.AbByP` holds for `T`, where `T` is regarded as a group via its subgroup structure. No noncomputable definitions are introduced. The property `GlobalTheory.BI.AbByP` itself is the one defined in the reference material.

## D1. `GlobalTheory.BI.AbByP.subgroup`

For every type `G` in `Type` equipped with a group structure, for every subgroup `T` of `G`, if the property `GlobalTheory.BI.AbByP` holds for `G`, then the property `GlobalTheory.BI.AbByP` holds for the group `T` of elements of the subgroup, with the group operation inherited from `G`.

The proof proceeds as follows. It first introduces `G`, its group structure, the subgroup `T`, and the hypothesis that `G` has the property `GlobalTheory.BI.AbByP`. It unfolds the definition of `GlobalTheory.BI.AbByP` both in the hypothesis and in the goal. From the hypothesis for `G` it obtains a natural number `p`, a proof that `p` is prime, a subgroup `A` of `G`, a proof that `A` is normal in `G`, a proof that any two elements of `A` commute, and a power condition: every element `g` of `G` has some natural number `k` such that `g` raised to the natural number `p^k` lies in `A`.

To prove the same property for `T`, the proof uses the same prime `p` and takes as the required subgroup of `T` the subgroup consisting of those elements of `T` whose underlying element of `G` lies in `A`; this is the restriction of `A` to `T`, i.e. the subgroup `A` intersected with `T`, viewed as a subgroup of `T`. Its normality in `T` follows from the normality of `A` in `G` by `Subgroup.normal_subgroupOf`.

For commutativity, let `a` and `b` be elements of this restricted subgroup. Their underlying elements in `G` both lie in `A`, so they commute in `G` by the commutativity of `A`. Applying subtype extensionality, this equality in `G` gives equality of `a` and `b` in `T`. Thus the restricted subgroup is commutative.

For the power condition, let `g` be an element of `T`. Apply the power condition for `G` to the underlying element of `g` in `G`. This gives a natural number `k` such that the corresponding power of `g` lies in `A`. Since `g` lies in the subgroup `T`, that same power also lies in `T`. Therefore, as an element of `T`, it lies in the restricted subgroup. The membership conversion uses `Subgroup.mem_subgroupOf`.

Combining these witnesses gives the existential statement required for `GlobalTheory.BI.AbByP` for `T`. The proof uses, in order, the unfolding of `GlobalTheory.BI.AbByP`, the existential witnesses from the hypothesis for `G`, the subgroup restriction construction, `Subgroup.normal_subgroupOf` for normality, `Subtype.ext` for commutativity, and `Subgroup.mem_subgroupOf` for the power membership condition.
