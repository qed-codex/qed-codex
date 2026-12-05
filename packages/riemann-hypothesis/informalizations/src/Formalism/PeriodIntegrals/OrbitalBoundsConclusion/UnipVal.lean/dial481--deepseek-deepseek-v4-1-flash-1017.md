---
module: "src/Formalism/PeriodIntegrals/OrbitalBoundsConclusion/UnipVal.lean"
declarations: ["unipVal"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5b370c8c2db32284303fc7a0e367b791018e5d5464bc10e8bfcb84b666029514", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module contains a single theorem, `unipVal`, with no section variables, no additional namespace, and no local notation. Its statement is a closed proposition, using the already-defined proposition `PI.UnipVal.UnipVal`. That proposition quantifies over a type `K` lying in Lean’s `Type` (i.e. `Type 0`, not an arbitrary universe), equipped with `Field K` and `NumberField K`, and over a height-one spectrum `w` of the ring of integers of `K`.

No noncomputable definitions are introduced in this module.

## D1. `unipVal`

The theorem `unipVal` has no explicit hypotheses. It asserts the proposition `PI.UnipVal.UnipVal`.

Concretely, this means: for every type `K` in `Type` with field structure and number-field structure, and for every height-one spectrum `w` of the ring of integers of `K`, the following two statements hold.

1. For every natural number `n` with `n ≠ 0`,
   

$$
v_w(n)= \operatorname{ram}_w \cdot \operatorname{padicValNat}(p_w,n),
$$

   where $n$ is viewed in $K$ by the natural cast, $p_w=\operatorname{plc}(w)$, $v_w=\operatorname{vw}(w,\cdot)$, and $\operatorname{ram}_w=\operatorname{ramw}(w)$. The right-hand side is an integer, with the natural value $\operatorname{padicValNat}(p_w,n)$ cast to $\mathbb Z$.

2. For all natural numbers $g_1,g_2,a$, if $g_1$ and $g_2$ are prime and $g_1\ne g_2$, then as real numbers
   

$$
v_w(g_1^a g_2^a)
   =
   \operatorname{ram}_w
   \cdot
   \begin{cases}
   a, & \text{if } p_w=g_1 \text{ or } p_w=g_2,\\
   0, & \text{otherwise}.
   \end{cases}
$$

   Here $g_1^a g_2^a$ is a natural number cast to $K$, and $v_w(g_1^a g_2^a)$ and $\operatorname{ram}_w$ are cast to $\mathbb R$.

The proof introduces arbitrary $K$, its field and number-field structures, and $w$, then proves the conjunction in order. The first conjunct is obtained by applying `PI.UnitaryGroupMassFormula.UnipVal.Main.part1` to $w$, $n$, and the assumption $n\ne0$. The second conjunct is obtained by applying `PI.UnitaryGroupMassFormula.UnipVal.Main.part2` to $w$, $g_1,g_2,a$, the primality assumptions, and the distinctness assumption. These two results are exactly the two components required by `PI.UnipVal.UnipVal`.
