---
module: "src/Formalism/DirichletDensity/HostDensityArith.lean"
declarations: ["Formalism.HF.Final.quadDiscr", "Formalism.HF.Final.mqDiscr", "Formalism.HF.Final.hostDiscr", "Formalism.HF.Final.apLogDensity", "Formalism.HF.Final.logToDir", "Formalism.HF.Final.hostDensityArith", "Formalism.HF.Final.hostDensity"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5ac813508b1afbe13acbf37214abd2aac1e612471f8214b0d9610b7b017c90e3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

This module is contained in the namespace `Formalism.HF.Final`. It introduces no ambient variables, assumptions, notation, definitions, structures, classes, or instances. Every declaration listed is a theorem whose type is a closed proposition from the earlier namespace `Formalism.HF` or related namespaces. There are no explicit or implicit parameters in any of the seven declarations, and no declaration requires a universe parameter or a type lying in `Type`. The module is entirely noncomputational in the sense that all declarations are proofs of propositions.

## D1. `Formalism.HF.Final.quadDiscr`

Statement: the proposition `Formalism.HF.QuadDiscr` holds. There are no hypotheses or parameters.

Proof: this is obtained directly from the earlier theorem `Formalism.HF.quadDiscr`, which has exactly the type `Formalism.HF.QuadDiscr`. No further argument is used.

## D2. `Formalism.HF.Final.mqDiscr`

Statement: the proposition `Formalism.HF.MQDiscr` holds. There are no hypotheses or parameters.

Proof: apply the earlier theorem `Formalism.HF.mqDiscr_of` to D1, `Formalism.HF.Final.quadDiscr`. Since `Formalism.HF.mqDiscr_of` takes a proof of `Formalism.HF.QuadDiscr` and returns a proof of `Formalism.HF.MQDiscr`, this yields the required conclusion.

## D3. `Formalism.HF.Final.hostDiscr`

Statement: the proposition `Formalism.HF.HostDiscr` holds. There are no hypotheses or parameters.

Proof: apply the earlier theorem `Formalism.HF.hostDiscr_of` to D2, `Formalism.HF.Final.mqDiscr`. Since `Formalism.HF.hostDiscr_of` takes a proof of `Formalism.HF.MQDiscr` and returns a proof of `Formalism.HF.HostDiscr`, this yields the required conclusion.

## D4. `Formalism.HF.Final.apLogDensity`

Statement: the proposition `Formalism.HF.APLogDensity` holds. There are no hypotheses or parameters.

Proof: this is obtained directly from the earlier theorem `Formalism.HF.apLogDensity`, which has exactly the type `Formalism.HF.APLogDensity`.

## D5. `Formalism.HF.Final.logToDir`

Statement: the proposition `Formalism.HF.LogToDir` holds. There are no hypotheses or parameters.

Proof: this is obtained directly from the earlier theorem `Formalism.HF.logToDir`, which has exactly the type `Formalism.HF.LogToDir`.

## D6. `Formalism.HF.Final.hostDensityArith`

Statement: the proposition `Formalism.HF.HostDensityArith` holds. There are no hypotheses or parameters.

Proof: apply the earlier theorem `Formalism.HF.hostDensityArith_of` to D4, `Formalism.HF.Final.apLogDensity`, and D5, `Formalism.HF.Final.logToDir`. Since `Formalism.HF.hostDensityArith_of` takes a proof of `Formalism.HF.APLogDensity` and a proof of `Formalism.HF.LogToDir` and returns a proof of `Formalism.HF.HostDensityArith`, this yields the required conclusion.

## D7. `Formalism.HF.Final.hostDensity`

Statement: the proposition `Formalism.HF.HostDensity` holds. There are no hypotheses or parameters.

Proof: apply the earlier theorem `Formalism.HF.hostDensity_of` to D6, `Formalism.HF.Final.hostDensityArith`. Since `Formalism.HF.hostDensity_of` takes a proof of `Formalism.HF.HostDensityArith` and returns a proof of `Formalism.HF.HostDensity`, this yields the required conclusion.
