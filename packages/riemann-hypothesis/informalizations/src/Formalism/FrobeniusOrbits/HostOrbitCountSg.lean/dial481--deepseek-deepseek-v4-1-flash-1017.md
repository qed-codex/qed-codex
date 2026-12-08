---
module: "src/Formalism/FrobeniusOrbits/HostOrbitCountSg.lean"
declarations: ["Formalism.FrobeniusOrbits.HostOrbitCountSg"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "aedd45f05fda8e5e5198efcf59e467e6254e3a8e87bf0e3f00369289d68ab9f4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a `noncomputable section`. It opens the namespace `Formalism.FrobeniusOrbits`, and the declaration below lives in that namespace. The namespace is closed at the end of the module. No ambient variables, hypotheses, notation, or universe parameters are declared once for all. The declaration is a proposition-valued definition with no explicit arguments. It lies in the noncomputable section, though as a `Prop` it has no computational content. All types occurring in its statement are ordinary `Type`-valued types; no universe polymorphism is introduced by this module.

The statement uses the previously available objects `GG`, `Psi`, `placeOf`, and the group-theoretic order `orderOf` from the reference material. For an element `φ : GG e`, the notation `φ.1` denotes its first component in `G0 = ℤˣ × ℤˣ`, and `φ.2` denotes its second component in `HGrp e`.

## D1. `Formalism.FrobeniusOrbits.HostOrbitCountSg`

`HostOrbitCountSg` is the proposition defined as follows.

For every natural number `e`, for every element `φ : GG e`, if

$$
\varphi.1 = ((1 : \mathbb Z^\times), (-1 : \mathbb Z^\times)),
$$

then for every `τ ∈ Psi e`, the following two assertions hold:

1. 

$$
\operatorname{orderOf}(\varphi)
=
\operatorname{Nat.lcm}\bigl(2,\ \operatorname{orderOf}(\varphi.2)\bigr).
$$

That is, the order of `φ` in `GG e` equals the least common multiple of `2` and the order of the second component `φ.2` in `HGrp e`.

2. 

$$
\left(\operatorname{Set.range}\bigl(i : \mathbb N \mapsto \operatorname{placeOf}(\varphi^i * \tau)\bigr)\right).\operatorname{ncard}
=
\operatorname{orderOf}(\varphi).
$$

That is, the natural-number cardinality (`ncard`) of the range of the sequence

$$
i \mapsto \operatorname{placeOf}(\varphi^i * \tau)
$$

equals the order of `φ`.

Both conjuncts are under the same quantifier `∀ τ ∈ Psi e`. The definition has no explicit parameters and no proof; it simply names this proposition.
