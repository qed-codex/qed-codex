---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/IsCharacterOverSubfieldOfVirtualAndCharacter.lean"
declarations: ["GlobalTheory.BI.isChar_of_isChar_of_mem_virt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b37ccd6955111036149c953951f15f05bd1335f52ec1b5f02b48a131526ba815", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `GlobalTheory.BI` and works inside `namespace GlobalTheory.BI`. The only listed declaration is a public theorem whose full name is `GlobalTheory.BI.isChar_of_isChar_of_mem_virt`. There are no ambient variables declared for the whole module, and no notation is introduced. The declaration is a theorem, not a definition or instance, so no noncomputable data is introduced.

All types appearing in the theorem are required to lie in `Type` in the sense of universe level zero, not in an arbitrary universe. Thus `K`, `L`, and `G` are all `Type`-level types.

The proof uses one private preliminary theorem, not listed among the declarations: from `IsIrrChar K L φ` one obtains `IsChar K L φ` by taking the same representation and forgetting the irreducibility conjunct.

## D1. `GlobalTheory.BI.isChar_of_isChar_of_mem_virt`

Let `K`, `L`, and `G` be types in `Type` (universe level zero). Assume:

1. `K` is a field.
2. `L` is a field.
3. There is an algebra structure `K → L`.
4. `K` has characteristic zero.
5. `L` has characteristic zero.
6. `G` is a group.
7. `G` is finite.

Let `χ : G → L`. Assume:

8. `χ` is an `L`-valued character over `L`, i.e. `GlobalTheory.BI.IsChar L L χ`.
9. `χ` belongs to the virtual-character subgroup `GlobalTheory.BI.Virt K L G`, i.e. `χ ∈ GlobalTheory.BI.Virt K L G`.

Then the conclusion is:

10. `χ` is a character over `K`, i.e. `GlobalTheory.BI.IsChar K L χ`.

In the declaration, the explicit arguments are `K`, `L`, `G`, `χ`, the hypothesis `hχ : IsChar L L χ`, and the hypothesis `hv : χ ∈ Virt K L G`. The field, algebra, characteristic-zero, group, and finiteness assumptions are typeclass arguments.

### Proof description

The proof first applies `GlobalTheory.BI.mem_virt_iff_sub K L G χ` to the hypothesis `hv`. This gives functions `a b : G → L` such that

- `IsChar K L a`,
- `IsChar K L b`,
- `χ = a - b`.

The proof then invokes `GlobalTheory.BI.pair_add_nat_pos_symm K L G` and uses its first three conjuncts: additivity of `pair` in its first argument, integrality of `pair a b` when `a` and `b` are characters over `K, L`, and positivity/integrality of `pair φ φ` when `φ` is an irreducible character over `K, L`. It also invokes `GlobalTheory.BI.pair_add_nat_pos_symm L L G` and uses only its second conjunct, giving integrality of `pair a b` when `a` and `b` are characters over `L, L`.

Next the proof establishes the following auxiliary claim by induction on characters over `K, L`:

> For every `c : G → L`, if `c` is a character over `K, L`, then for every `a : G → L`, if `a` is a character over `K, L` and `a = χ + c`, then `χ` is a character over `K, L`.

This auxiliary claim is proved using `GlobalTheory.BI.isChar_induction K L G` with the predicate
`Q(c) := ∀ a, IsChar K L a → a = χ + c → IsChar K L χ`.

For the base case `c = 0`, if `a = χ + 0 = χ` and `a` is a character over `K, L`, then `χ` is a character over `K, L`.

For the induction step, suppose `φ` is an irreducible character over `K, L`, `c` is a character over `K, L`, and the induction hypothesis `Q(c)` holds. To prove `Q(φ + c)`, take a character `a` over `K, L` with
`a = χ + (φ + c)`.

The private helper first gives that `φ` is a character over `K, L` by forgetting irreducibility. Then:

- Using `pair_add_nat_pos_symm L L G` and `GlobalTheory.BI.isChar_baseChange K L G φ` applied to this character `φ`, one obtains a natural number `n₁` with `pair χ φ = n₁`.
- Using the positivity part of `pair_add_nat_pos_symm K L G` for the irreducible character `φ`, one obtains a positive natural number `n₂` with `pair φ φ = n₂`.
- Using the integrality part of `pair_add_nat_pos_symm K L G` for the characters `c` and `φ`, one obtains a natural number `n₃` with `pair c φ = n₃`.
- By additivity of `pair` in the first argument, substituting `a = χ + (φ + c)` gives
  `pair a φ = pair χ φ + pair (φ + c) φ = pair χ φ + (pair φ φ + pair c φ) = n₁ + (n₂ + n₃)`.
  Since `n₂ > 0`, this value is nonzero, so `pair a φ ≠ 0`.

The proof then applies
`GlobalTheory.BI.exists_isChar_eq_add_of_pair_ne_zero K L G φ a`
to the irreducible character `φ`, the character `a`, and the nonzero pair value. This gives a function `a' : G → L` such that `IsChar K L a'` and `a = φ + a'`.

Combining `a = χ + (φ + c)` with `a = φ + a'` and cancelling `φ` in the additive group of functions gives `a' = χ + c`. The induction hypothesis `Q(c)` applied to `a'` then yields `IsChar K L χ`. This completes the induction step and hence the auxiliary claim.

Finally, the auxiliary claim is applied with `c = b`. Since `b` is a character over `K, L`, and the equality `χ = a - b` rearranges to `a = χ + b`, the auxiliary claim gives `IsChar K L χ`, as required.
