---
module: "src/Formalism/CMTypeGalois/HalfTypesFromGeneral.lean"
declarations: ["Formalism.Q3.mqKummer", "Formalism.Q3.mqFrob", "Formalism.Q3.hostGalois", "Formalism.Q3.hostFrob", "Formalism.Q3.hostConj", "Formalism.Q3.hostInertia", "Formalism.Q3.hostMu", "Formalism.Q3.hostEmb"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2a6ace8b834a8f83869092b3a26feb9850342e32a2a44aef7d385ae494b38d81", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 8, "wrong": 0}
---

# Setting

The module lives in the namespace `Formalism.Q3`. It opens the namespaces `NumberField` and `Ideal`. There are no ambient variables, section variables, typeclass assumptions, or local notation introduced in the module. All eight declarations are theorems asserting global propositions; there are no definitions, structures, classes, or instances. None of the declarations introduces a type that must lie in `Type` rather than in a universe.

## D1. `Formalism.Q3.mqKummer`

The theorem has no explicit parameters and no hypotheses. It concludes the proposition `Formalism.Q3.MQKummer`.

Proof: it is obtained by applying the earlier theorem `Formalism.Q3.mqKummer_of` to the earlier theorem `Formalism.Q3.mqGalois`. No other data are used.

## D2. `Formalism.Q3.mqFrob`

The theorem has no explicit parameters and no hypotheses. It concludes the proposition `Formalism.Q3.MQFrob`.

Proof: it is obtained by applying the earlier theorem `Formalism.Q3.mqFrob_of` to the earlier theorem `Formalism.Q3.mqGalois`. No other data are used.

## D3. `Formalism.Q3.hostGalois`

The theorem has no explicit parameters and no hypotheses. It concludes the proposition `Formalism.Q3.HostGalois`.

Proof: it is obtained by applying the earlier theorem `Formalism.Q3.hostGalois_of` to the earlier theorem `Formalism.Q3.mqGalois` and to the theorem D1, `Formalism.Q3.mqKummer`. Thus the two inputs are `Formalism.Q3.MQGalois` and `Formalism.Q3.MQKummer`, and the result is `Formalism.Q3.HostGalois`.

## D4. `Formalism.Q3.hostFrob`

The theorem has no explicit parameters and no hypotheses. It concludes the proposition `Formalism.Q3.HostFrob`.

Proof: it is obtained by applying the earlier theorem `Formalism.Q3.hostFrob_of` to three inputs: D2, `Formalism.Q3.mqFrob`; D3, `Formalism.Q3.hostGalois`; and the earlier theorem `Formalism.Q3.kroneckerMeaning`. The resulting conclusion is `Formalism.Q3.HostFrob`.

## D5. `Formalism.Q3.hostConj`

The theorem has no explicit parameters and no hypotheses. It concludes the proposition `Formalism.Q3.HostConj`.

Proof: it is obtained by applying the earlier theorem `Formalism.Q3.hostConj_of` to D3, `Formalism.Q3.hostGalois`, and D1, `Formalism.Q3.mqKummer`. The inputs are therefore `Formalism.Q3.HostGalois` and `Formalism.Q3.MQKummer`, and the conclusion is `Formalism.Q3.HostConj`.

## D6. `Formalism.Q3.hostInertia`

The theorem has no explicit parameters and no hypotheses. It concludes the proposition `Formalism.Q3.HostInertia`.

Proof: it is obtained by applying the earlier theorem `Formalism.Q3.hostInertia_of` to D3, `Formalism.Q3.hostGalois`, and the earlier theorem `Formalism.Q3.mqGalois`. The inputs are therefore `Formalism.Q3.HostGalois` and `Formalism.Q3.MQGalois`, and the conclusion is `Formalism.Q3.HostInertia`.

## D7. `Formalism.Q3.hostMu`

The theorem has no explicit parameters and no hypotheses. It concludes the proposition `Formalism.Q3.HostMu`.

Proof: it is obtained by applying the earlier theorem `Formalism.Q3.hostMu_of` to D1, `Formalism.Q3.mqKummer`, and D3, `Formalism.Q3.hostGalois`. The inputs are therefore `Formalism.Q3.MQKummer` and `Formalism.Q3.HostGalois`, and the conclusion is `Formalism.Q3.HostMu`.

## D8. `Formalism.Q3.hostEmb`

The theorem has no explicit parameters and no hypotheses. It concludes the proposition `Formalism.Q3.HostEmb`.

Proof: it is obtained by applying the earlier theorem `Formalism.Q3.hostEmb_of` to D5, `Formalism.Q3.hostConj`, and D3, `Formalism.Q3.hostGalois`. The inputs are therefore `Formalism.Q3.HostConj` and `Formalism.Q3.HostGalois`, and the conclusion is `Formalism.Q3.HostEmb`.
