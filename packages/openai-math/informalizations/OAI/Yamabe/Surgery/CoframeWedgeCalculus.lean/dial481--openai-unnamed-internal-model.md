---
{
  "module": "OAI/Yamabe/Surgery/CoframeWedgeCalculus.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/CoframeWedgeCalculus.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/CoframeWedgeCalculus.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Tactics for exterior algebra

`blade` proves identities in the free graded-commutative algebra
on atomic real forms (of concrete degrees), with coefficient
expressions in ℝ handled by `ring`.

`blade_coeffs` stops before the scalar goals.

Examples:

```lean
example (a b : Alternating E ℂ 1) :
    complexArea a ⋏ᵣ complexArea b =
      (1/2 : ℝ) • (rePart (a ⋏ᵢ b) ⋏ᵣ rePart (a ⋏ᵢ b)) := by blade

example (a b : Alternating E ℂ 1) {t : ℝ} (ht : t ≠ 0) :
    (t • a) ⋏ᵢ (t⁻¹ • b) = a ⋏ᵢ b := by
  blade_coeffs <;> field_simp <;> ring
```

* Goals are equalities of real or complex form expressions.
* Recognizes `+ - 0`, scalar multiplication by real or complex expressions,
  wedge (`⋏ᵣ`, `⋏ᵢ`), `Alternating.of0`, `Alternating.castDegree`, `rePart`, `imPart`, `complex`,
  `conjPart`, `complexPair`, `complexArea`. Also expands re/im of complex scalar
  expression + - * 0 1 I conj, division by numerals (not general
  inverse/division or powers). Other subexpressions can be treated as atoms.
* Make sure all operations are visible (not hidden by reducible wrappers
  or definitions). Atoms compared by definitional equality
  (reducible + instances).

The preprocessing simp also simplifies some scalar expressions inside
atoms. Before calling the tactic, rewrite
pullbacks (and any `Alternating.of1` algebra) as needed.

Uses custom Lean tactic code building proof terms over
an API for sparse Horner normal forms. It does not use reflection in
the kernel; proof size can be large on dense high-degree examples.


 # Horner certificates for the blade tactic

Sparse normal forms are either zero (`z`), forms of degree
zero (`sc`), or sums `a ⋏ᵣ p + r` for an atom `a` of positive
degree and normal forms `p`, `r` (`hor`). Atoms in `p` must be
≥ a, strictly if a has odd degree. Atoms in `r` must be > a.


 ## Normalizing subexpressions 

 ## Addition 

 ## Scaling 

 ## Wedge product 

 ## Left wedge by a single atom 

 ## Closing 

 # Horner normalization of real wedge products

Implementation of the blade tactic. Metaprogramming: builds
proof terms using the lemmas of Horner. The normalizer has
recursive meta definitions.


### `Res`

 An operation returns the new NormalForm and a proof
`operation = newNF`. 

### `smart`

 Make a Horner node, pruning if necessary. 

### `normalize`

 Recognize the supported syntactic operations on real forms and
normalize recursively. 

### `blade_coeffs`

 Reduce a real/complex form equality to real scalar goals. 

### `blade`

 Try to prove a real/complex form equality. May leave unsolved
scalar goals if `ring` is insufficient. 
