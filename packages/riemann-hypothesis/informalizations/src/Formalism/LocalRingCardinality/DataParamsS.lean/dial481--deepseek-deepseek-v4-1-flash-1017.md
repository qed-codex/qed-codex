---
module: "src/Formalism/LocalRingCardinality/DataParamsS.lean"
declarations: ["Formalism.BasicNotions.SizeData₂.hsSq", "Formalism.BasicNotions.SizeData₂.hsDiag"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "dcd6b42cacf1048e2932843dfe57429db331d06add294d6cfa0de2dcccdeb9e9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in a `noncomputable` section. It opens the namespace `Formalism.BasicNotions.SizeData₂` and introduces no local notation, variables, instances, or hypotheses of its own.

Both declarations depend on an ambient object `D` of type `Formalism.BasicNotions.D7`; the type `Formalism.BasicNotions.D7` lies in `Type 1`. The associated type `Formalism.BasicNotions.SizeData₂ D` lies in `Type`. The word type `D.what₂.Word` is the `Word` field of the `Rows.Data` object `D.what₂`, and is a `Type`. The results are real numbers.

No additional assumptions are imposed beyond being able to form `Formalism.BasicNotions.SizeData₂ D` and to choose elements of `D.what₂.Word`.

## D1. `Formalism.BasicNotions.SizeData₂.hsSq`

This definition has the following parameters, in order:

1. An implicit parameter `D` of type `Formalism.BasicNotions.D7`.
2. An explicit parameter `_L` of type `Formalism.BasicNotions.SizeData₂ D`. This parameter is not used in the definition.
3. An explicit parameter `u` of type `D.what₂.Word`.
4. An explicit parameter `u'` of type `D.what₂.Word`.

It returns a real number. For every such `D`, `_L`, `u`, and `u'`, the value of
`Formalism.BasicNotions.SizeData₂.hsSq _L u u'` is defined to be exactly
`Formalism.MainNotions.S.hsSqD D u u'`.

Thus the definition is a direct alias for `Formalism.MainNotions.S.hsSqD`, with the size-data parameter `_L` ignored. There is no proof component; the defining expression is the right-hand side just stated.

## D2. `Formalism.BasicNotions.SizeData₂.hsDiag`

This definition has the following parameters, in order:

1. An implicit parameter `D` of type `Formalism.BasicNotions.D7`.
2. An explicit parameter `_L` of type `Formalism.BasicNotions.SizeData₂ D`. This parameter is not used in the definition.
3. An explicit parameter `u` of type `D.what₂.Word`.

It returns a real number. For every such `D`, `_L`, and `u`, the value of
`Formalism.BasicNotions.SizeData₂.hsDiag _L u` is defined to be exactly
`Formalism.MainNotions.S.hsDiagD D u`.

Thus the definition is a direct alias for `Formalism.MainNotions.S.hsDiagD`, with the size-data parameter `_L` ignored. There is no proof component; the defining expression is the right-hand side just stated.
