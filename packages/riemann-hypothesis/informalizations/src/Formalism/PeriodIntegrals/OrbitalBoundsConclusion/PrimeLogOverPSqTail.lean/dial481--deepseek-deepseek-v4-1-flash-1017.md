---
module: "src/Formalism/PeriodIntegrals/OrbitalBoundsConclusion/PrimeLogOverPSqTail.lean"
declarations: ["prime_log_over_sq_tail"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "07077668e89c2c6368766b0ddad6b061b9093822c74bce79e8e402d77e67b0c5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module has no ambient variables, section assumptions, local notation, or universe restrictions. The sole declaration is a theorem in the root namespace under the name shown below. It is a proof in `Prop`, so computability is not relevant. The declaration refers to the previously defined proposition `PI.PrimeLogOverPSqTail` and the theorem `PI.TailWork.sum_log_div_sq_le_div`.

## D1. `prime_log_over_sq_tail`

Statement: `prime_log_over_sq_tail` is a theorem with no explicit parameters whose type is the proposition `PI.PrimeLogOverPSqTail`.

Proof: The proof is a direct application of `PI.TailWork.sum_log_div_sq_le_div`. It introduces the data corresponding to the universal quantifiers in `PI.PrimeLogOverPSqTail`—a real number $X$, a proof $0<X$, a finite set $Q$ of natural numbers, and a proof that every $p\in Q$ is prime with $X<p$—and then applies `PI.TailWork.sum_log_div_sq_le_div` to those four arguments. That theorem has exactly the required conclusion, so no further arguments or auxiliary results are used.
