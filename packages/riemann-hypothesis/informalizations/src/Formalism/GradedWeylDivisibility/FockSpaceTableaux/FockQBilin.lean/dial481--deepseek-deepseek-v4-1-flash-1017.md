---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockQBilin.lean"
declarations: ["Formalism.GradedWeylDivisibility.fischerInnerRatBilinear"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9028aeb20a6012e33f2984904b3a8c3c8f483160ee316c53aae6afa41141fecb", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility` and is in a noncomputable section. It opens `MvPolynomial`. There are no ambient variables or assumptions declared once for all.

The only universe restriction relevant to the theorem is inside `FockQBilin`: the type of variables, usually written `σ`, lies in `Type` (that is, `Type 0`), not in an arbitrary universe. Polynomials are multivariable polynomials over `ℚ`.

## D1. `Formalism.GradedWeylDivisibility.fischerInnerRatBilinear`

This theorem has no explicit parameters and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.FockQBilin`.

Unfolded, the theorem asserts that for every type `σ` in `Type`, every polynomials `f`, `f'`, `g` in `MvPolynomial σ ℚ`, and every rational number `c`, the following two statements hold:

1. `fockQ (f + f') g = fockQ f g + fockQ f' g`.
2. `fockQ (c • f) g = c * fockQ f g`.

Here `fockQ` is `Formalism.GradedWeylDivisibility.fockQ`. Thus the theorem establishes the two properties packaged by `FockQBilin`: additivity in the first argument and compatibility with scalar multiplication in the first argument. Despite the name, the stated proposition itself does not assert additivity in the second argument.

The proof introduces the variables `σ`, `f`, `f'`, `g`, and `c`, then constructs the required conjunction. The first component is obtained from `Formalism.GradedWeylDivisibility.lfockq_add_left` applied to `f`, `f'`, and `g`. The second component is obtained from `Formalism.GradedWeylDivisibility.lfockq_smul_left` applied to `c`, `f`, and `g`. These two earlier results are exactly the two conjuncts needed for `FockQBilin`.
