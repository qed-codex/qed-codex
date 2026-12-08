---
module: "src/Formalism/TameInertiaTowers/InvLength.lean"
declarations: ["Formalism.TwoAdicCyclotomicDecomposition.InvLength"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d49592c68d2501e98594acb55202049a20bbeeff2f95df6f2a120a3db3f40fd7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.TwoAdicCyclotomicDecomposition`. It has no ambient variables, parameters, hypotheses, or notation declarations. The only declaration is a proposition-valued definition, `Formalism.TwoAdicCyclotomicDecomposition.InvLength`. It is not marked noncomputable.

The types occurring in the definition are concrete: the natural numbers, the integers, and for each natural number $N$, the quotient ring $\mathbb{Z}/2^N\mathbb{Z}$, denoted in Lean by `ZMod (2 ^ N)`. This ring lies in `Type`, as does the subtype of its elements satisfying the stated equation. The notation `Nat.card` denotes natural-number cardinality. The expression `padicValInt 2 (u - 1)` denotes the natural-number $2$-adic valuation of the nonzero integer $u-1$.

## D1. `Formalism.TwoAdicCyclotomicDecomposition.InvLength`

`Formalism.TwoAdicCyclotomicDecomposition.InvLength` is defined to be the following proposition.

For every natural number $N$ and every integer $u$, if $u \neq 1$, then the cardinality of the set

$$
\left\{x \in \mathbb{Z}/2^N\mathbb{Z} \;\middle|\; ((u-1)\bmod 2^N)\cdot x = 0 \text{ in } \mathbb{Z}/2^N\mathbb{Z}\right\}
$$

is equal to

$$
2^{\min\left(N,\; \operatorname{padicValInt}(2,u-1)\right)}.
$$

More precisely, the set whose cardinality is taken is the subtype of elements $x$ of `ZMod (2 ^ N)` satisfying the equation

$$
((u-1 : \mathbb{Z}) : \text{ZMod } (2^N)) \cdot x = 0,
$$

where the integer $u-1$ is first reduced modulo $2^N$, and multiplication is the multiplication in $\mathbb{Z}/2^N\mathbb{Z}$. Its cardinality is measured by `Nat.card`. The right-hand side is the natural number $2$ raised to the minimum of $N$ and the $2$-adic valuation of the nonzero integer $u-1$.

The definition has no explicit parameters: both $N$ and $u$ are bound inside the proposition, and the assumption $u \neq 1$ is also part of the quantified statement. Since this is a definition of a proposition rather than a theorem, there is no proof to describe.
