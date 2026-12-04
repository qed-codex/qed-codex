---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsIrrCharAddStatement.lean"
declarations: ["GlobalTheory.T.exists_isIrrChar_add_isChar_of_ne_zero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "29aba3e155b41eb1a9179d9608a9c0dfc06072c9321243942fb4c23577cf4b32", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI`, so the predicates `IsChar` and `IsIrrChar` below refer to `GlobalTheory.BI.IsChar` and `GlobalTheory.BI.IsIrrChar` from the reference material. The theorem itself has full name `GlobalTheory.T.exists_isIrrChar_add_isChar_of_ne_zero`.

There are no ambient section variables or global hypotheses: every parameter and assumption is bound explicitly in the theorem statement. The types `K`, `L`, and `G` are all types in `Type` (not in an arbitrary universe). The fields `K` and `L` carry field structures, `L` is an algebra over `K`, and `G` carries a group structure. The theorem is not marked noncomputable.

## D1. `GlobalTheory.T.exists_isIrrChar_add_isChar_of_ne_zero`

Let `K` and `L` be fields, with an algebra structure of `K` on `L`. Let `G` be a group. Let `a : G → L` be a function. Assume:

1. `GlobalTheory.BI.IsChar K L a`, meaning that `a` is a character in the sense of the reference material;
2. `a` is not the zero function from `G` to `L`.

Then there exist functions `φ : G → L` and `c : G → L` such that:

- `GlobalTheory.BI.IsIrrChar K L φ`, meaning that `φ` is an irreducible character in the sense of the reference material;
- `GlobalTheory.BI.IsChar K L c`, meaning that `c` is a character;
- `a = φ + c`, where addition of functions is pointwise.

In mathematical notation, the theorem states: for all such `K`, `L`, `G`, and `a`, if `IsChar(K,L,a)` and `a ≠ 0`, then there exist `φ, c : G → L` with `IsIrrChar(K,L,φ)`, `IsChar(K,L,c)`, and `a = φ + c`.

The proof applies the earlier theorem `GlobalTheory.BI.exists_irrChar_add`. That earlier result has exactly the same hypotheses and the same existential conclusion, so after introducing the given parameters and assumptions, the proof is completed directly by applying `GlobalTheory.BI.exists_irrChar_add`. No other referenced declarations are used in the proof.
