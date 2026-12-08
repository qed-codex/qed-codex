---
module: "Minimal/Main.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d8f21943bf2ec2f71c3cb90ab3174840d02ce85185673b33f1b9f54d20759459", "reformalizer": "gpt-6.2-sol", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

This is the final module of the development. It combines the tower produced by the construction with the limit theory to state the headline result: there is a bounded linear operator on the separable infinite dimensional Hilbert space of square summable complex sequences whose only closed invariant subspaces are zero and the whole space.

All of Mathlib is imported, with the project files quoted in the context. From them we use: the type `IspMinimal.ℓ2`, an abbreviation for the Mathlib space `lp` with exponent $2$ of the constant family of copies of $\mathbb{C}$ indexed by $\mathbb{N}$, with its inherited normed group, inner product and completeness instances; the predicate `IspMinimal.IsEmbed`; the theorem `IspMinimal.exists_embed`; the particular tower `IspMinimal.tower` with its fields `K`, `V`, `rank_lt`; and for a tower the predicate `IspMinimal.Tower.IsLimit` together with `IspMinimal.Tower.exists_limit` and `IspMinimal.Tower.no_invariant_subspace`. Everything is in the namespace `IspMinimal`, in a noncomputable section, with `Polynomial` and `Module` open and the scoped notation of `InnerProductSpace` on.

Notation. I write $\ell^2$ for the context type `ℓ2`. For a normed complex space $H$, $\mathcal{L}(H)$ is the type of continuous $\mathbb{C}$-linear maps from $H$ to itself. A subspace means a term of `Submodule ℂ H`; $\bot$ and $\top$ are the zero subspace and the whole space; a subspace $M$ is closed when its coercion to a subset of $H$ satisfies `IsClosed`. The vector $e_i\in\ell^2$ is `lp.single` at exponent $2$ and index $i$ with value $1\in\mathbb{C}$.

# The statements

**D1.** `IspMinimal.exists_no_invariant_subspace`. No arguments. Statement:
$$\exists\,T\in\mathcal{L}(\ell^2),\ \forall\,M\ \text{a subspace of }\ell^2,\quad M\ \text{closed}\ \to\ \big(\forall x\in M,\ Tx\in M\big)\ \to\ M=\bot\ \vee\ M=\top .$$
The two hypotheses on $M$ are curried implications in this order: first closedness of the underlying set, then invariance stated as a bounded universal quantifier over the members of $M$.

Proof. Apply `exists_embed` to the spaces, the isometries and the strict rank growth of the tower `tower` (its fields `K`, `V`, `rank_lt`): this gives a family $J$ of linear isometries from the spaces of the tower into $\ell^2$ with `IsEmbed`. Apply `Tower.exists_limit` to this tower, $J$ and that proof to get $T\in\mathcal{L}(\ell^2)$ which is a limit operator (`IsLimit`). For every closed invariant $M$ the conclusion is `Tower.no_invariant_subspace` applied to the tower, $J$, the embedding proof, $T$, the limit proof, $M$ and the two hypotheses.

**D2.** `IspMinimal.ℓ2_separable`. No arguments. Statement: $\ell^2$ is a separable topological space, i.e. `TopologicalSpace.SeparableSpace` holds for the type $\ell^2$.

Proof. Let $S$ be the $\mathbb{C}$-span of the range of $i\mapsto e_i$. $S$ is dense: for $x\in\ell^2$ the partial sums $\sum_{i<N}$ of `lp.single` at $i$ with value $x_i$ converge to $x$ (`lp.hasSum_single`, then `HasSum.tendsto_sum_nat`), and each partial sum is in $S$ because the single with value $x_i$ equals $x_i\cdot e_i$ (`lp.single_smul`); conclude with `mem_closure_of_tendsto`. The range of a sequence is countable, hence separable, and so is its span (`Set.Countable.isSeparable`, `TopologicalSpace.IsSeparable.span`) and the closure of the span. Since that closure is everything, the whole space is separable (`TopologicalSpace.isSeparable_univ_iff`).

**D3.** `IspMinimal.ℓ2_not_finiteDimensional`. No arguments. Statement: $\ell^2$ is not finite dimensional over $\mathbb{C}$, i.e. the negation of `FiniteDimensional ℂ` applied to $\ell^2$.

Proof. The family $(e_i)_{i\in\mathbb{N}}$ is orthonormal: by `orthonormal_iff_ite` and `lp.inner_single_left` the inner product of $e_i$ and $e_j$ is $1$ if $i=j$ and $0$ otherwise. An orthonormal family is linearly independent, and a finite dimensional space has no infinite linearly independent family (`Module.Finite.not_linearIndependent_of_infinite`).

**D4.** `IspMinimal.theorem` (the declaration is literally named "theorem", written in the source with guillemets because the word is a keyword). No arguments. Statement: there exist a type $H$ in `Type`, a normed additive commutative group structure on $H$, a complex inner product space structure on $H$ (over that normed group structure), and a proof that $H$ is a complete space, such that the following conjunction holds:
$$\text{SeparableSpace}(H)\ \wedge\ \neg\,\text{FiniteDimensional}_{\mathbb{C}}(H)\ \wedge\ \exists\,T\in\mathcal{L}(H),\ \forall\,M\ \text{a subspace of }H,\ M\ \text{closed}\to\big(\forall x\in M,\ Tx\in M\big)\to M=\bot\vee M=\top .$$
Formally it is a four-fold existential: over $H$, then over three anonymous structure witnesses of types `NormedAddCommGroup H`, `InnerProductSpace ℂ H` and `CompleteSpace H` in this order, followed by the right nested conjunction of the three displayed properties, the last of which has the same shape as D1 with $H$ in place of $\ell^2$.

Proof. Take $H=\ell^2$ with its standard instances (found by instance inference), and use D2, D3 and D1 for the three conjuncts.
