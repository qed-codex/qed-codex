---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldAbelianByPrimePowerStatement.lean"
declarations: ["GlobalTheory.T.isCharacterOverSubfield_abelianByPrimePower"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9109b992b9196fc067ac02b551b10ec577aeeb29c4b26f7967788c02eeba51af", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`, so unqualified names such as `IsChar` and `AbByP` refer to declarations in that namespace. The single theorem is placed in the root namespace under `GlobalTheory.T`. The file sets `maxHeartbeats` to `1000000` for the theorem.

No ambient variables or assumptions are declared outside the theorem. All parameters are bound by the theorem itself. The types `K`, `L`, and `G` are all in `Type` (the default universe, not a higher universe). The typeclass assumptions `[Field K]`, `[Field L]`, `[Algebra K L]`, `[CharZero K]`, `[CharZero L]`, `[IsAlgClosed L]`, `[Group G]`, and `[Finite G]` are typeclass arguments. The remaining binders `K`, `L`, `m`, `ζ`, `G`, `χ` and the arrow hypotheses are explicit.

## D1. `GlobalTheory.T.isCharacterOverSubfield_abelianByPrimePower`

For all types `K` and `L` with `Field K`, `Field L`, `Algebra K L`, `CharZero K`, `CharZero L`, and `IsAlgClosed L`, for every natural number `m` and every `ζ : K`, if

- `m ≠ 0`, and
- `ζ` is a primitive `m`-th root of unity,

then for every type `G` with `Group G` and `Finite G`, if

- every `g : G` satisfies `g ^ m = 1`, and
- `GlobalTheory.BI.AbByP G` holds,

then for every function `χ : G → L`, the hypothesis that `χ` is a character over `L` with values in `L`, namely

`GlobalTheory.BI.IsChar L L χ`,

implies the conclusion that `χ` is a character over `K` with values in `L`, namely

`GlobalTheory.BI.IsChar K L χ`.

The proof is a direct application of the previously available theorem `GlobalTheory.BI.isChar_of_abByP`. The parameters and hypotheses of the present theorem are matched exactly with those of `isChar_of_abByP`; no additional lemmas, constructions, or transformations are used. Thus the theorem is a wrapper restating `isChar_of_abByP` under the name `GlobalTheory.T.isCharacterOverSubfield_abelianByPrimePower`.
