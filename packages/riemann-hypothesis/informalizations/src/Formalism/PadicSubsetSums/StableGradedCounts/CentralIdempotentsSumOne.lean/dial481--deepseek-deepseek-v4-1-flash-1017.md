---
module: "src/Formalism/PadicSubsetSums/StableGradedCounts/CentralIdempotentsSumOne.lean"
declarations: ["Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.CISum.isIrr_of_isIrreducible", "Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.central_idempotents_sum_one"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7e436210116cbba374ef13c3a926af718bfc1f43f25e6e70b4ecfc4161eae1cd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 2, "wrong": 0}
---

# Setting

This module contains only three theorems. It opens `Finset` and works in the namespace `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility`. The first two theorems lie in the nested namespace `CISum`; the third lies in the parent namespace and locally opens `CISum`. The first theorem is elaborated under `open Classical`, so its proof is classical, but its statement is not. The third theorem is elaborated with a backward compatibility option about definitional-equality transparency; this does not affect its mathematical statement. No new definitions, structures, classes, or instances are introduced.

All quantified types are Lean types in `Type` with implicit universe levels. The base field is the complex numbers `ℂ`. The notation `ℂ[G]` below means the group algebra `MonoidAlgebra ℂ G`. The names `centralIdem`, `IsIrr`, `CentralIdemSumOne`, `Representation.Equiv`, and related reference declarations are used with the meanings given in the supplied reference material; they are not redefined here.

## D1. `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.CISum.centralIdem_act` (theorem)

Let `G` be a group with a finite-type structure, let `V` and `W` be additive commutative groups carrying complex modules and finite-dimensional complex vector-space structures. Thus `V` and `W` are finite-dimensional complex representations of `G`. Let `ρ : Representation ℂ G V` and `σ : Representation ℂ G W`. Assume `hρ : IsIrr ρ` and `hσ : IsIrr σ`.

Then

$$
\sigma.\mathrm{asAlgebraHom}(\operatorname{centralIdem}\rho)
=
\begin{cases}
1, & \text{if there exists an equivalence of representations } \rho \simeq \sigma,\\
0, & \text{otherwise}.
\end{cases}
$$

Here the equality is in the endomorphism algebra of `W`, and `1` and `0` are the identity and zero endomorphisms. The condition is `Nonempty (Representation.Equiv ρ σ)`, i.e. existence of an intertwining linear equivalence from `ρ` to `σ`. The parameters `G,V,W` and the group, additive, module, and finite-dimensional assumptions are implicit; `ρ`, `σ`, `hρ`, `hσ` are explicit.

Proof sketch. The proof first extracts nontriviality from `hρ` and `hσ`, and uses the reference theorem `isIrreducible_of` to obtain Mathlib irreducibility of `ρ` and `σ`. It sets

$$
c=\frac{\dim_{\mathbb C} V}{|G|}
$$

and notes that `|G|` is nonzero in `ℂ`. Expanding `centralIdem ρ` under `σ.asAlgebraHom` gives

$$
\sigma.\mathrm{asAlgebraHom}(\operatorname{centralIdem}\rho)
=
\sum_{g\in G} \bigl(c\,\rho.\mathrm{character}(g^{-1})\bigr)\,\sigma(g).
$$

The coefficient function `g ↦ c * ρ.character(g⁻¹)` is invariant under conjugation, using the identity `(k g k⁻¹)⁻¹ = k g⁻¹ k⁻¹` and `Representation.char_conj`. Applying `schur_scalar` to `σ` yields a scalar `μ` such that this sum equals `μ • 1`. Taking traces gives

$$
\mu\,\dim_{\mathbb C} W
=
c\sum_{g\in G}\sigma.\mathrm{character}(g)\,\rho.\mathrm{character}(g^{-1}).
$$

The character orthogonality theorem `Representation.char_orthonormal σ ρ` says the sum is `|G|` when `ρ` and `σ` are equivalent and `0` otherwise. In the equivalent case the dimensions of `V` and `W` agree, so `μ = 1`; in the non-equivalent case `μ = 0`. Substituting back gives the stated identity or zero endomorphism.

## D2. `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.CISum.isIrr_of_isIrreducible` (theorem)

Let `G` be a group, let `V` be an additive commutative group with a complex module structure, and let `ρ : Representation ℂ G V`. If `h : ρ.IsIrreducible` holds, where `Representation.IsIrreducible` is the irreducibility predicate from the reference material, then

$$
\operatorname{IsIrr}\rho
$$

holds. Thus the conclusion is the reference predicate `IsIrr ρ`, namely nontriviality of `V` together with the condition that every complex submodule of `V` invariant under all `ρ(g)` is either `⊥` or `⊤`. There are no finiteness or finite-dimensionality assumptions in this declaration. The type parameters `G,V` and the group/additive/module assumptions are implicit; `ρ` and `h` are explicit.

