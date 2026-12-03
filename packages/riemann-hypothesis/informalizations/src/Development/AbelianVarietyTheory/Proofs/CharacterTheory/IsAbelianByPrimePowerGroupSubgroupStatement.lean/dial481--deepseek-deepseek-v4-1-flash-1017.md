---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsAbelianByPrimePowerGroupSubgroupStatement.lean"
declarations: ["GlobalTheory.T.isAbelianByPrimePowerGroup_subgroup"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "51ce57c7b571b5822e5fa1d920ed50181405e0ee88aae1cb8907fdb4f780d4cd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`, so the unqualified predicate name `AbByP` used in the declaration refers to `GlobalTheory.BI.AbByP`. The single theorem is placed in the namespace `GlobalTheory.T`.

There are no ambient variables, hypotheses, notations, or definitions introduced before the theorem. The type `G` in the theorem is a type in `Type` (the ordinary universe, not an arbitrary universe). The subgroup `T` is a subgroup of `G`, and the subtype `↥T` is also a type in `Type`. A `maxHeartbeats` option of 1,000,000 is set for the theorem’s elaboration; this has no mathematical content.

## D1. `GlobalTheory.T.isAbelianByPrimePowerGroup_subgroup`

For every type $G$ in `Type`, every group structure on $G$, and every subgroup $T$ of $G$, if `GlobalTheory.BI.AbByP G` holds, then `GlobalTheory.BI.AbByP ↥T` holds. Here $↥T$ is the subtype of elements of $G$ lying in $T$, equipped with the group structure inherited from $G$. The group structure on $G$ is an instance-implicit parameter; the type $G$, the subgroup $T$, and the hypothesis `GlobalTheory.BI.AbByP G` are explicit parameters. There are no other hypotheses.

The proof is a direct application of the earlier theorem `GlobalTheory.BI.AbByP.subgroup`, which states exactly that for any group $G$ and subgroup $T$, `GlobalTheory.BI.AbByP G` implies `GlobalTheory.BI.AbByP ↥T`. The proof introduces the group, the subgroup, and the given hypothesis, then applies that subgroup theorem. The alternative `exact` and `apply` branches in the source are different ways of expressing the same direct application; no other earlier declarations are used.
