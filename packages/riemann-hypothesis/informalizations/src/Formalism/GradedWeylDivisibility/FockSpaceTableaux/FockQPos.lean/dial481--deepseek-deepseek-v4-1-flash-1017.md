---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockQPos.lean"
declarations: ["Formalism.GradedWeylDivisibility.fischerInnerRatPos"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "38f7cb2cb421fbfbff526df0a9653aa02086c5036e4f33485641089b76dd3439", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module works in the namespace `Formalism.GradedWeylDivisibility` and opens the `MvPolynomial` namespace. It is contained in a `noncomputable section`; the only declaration is a theorem, so no computational definition is introduced here.

There are no ambient variables or global hypotheses beyond those appearing in the referenced definitions. The coefficient field is the rational numbers ℚ. The proposition `Formalism.GradedWeylDivisibility.FockQPos` quantifies over a variable type σ lying in `Type` (universe 0), and over multivariate polynomials over ℚ in variables indexed by σ. The form `fockQ` is the rational-valued bilinear form defined in the reference material.

## D1. `Formalism.GradedWeylDivisibility.fischerInnerRatPos`

The theorem `Formalism.GradedWeylDivisibility.fischerInnerRatPos` proves the proposition `Formalism.GradedWeylDivisibility.FockQPos`.

Unpacking `FockQPos`, the theorem states: for every type σ in `Type`, and every pair of polynomials $f,g$ over ℚ in variables indexed by σ, both of the following hold:

1. $\operatorname{fockQ}(f,g) = \operatorname{fockQ}(g,f)$;
2. if $f \neq 0$, then $0 < \operatorname{fockQ}(f,f)$.

There are no further hypotheses.

For the proof, fix arbitrary σ, $f$, and $g$. The first component of the required conjunction is obtained directly from `Formalism.GradedWeylDivisibility.lfockq_symm` applied to $f$ and $g$. The second component is obtained from `Formalism.GradedWeylDivisibility.lfockq_self_pos`: given a hypothesis $f \neq 0$, it yields $0 < \operatorname{fockQ}(f,f)$. Thus the theorem assembles exactly the symmetry and strict self-positivity statements required by `FockQPos`. No other earlier results are used.
