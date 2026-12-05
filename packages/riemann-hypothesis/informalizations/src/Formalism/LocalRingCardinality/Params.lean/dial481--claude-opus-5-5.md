---
module: "src/Formalism/LocalRingCardinality/Params.lean"
declarations: ["Formalism.BasicNotions.Ranks", "Formalism.BasicNotions.Ranks.n", "Formalism.BasicNotions.Ranks.f", "Formalism.BasicNotions.Ranks.r", "Formalism.BasicNotions.Ranks.nV", "Formalism.BasicNotions.Ranks.N", "Formalism.BasicNotions.Ranks.rS", "Formalism.BasicNotions.Ranks.rankY", "Formalism.BasicNotions.Ranks.rankX'", "Formalism.BasicNotions.Ranks.sigY0", "Formalism.BasicNotions.Ranks.sigW", "Formalism.BasicNotions.HCParam", "Formalism.BasicNotions.sExp", "Formalism.BasicNotions.sExp'", "Formalism.BasicNotions.wG", "Formalism.BasicNotions.RankBaseSpaceEq", "Formalism.BasicNotions.SignatureBaseSpaceSum", "Formalism.BasicNotions.FactSigW", "Formalism.BasicNotions.SignatureBaseMiddleEq", "Formalism.BasicNotions.FactWmDef", "Formalism.BasicNotions.FactXm", "Formalism.BasicNotions.FactYm", "Formalism.BasicNotions.FactNStep", "Formalism.BasicNotions.FactNEven", "Formalism.BasicNotions.FactROdd", "Formalism.BasicNotions.FactSigmaCount", "Formalism.BasicNotions.FactSShift", "Formalism.BasicNotions.FactWG", "Formalism.BasicNotions.FactSInt", "Formalism.BasicNotions.FactNV", "Formalism.BasicNotions.FactHCMono", "Formalism.BasicNotions.factHCMono"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "78a87f4dfe41c670acd0252efbe10329b4d94e437bc2f88eb5199f091d077b52", "reformalizer": "gpt-6.2-sol", "total": 32, "undecided": 0, "verified": 32, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. Everything is in the namespace `Formalism.BasicNotions`. There are no section variables, except inside `namespace Ranks`, where `variable (R : Ranks)` makes `R` an explicit first argument of every definition there.

Context: `Formalism.HC.Frame` is a structure. Its fields include a natural number `e` and a natural number `ord`, together with group data (an additive group structure on `Idx ord`, a surjective hom to `Additive (HGrp e)`, a generator, and a torsion condition). None of these besides `ord` is used here.

All subtractions of natural numbers below are truncated (natural subtraction in ℕ). Divisions `/` of naturals are floor division, and in ℚ they are exact. Casts from ℕ or ℤ to ℚ are written with type ascriptions `( … : ℚ)`.

## D1. `Formalism.BasicNotions.Ranks`

A structure that `extends Formalism.HC.Frame` (so it has a `toFrame` field, giving access to `ord` and the other frame fields). The extra fields, in order:
1. `k`, `m`, `t`, all natural numbers.
2. `k_even : Even k`, `m_even : Even m`, `t_odd : Odd t`.
3. `two_le_m`: $2 \le m$.
4. `m_add_three_le_k`: $m + 3 \le k$.
5. `rank_add_five_le`: $(k + m - 1) + 5 \le t$, with the subtraction in ℕ.
6. `three_m_lt_t`: $3m < t$.
7. `m_le_f`: $m \le 2\cdot$`ord`.
8. `f_le_k`: $2\cdot$`ord` $\le k$.
9. `m_sq_le_N`: $m^2 \le k + m(t+1)$.

## D2. `Formalism.BasicNotions.Ranks.n`

A def. Argument: explicit `R : Ranks`. Value: the natural number `R.ord`.

## D3. `Formalism.BasicNotions.Ranks.f`

A def. Argument: explicit `R`. Value: $2\cdot$`R.n`, a natural number.

## D4. `Formalism.BasicNotions.Ranks.r`

A def. Argument: explicit `R`. Value: the natural number $k + m - 1$ (that is, `R.k + R.m` minus one, in ℕ).

## D5. `Formalism.BasicNotions.Ranks.nV`

A def. Argument: explicit `R`. Value: `R.r` plus `R.t`.

## D6. `Formalism.BasicNotions.Ranks.N`

A def. Arguments: explicit `R`, explicit `j : ℕ`. Value: $k + j\,(t + 1)$, natural.

## D7. `Formalism.BasicNotions.Ranks.rS`

A def. Argument: explicit `R`. Value: $\lfloor m/2\rfloor - 1$ in ℕ (floor division of `R.m` by $2$, then truncated subtraction of $1$).

## D8. `Formalism.BasicNotions.Ranks.rankY`

A def. Arguments: explicit `R`, explicit `j : ℕ`. Value: `R.r` plus $j\cdot t$.

## D9. `Formalism.BasicNotions.Ranks.rankX'`

A def. Argument: explicit `R`. Value: `R.r` plus $m\cdot t$.

## D10. `Formalism.BasicNotions.Ranks.sigY0`

A def. Argument: explicit `R`. Its type is `ℕ × ℕ`. Value: the pair whose first entry is $k$ + `R.rS` and whose second entry is `R.rS` $+ 1$.

## D11. `Formalism.BasicNotions.Ranks.sigW`

A def. Arguments: explicit `R`, explicit `j : ℕ`. Its type is `ℕ × ℕ`. Value: the pair $(k + j - 1,\ m - j)$, both computed in ℕ (truncated subtraction).

## D12. `Formalism.BasicNotions.HCParam`

A structure with explicit parameter `(R : Ranks)`. Data fields:
* `u`, a function from `Fin R.k` to ℚ;
* `v`, from `Fin (R.k - 1)` to ℚ;
* `b`, from `Fin R.m` to ℚ;
* `e`, from `Fin R.m` to ℚ.

Property fields (write $u_i$, $v_i$, $b_j$, $e_j$; indices are converted between `Fin` types with anonymous constructors whose bound proofs are `by omega`):
1. `u_gt_v`: for every index `i` of type `Fin` of $k-1$, $v_i < u_i$. Here $u_i$ is `u` at the index with value `i.1`.
2. `v_gt_u`: for every such index `i` (in `Fin` of $k - 1$), $u_{i+1} < v_i$. Here $u_{i+1}$ is `u` at the index with value `i.1 + 1`.
3. `u_last_gt`: for all proofs `h : 0 < R.k` and `h' : 0 < R.m`, $-b_0 < u_{k-1}$. The index $0$ of `b` is built from `h'`.
4. `gap_be`: for every `j : Fin R.m`, $(t + 3)/2 \le e_j - b_j$ in ℚ.
5. `gap_eb`: for every `j : Fin R.m` and every proof `h` that the successor of the value of `j` is below $m$, $(t+3)/2 \le b_{j+1} - e_j$. The index $j+1$ of `b` is the anonymous constructor with value `j.1 + 1` and proof `h`.
6. `e_int`: for every `j`, there is an integer `z` with $e_j$ equal to (the cast of) `z`.
7. `u_half`: for every `i : Fin R.k`, there is an integer `z` with $u_i = z + 1/2$.
8. `v_int`: every $v_i$ is the cast of some integer.
9. `b_int`: every $b_j$ is the cast of some integer.

## D13. `Formalism.BasicNotions.sExp`

A def. Arguments: explicit `R : Ranks`, explicit `ej : ℚ`, explicit `j : ℕ`. Its type is ℚ. Value: `ej` minus half of the cast of `R.N (j - 1)` (natural subtraction inside the argument).

## D14. `Formalism.BasicNotions.sExp'`

A def. Arguments: as in D13. Value: `ej` minus half of the cast to ℚ of `R.N j`.

## D15. `Formalism.BasicNotions.wG`

A def. Arguments: as in D13. Value, in ℚ: $e_j - k/2 - (2j - 1)(t + 1)/2$. Here $e_j$ is `ej`, and $k$, $j$, $t$ are cast to ℚ.

## D16. `Formalism.BasicNotions.RankBaseSpaceEq`

A def (`Prop`), no arguments. Value: for every `R`, the sum of `R.N 0`, the number $1$, and twice `R.rS` equals `R.r` (in ℕ).

## D17. `Formalism.BasicNotions.SignatureBaseSpaceSum`

A def (`Prop`), no arguments. Value: for every `R`, the first and second components (`.1`, `.2`) of `R.sigY0` add up to `R.r`.

## D18. `Formalism.BasicNotions.FactSigW`

A def (`Prop`), no arguments. Value: for every `R` and every natural `j` with $1 \le j$ and $j \le m$, the two components of `R.sigW j` sum to `R.r`.

## D19. `Formalism.BasicNotions.SignatureBaseMiddleEq`

A def (`Prop`), no arguments. Value: for every `R`, the pair `R.sigY0` equals `R.sigW` at $\lfloor m/2 \rfloor$ (`R.m / 2`).

## D20. `Formalism.BasicNotions.FactWmDef`

A def (`Prop`), no arguments. Value: for every `R`, the second component of `R.sigW R.m` is $0$ and its first component is `R.r`.

## D21. `Formalism.BasicNotions.FactXm`

A def (`Prop`), no arguments. Value: for every `R`, `R.N` at `R.m` equals `R.rankX'` $+ 1$.

## D22. `Formalism.BasicNotions.FactYm`

A def (`Prop`), no arguments. Value: for every `R`, `R.rankY` at `R.m` equals `R.rankX'`.

## D23. `Formalism.BasicNotions.FactNStep`

A def (`Prop`), no arguments. Value: for every `R` and every natural `j`, `R.N (j + 1)` equals `R.N j` plus $(t + 1)$.

## D24. `Formalism.BasicNotions.FactNEven`

A def (`Prop`), no arguments. Value: for every `R` and every `j`, `R.N j` is `Even`.

## D25. `Formalism.BasicNotions.FactROdd`

A def (`Prop`), no arguments. Value: for every `R`, `R.r` is `Odd`.

## D26. `Formalism.BasicNotions.FactSigmaCount`

A def (`Prop`), no arguments. Value: for every `R`, $(k - 1) + m$ (truncated subtraction) equals `R.r`.

## D27. `Formalism.BasicNotions.FactSShift`

A def (`Prop`), no arguments. Value: for every `R`, every rational `ej` and every natural `j` with $1 \le j$: `sExp R ej j` minus `sExp' R ej j` equals $(t + 1)/2$ in ℚ.

## D28. `Formalism.BasicNotions.FactWG`

A def (`Prop`), no arguments. Value: for every `R`, every `ej : ℚ` and every `j : ℕ` with $1 \le j$: `wG R ej j` equals `sExp R ej j` minus $j(t + 1)/2$ (in ℚ, with $j$ and $t$ cast).

## D29. `Formalism.BasicNotions.FactSInt`

A def (`Prop`), no arguments. Value: for every `R`, every integer `z` and every natural `j` with $1 \le j$, both of the following hold, where `ej` is the cast of `z` to ℚ:
* there is an integer `a` such that `sExp` of `R`, `ej`, `j` equals (the cast of) `a`;
* there is an integer `a` such that `sExp'` at the same arguments equals `a`.

## D30. `Formalism.BasicNotions.FactNV`

A def (`Prop`), no arguments. Value: for every `R`, `R.nV` minus `R.r` (in ℕ) equals `R.t`.

## D31. `Formalism.BasicNotions.FactHCMono`

A def (`Prop`), no arguments. Value: for every `R : Ranks` and every `P : HCParam R`, a conjunction of four statements. Write $u, v, b, e$ for the fields of `P`, and use the index conventions of D12 (anonymous constructors with `by omega`):
1. for every `i : Fin (R.k - 1)`: $v_i < u_i$ and $u_{i+1} < v_i$;
2. for all `h : 0 < R.k` and `h' : 0 < R.m`: $-b_0 < u_{k-1}$, the index $0$ being built from `h'`;
3. for every `j : Fin R.m`: $-e_j < -b_j$;
4. for every `j : Fin R.m` and every proof `h` that `j.1 + 1 < R.m`: $-b_{j+1} < -e_j$, with index $j+1$ built from `h`.

## D32. `Formalism.BasicNotions.factHCMono`

A theorem. Statement: `FactHCMono`.

Proof:
1. Introduce `R` and `P`.
2. Record `ht`: $0 \le t$ in ℚ, by `positivity`.
3. Use `refine` with an anonymous constructor of four parts:
    * the first sends `i` to the pair of `P.u_gt_v i` and `P.v_gt_u i`;
    * the second is `P.u_last_gt`;
    * the third and fourth are goals `?_` for `j` (and `j`, `h`).
4. Third goal: take `P.gap_be j` and close by `linarith`. Since $(t+3)/2 > 0$, we get $b_j < e_j$, i.e. $-e_j < -b_j$.
5. Fourth goal: take `P.gap_eb j h` and close by `linarith`, giving $e_j < b_{j+1}$.