Proof sketch. The proof unfolds `Representation.IsIrreducible`. First it proves `Nontrivial V` by contradiction: if `V` were a subsingleton, all subrepresentations would have the same underlying submodule, contradicting `⊥ ≠ ⊤`. Second, given a complex submodule `W` invariant under all `ρ(g)`, it forms the corresponding subrepresentation of `ρ`. The irreducibility hypothesis gives that this subrepresentation is either `⊥` or `⊤`; applying `Subrepresentation.toSubmodule` gives `W = ⊥` or `W = ⊤`. This proves `IsIrr ρ`.

## D3. `Formalism.IrreducibleCountingLemmas.GaloisIrreducibility.central_idempotents_sum_one` (theorem)

This theorem has no explicit arguments; it proves the proposition `CentralIdemSumOne`. Expanded, the statement is as follows.

Let `G` be a finite group, let `I` be a finite index type, and for each `i : I` let `V i` be an additive commutative group with a complex module structure and a finite-dimensional complex vector-space structure. Let `ρ i : Representation ℂ G (V i)` be a complex representation of `G` on `V i`. Assume:

1. For every `i`, `IsIrr (ρ i)` holds.
2. For all `i j`, if there is a complex linear equivalence
   

$$
\phi : V i \simeq_{\mathbb C} V j
$$

   such that
   

$$
\phi((\rho i)(g)x) = (\rho j)(g)(\phi x)
$$

   for all `g : G` and `x : V i`, then `i = j`. Thus the family `ρ i` is pairwise non-isomorphic.
3. For every finite-dimensional complex representation `σ : Representation ℂ G W` on a type `W` with additive commutative group, complex module, and finite-dimensional complex vector-space structures, if `IsIrr σ` holds, then there exist `i : I` and a complex linear equivalence
   

$$
\phi : W \simeq_{\mathbb C} V i
$$

   such that
   

$$
\phi((\sigma g)x) = (\rho i)(g)(\phi x)
$$

   for all `g : G` and `x : W`. Thus every irreducible finite-dimensional complex representation of `G` is equivalent to one of the `ρ i`.

Under these hypotheses,

$$
\sum_{i\in I} \operatorname{centralIdem}(\rho i) = 1
$$

in the group algebra `ℂ[G] = MonoidAlgebra ℂ G`.

Proof sketch. The proof sets

$$
z = \sum_{i\in I}\operatorname{centralIdem}(\rho i).
$$

It first proves that `z` is central in `ℂ[G]`: for every `x`, one has `z*x = x*z`. This uses the reference theorem `central_idempotent_holds` for each `ρ i`, specifically the centrality component of `CentralIdempotent`, applied to the hypothesis `(IsIrr (ρ i)).2` that `ρ i` has no nontrivial invariant submodule.

Next the proof defines the left submodule

$$
N = \{x \in \mathbb C[G] \mid z*x = x\}.
$$

It shows `N = ⊤`. To do this, it uses semisimplicity of the group algebra `ℂ[G]` over itself: the supremum of its simple submodules is top. For any simple submodule `S`, the associated representation `Representation.ofModule S` is irreducible by `Representation.isSimpleModule_iff_irreducible_ofModule`. The proof also shows that the restricted scalar structure on `S` is finite-dimensional over `ℂ`, using an injection into the finite-dimensional algebra `ℂ[G]`. Then D2, `isIrr_of_isIrreducible`, converts this irreducibility into `IsIrr`.

The key auxiliary claim is that for every finite-dimensional complex representation `σ` satisfying `IsIrr σ`, one has

$$
\sigma.\mathrm{asAlgebraHom}(z) = 1.
$$

Indeed, by the completeness hypothesis, choose `i₀` and an intertwining equivalence from `σ` to `ρ i₀`. Expanding `z` as a sum and applying `map_sum` reduces the action to the sum of the actions of the individual `centralIdem (ρ i)`. For each `i`, D1 says that

$$
\sigma.\mathrm{asAlgebraHom}(\operatorname{centralIdem}(\rho i))
$$

is `1` exactly when `ρ i` is equivalent to `σ`, and is `0` otherwise. For `i = i₀` this is `1`. For `i ≠ i₀`, equivalence to `σ` would compose with the chosen equivalence `σ ≃ ρ i₀` to give an equivalence `ρ i ≃ ρ i₀`, contradicting the pairwise non-isomorphism hypothesis. Hence the sum over `i` collapses to the single term `1`.

Applying this auxiliary claim to `σ = Representation.ofModule S` for a simple submodule `S` shows that `z` acts as the identity on `S`, hence `S ⊆ N`. Since simple submodules span `ℂ[G]`, it follows that `N = ⊤`. Therefore the identity element `1` belongs to `N`, so `z*1 = 1`, and hence `z = 1`. This is exactly

$$
\sum_{i\in I}\operatorname{centralIdem}(\rho i) = 1.
$$

The proof also records that `|G|` is nonzero in `ℂ` via `Fintype.card_ne_zero`.
