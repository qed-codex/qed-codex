---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionCharacterRestrictionDecompStatement.lean"
declarations: ["GlobalTheory.T.harishChandra_induction_character_restriction_decomp"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4c2d31c85a32396adf5fc16da7557d28292db1bc470aec03b9e6fd60529cb4ed", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and opens `Classical` scoped notation. It introduces no global variables or global typeclass assumptions. The single theorem is declared with the fully qualified root name `GlobalTheory.T.harishChandra_induction_character_restriction_decomp`.

The theorem has an explicit natural-number parameter `g`, an implicit typeclass assumption that `g` is prime, then explicit natural-number parameters `a`, `b`, `n`, and an explicit hypothesis `n = a + b`. All types occurring in the statement are ordinary `Type`-valued types: `ℕ`, `ℂ`, the groups `Gn g a`, `Gn g b`, `Gn g n`, functions into `ℂ`, and finite lists of pairs of such functions. There are no noncomputable definitions in the module.

## D1. `GlobalTheory.T.harishChandra_induction_character_restriction_decomp`

For every natural number `g` with the implicit assumption that `g` is prime, and for all natural numbers `a`, `b`, and `n`, if `n = a + b`, then the following conjunction holds.

1. For every function `α : Gn g a → ℂ` and every function `β : Gn g b → ℂ`, if `α` satisfies `IsChar` and `β` satisfies `IsChar`, then the function `hc a b α β n : Gn g n → ℂ` satisfies `IsChar`.

2. For every function `χ : Gn g n → ℂ`, if `χ` satisfies `IsChar`, then there exists a finite list
   

$$
L : \operatorname{List}\big((Gn\,g\,a \to \mathbb C)\times(Gn\,g\,b \to \mathbb C)\big)
$$

   such that:
   - for every pair $p \in L$, the first component $p_1$ satisfies `IsIrr` and the second component $p_2$ satisfies `IsIrr`;
   - for every $x : Gn\,g\,a$ and every $y : Gn\,g\,b$,
     

$$
\operatorname{res}(a,b,\chi,x,y)
     =
     \sum_{p \in L} p_1(x)\,p_2(y).
$$

The proof is a direct application of the earlier theorem `GlobalTheory.GLq.HCChar.hc_isChar_and_res_decomp`, which has exactly the same parameter list and conclusion after the equality hypothesis `n = a + b`. The source proof tries the explicit-argument and ordinary exact applications of that theorem, with an introduction-and-application fallback; no further mathematical results are used.
