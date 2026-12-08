---
module: "src/Formalism/SharpRestriction/DFam.lean"
declarations: ["Formalism.MainNotions.DFam"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a86ac05268d73567d788ceab555625283d6392ca275ae1fa548e63a1636fc647", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a noncomputable section. It works in the namespace `Formalism.MainNotions` and opens the namespace `Formalism.BasicNotions`. There are no ambient variables, no additional assumptions, and no local notation. The only declaration is a definition of a type. The type `Formalism.MainNotions.DFam` lies in `Type 1`, not in `Type` or a higher universe. The reference type `Formalism.BasicNotions.Fam ε` also lies in `Type 1` for each real number ε.

## D1. `Formalism.MainNotions.DFam`

`Formalism.MainNotions.DFam` is a definition with no explicit parameters. It defines the type of all dependent functions that assign, to each real number ε, to each proof that $0<\varepsilon$, and to each proof that $\varepsilon<1/52$, an element of the family type `Formalism.BasicNotions.Fam` at ε.

Equivalently, an element of `Formalism.MainNotions.DFam` is a function

$$
F : \prod_{\varepsilon:\mathbb R} \Bigl(0<\varepsilon \to \varepsilon<\frac1{52} \to \mathrm{Fam}(\varepsilon)\Bigr).
$$

The real parameter ε is an explicit argument, and the two inequality proofs are also explicit arguments. There are no further conditions on ε. The resulting type is in `Type 1` because each `Formalism.BasicNotions.Fam ε` is in `Type 1`. The definition is introduced inside the noncomputable section.
