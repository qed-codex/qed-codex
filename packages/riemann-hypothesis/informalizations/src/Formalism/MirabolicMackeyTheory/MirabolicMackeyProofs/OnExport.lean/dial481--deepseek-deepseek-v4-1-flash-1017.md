---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/OnExport.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.onExport_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e0993224016ca3cff8f28b9d4f96432d283ab4faeec20c51856376633d000896", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is written inside the namespace `Formalism.EigenvalueLevelCeiling`. At the top level it opens `Module`, `NumberField`, and `IsDedekindDomain`; inside the namespace it opens `Formalism.DivisionValues`. No ambient variables, typeclass assumptions, local notation, or module-level noncomputable definitions are introduced. The module contains one theorem; its proof uses classical reasoning. All type parameters and typeclass assumptions occur inside the cited propositions `Formalism.EigenvalueLevelCeiling.RamBasic` and `Formalism.EigenvalueLevelCeiling.OnExport`; in particular, the type parameter used in `OnExport` is an ordinary `Type` with field, number-field, and star-ring assumptions, but it is not a module-level variable.

## D1. `Formalism.EigenvalueLevelCeiling.onExport_of`

**Statement.** The theorem has exactly one explicit hypothesis, `hR`, of type `Formalism.EigenvalueLevelCeiling.RamBasic`. Its conclusion is `Formalism.EigenvalueLevelCeiling.OnExport`. Thus it proves that `Formalism.EigenvalueLevelCeiling.RamBasic` implies `Formalism.EigenvalueLevelCeiling.OnExport`. There are no other explicit or implicit parameters in the theorem statement.

**Proof.** The proof is classical. It unfolds `Formalism.EigenvalueLevelCeiling.OnExport`, fixes all objects and hypotheses quantified there, and proves the three conjuncts of the conclusion in order.

First, the proof shows the bound for each fixed place `w` in the finite set `S`. It applies `Formalism.EigenvalueLevelCeiling.RamBasic` at the fixed field and at `w` to obtain that `plc w` is prime, that `1 ≤ ramw w`, that `plc (conjPl w) = plc w`, that `ramw (conjPl w) = ramw w`, and that

$$
\frac{2}{\ell_w^2}=\operatorname{ram}_w\cdot\frac{2}{\operatorname{plc}_w^2}.
$$

For each index `j`, it combines the two given index-bound inequalities, one for `w` and one for `conjPl w`, after rewriting `d j = D`, the conjugation equalities, and the displayed division expressions. It uses the hypothesis `dK j / δq ≤ 3D`, together with nonnegativity of `vU0 w`, to bound the `dK j / δq · vU0 w` term by `3D · vU0 w`. It uses `vU0 (conjPl w) = vU0 w` and `4 vU0 w ≤ gq w` together with the depth inequality

$$
e_0(w,j)+e_0(\mathrm{conjPl}\,w,j)-2F_0(w,j)+2gq(w)\le \mathrm{errl}(w,j)
$$

to obtain

$$
e_0(w,j)+e_0(\mathrm{conjPl}\,w,j)+8vU_0(w)
\le 2F_0(w,j)+\mathrm{errl}(w,j).
$$

Multiplying by the nonnegative real number `D` and summing over `j` gives the required index-sum bound up to the epsilon term. The epsilon term is controlled by the hypothesis

$$
\sum_j\bigl(\varepsilon_0(w,j)+\varepsilon_0(\mathrm{conjPl}\,w,j)\bigr)
\le \frac{1}{(\operatorname{plc}_w)^2}.
$$

Using `D ≥ 1` and the `RamBasic` identity for `ellw`, this epsilon contribution is absorbed into the term $D\cdot 2/\ell_w^2$. This proves the first conjunct.

Second, for each `j`, the proof bounds the sum over `w ∈ S` involving `errl`, `r0`, and `Jx`. It first bounds the conjugate `r0` sum by `Rb j`. To do this, it uses `Formalism.DivisionValues.valuation_basic_properties` to show that `conjPl` is involutive and preserves `lw`, and uses `RamBasic` to show that `conjPl` preserves `ramw`. It then applies the given `Rb` bound to the image of `S` under `conjPl` and rewrites using these preservation facts. After that, it expands the target sum algebraically into three sums: the `errl` part, the combined `r0` and `r0 ∘ conjPl` part divided by `δq * D`, and the `Jx` part. The numerator of the middle part is bounded by `2 * Rb j` using the original `Rb` bound and the just-proved conjugate `Rb` bound. Dividing by the positive quantity `δq * D`, and combining with the given `EA` and `EJ` bounds, yields the second conjunct.

Third, the proof shows

$$
\sum_{w\in S} l_w\cdot \frac{2}{\ell_w^2}\le E_3.
$$

For each `w ∈ S`, it rewrites $2/\ell_w^2$ using the `RamBasic` identity

$$
\frac{2}{\ell_w^2}
=
\operatorname{ram}_w\cdot\frac{2}{\operatorname{plc}_w^2}.
$$

The resulting sum is exactly the hypothesis `E3` bound, so the third conjunct follows.
