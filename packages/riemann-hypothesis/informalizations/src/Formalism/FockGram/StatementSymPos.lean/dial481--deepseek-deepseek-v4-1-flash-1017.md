---
module: "src/Formalism/FockGram/StatementSymPos.lean"
declarations: ["Formalism.E.SymGramPosSemidef", "Formalism.E.SymGramPosDef"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "de105a624a239b5813341bf29e79b1eb1b353413f96aafb5856ea1ce1caeca79", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.E`. It opens `Matrix` and the scoped notation `ComplexOrder`, and all declarations occur inside a `noncomputable section`. There are no ambient section variables; all quantification occurs inside the two definitions.

Both declarations define propositions. In both propositions, the bound types `𝕜` and `σ` are explicit and lie in `Type` (universe 0), not in an arbitrary higher universe. The remaining explicit variables are a natural number `a` and a square matrix `G : Matrix σ σ 𝕜`. The assumptions `RCLike 𝕜`, `Fintype σ`, and `DecidableEq σ` are instance-implicit, in that order. The construction `symGram a G` is `Formalism.E.symGram`, producing a matrix indexed by the symmetric-power type `Sym σ a`.

## D1. `Formalism.E.SymGramPosSemidef`

`Formalism.E.SymGramPosSemidef` is a definition with no parameters whose value is a proposition. It states that for every type `𝕜` in `Type`, every type `σ` in `Type`, every `RCLike` structure on `𝕜`, every `Fintype` and `DecidableEq` structure on `σ`, every natural number `a`, and every matrix `G : Matrix σ σ 𝕜`, if `G` is positive semidefinite, then the matrix `symGram a G` is positive semidefinite.

Precisely, the proposition is:

$$
\forall(\Bbbk:\mathrm{Type})(\sigma:\mathrm{Type}),\ 
[RCLike\,\Bbbk]\to [Fintype\,\sigma]\to [DecidableEq\,\sigma]\to
\forall(a:\mathbb N)(G:\mathrm{Matrix}\,\sigma\,\sigma\,\Bbbk),\
G.\mathrm{PosSemidef}\to (\mathrm{symGram}\,a\,G).\mathrm{PosSemidef}.
$$

The conclusion concerns the matrix `symGram a G`, whose type is `Matrix (Sym σ a) (Sym σ a) 𝕜`. There is no proof: this declaration only defines the named proposition.

## D2. `Formalism.E.SymGramPosDef`

`Formalism.E.SymGramPosDef` is a definition with no parameters whose value is a proposition. It states that for every type `𝕜` in `Type`, every type `σ` in `Type`, every `RCLike` structure on `𝕜`, every `Fintype` and `DecidableEq` structure on `σ`, every natural number `a`, and every matrix `G : Matrix σ σ 𝕜`, if `G` is positive definite, then the matrix `symGram a G` is positive definite.

Precisely, the proposition is:

$$
\forall(\Bbbk:\mathrm{Type})(\sigma:\mathrm{Type}),\ 
[RCLike\,\Bbbk]\to [Fintype\,\sigma]\to [DecidableEq\,\sigma]\to
\forall(a:\mathbb N)(G:\mathrm{Matrix}\,\sigma\,\sigma\,\Bbbk),\
G.\mathrm{PosDef}\to (\mathrm{symGram}\,a\,G).\mathrm{PosDef}.
$$

The conclusion concerns the matrix `symGram a G`, whose type is `Matrix (Sym σ a) (Sym σ a) 𝕜`. There is no proof: this declaration only defines the named proposition.
