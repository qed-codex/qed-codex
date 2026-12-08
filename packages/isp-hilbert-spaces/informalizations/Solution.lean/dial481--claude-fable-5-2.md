---
module: "Solution.lean"
declarations: []
author: "dial481"
writer: "claude-fable-5-2"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b2d01e97b357a9e613a2a10873a61150d0f49b3a9669638ed505e1e821d11224", "reformalizer": "gpt-6.2-sol", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

This is the top level module of the development. It contains three theorems and no definitions: each one says that a proposition fixed in the statement file is proved (or refuted) by the main results of the construction. All of Mathlib is imported, together with the two project files quoted in the context.

From the namespace `Statement` we use the abbreviation `Statement.L2` (the space $\ell^2$ of square summable complex sequences, the Mathlib `lp` space with exponent $2$) and three propositions: `Statement.OnL2` (some bounded operator on $\ell^2$ has only the trivial closed invariant subspaces), `Statement.ISP` (the invariant subspace problem as a positive claim: on every complete separable complex inner product space $H$ that is not finite dimensional, every bounded operator $T$ has a closed subspace $M$ with $M\neq\bot$, $M\neq\top$ and $Tx\in M$ for all $x\in M$), and `Statement.HilbertSpaceForm` (there is a separable, not finite dimensional, complete complex inner product space with a bounded operator having only the trivial closed invariant subspaces).

From the namespace `IspMinimal` we use four theorems: `IspMinimal.exists_no_invariant_subspace` (the existence of such an operator $T$ on the project's own abbreviation `IspMinimal.ℓ2`, which unfolds to the same `lp` space), `IspMinimal.ℓ2_separable`, `IspMinimal.ℓ2_not_finiteDimensional`, and the theorem literally named `IspMinimal.theorem`.

The three declarations are in the namespace `Solution`, and inside it the namespace `Statement` is opened, so the three propositions and the type are referred to by their short names. No other namespace is opened and no variables are declared. None of the three theorems takes any argument.

# The three theorems

**D1.** `Solution.onL2`. The statement is exactly the proposition `OnL2` of the statement file: there is a continuous linear operator $T$ on $\ell^2$ such that every subspace $M$ of $\ell^2$ which is closed and satisfies $Tx\in M$ for all $x\in M$ is either $\bot$ or $\top$.

Proof. It is the term `IspMinimal.exists_no_invariant_subspace` itself. The two spellings of $\ell^2$ are reducible abbreviations for the same `lp` type, so the statement of that theorem agrees with `OnL2` up to unfolding.

**D2.** `Solution.not_ISP`. The statement is the negation of the proposition `ISP`: it is false that every bounded operator on every infinite dimensional separable complex Hilbert space has a nontrivial closed invariant subspace.

Proof. Assume $h$ is a proof of `ISP`. Take $T$ and its property $h_T$ from `IspMinimal.exists_no_invariant_subspace`. Bring `IspMinimal.ℓ2_separable` into the local context so that the separability instance for $\ell^2$ is available. Apply $h$ to the type `L2` (the instances for normed group, inner product, completeness and separability are found by inference, the last one from the local hypothesis), to the proof `IspMinimal.ℓ2_not_finiteDimensional` that it is not finite dimensional, and to $T$. This gives a subspace $M$ with four properties: $M$ closed, $M\neq\bot$, $M\neq\top$, and $M$ invariant under $T$. Apply $h_T$ to $M$, its closedness and its invariance: $M=\bot$ or $M=\top$. The first case contradicts the second property and the second case contradicts the third.

**D3.** `Solution.hilbert_space_form`. The statement is exactly the proposition `HilbertSpaceForm` of the statement file: there exist a type $H$ with a normed additive commutative group structure, a complex inner product space structure and completeness, such that $H$ is separable, $H$ is not finite dimensional over $\mathbb{C}$, and some continuous linear operator on $H$ has only $\bot$ and $\top$ as closed invariant subspaces.

Proof. It is the term `IspMinimal.theorem` itself, whose statement is the same four-fold existential.
