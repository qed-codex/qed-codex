---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/CovolPos.lean"
declarations: ["Formalism.F.covol_pos'", "Formalism.F.covol_basic_properties"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6eb2f9e32b04419160f8fe98b68a1e8b4152f655fca91022e5cedf400ebff5b7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 2, "wrong": 2}
---

# Setting

The module is a `noncomputable` section in the namespace `Formalism.F`, with `Module` and `Submodule` opened. It introduces no global variables, definitions, structures, classes, or instances; it contains only the four theorems below. Every type written as `Type*` is universe-polymorphic: it may lie in an arbitrary universe, not necessarily in `Type` specifically. The symbols $\mathbb R$ and $\mathbb Z$ denote the real and integer numbers, $\operatorname{span}_{\mathbb Z}$ denotes the $\mathbb Z$-submodule span, $\|x\|$ denotes the norm, and $\bot$ denotes the bottom submodule. The reference declarations `Formalism.F.covol`, `Formalism.F.CovolPos`, `Formalism.F.CovolBasic`, and `Formalism.F.covol_eq_gram` are used with their given meanings.

## D1. `Formalism.F.linearIndependent_coe_basis`

Let $E$ be a type in an arbitrary universe equipped with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`. Let $L$ be a $\mathbb Z$-submodule of $E$. Assume $L$ has the discrete topology; this is an instance argument named `hL`. Let $\iota$ be a finite type in an arbitrary universe, and let $b$ be a $\mathbb Z$-basis of $L$ indexed by $\iota$. Then the family $i\mapsto b_i$, where each $b_i\in L$ is regarded as an element of $E$, is linearly independent over $\mathbb R$.

Parameters: $L$ is explicit, $b$ is explicit, $E$ and $\iota$ are implicit, and the discrete-topology assumption on $L$ is an implicit instance argument. Only finiteness of $\iota$ is assumed.

Proof. The proof uses classical logic. It forms $V=\operatorname{span}_{\mathbb R}L$ inside $E$, and lets $L'$ be the preimage of $L$ under the inclusion $V\to E$, regarded as a $\mathbb Z$-submodule of $V$. There is a $\mathbb Z$-linear equivalence between $L$ and $L'$, so they have the same $\mathbb Z$-rank. The submodule $L'$ is shown to be discrete via a continuous injective map to $L$. It is also shown to be a $\mathbb Z$-lattice in $V$, because the $\mathbb R$-span of $L'$ is all of $V$. Using `ZLattice.rank` for $L'$, the $\mathbb Z$-rank of $L'$ equals the $\mathbb R$-dimension of $V$. Since $b$ is a $\mathbb Z$-basis of $L$, this gives $\operatorname{card}\iota=\dim_{\mathbb R}V$. The image of the equality $b$ spans $L$ under the inclusion $L\subseteq E$ gives that the $\mathbb Z$-span of the family $(b_i)$ in $E$ is exactly $L$. Consequently its $\mathbb R$-span is $V$. Finally, the criterion `linearIndependent_iff_card_eq_finrank_span` is applied: a finite family is $\mathbb R$-linearly independent exactly when its cardinality equals the $\mathbb R$-dimension of its $\mathbb R$-span. The required equality is precisely $\operatorname{card}\iota=\dim_{\mathbb R}V$.

## D2. `Formalism.F.covol_pos'`

This theorem has no explicit parameters and proves the universe-polymorphic proposition `Formalism.F.CovolPos`. In unfolded form it states: for every type $E$ in an arbitrary universe equipped with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodule $L\subseteq E$, if $L$ has the discrete topology, then

$$
0<\operatorname{covol}(L).
$$

Proof. The proof introduces $E$, its instances, $L$, and the discrete-topology hypothesis, and makes the latter a local instance. It applies `Formalism.F.covol_eq_gram` to $L$ using the finite $\mathbb Z$-basis of $L$ indexed by $\operatorname{Fin}(\operatorname{finrank}_{\mathbb Z}L)$. Thus $\operatorname{covol}(L)$ is rewritten as the square root of the determinant of the Gram matrix of the coerced basis vectors. By D1, `Formalism.F.linearIndependent_coe_basis`, those coerced basis vectors are $\mathbb R$-linearly independent. Hence their Gram matrix is positive definite by `Matrix.posDef_gram_of_linearIndependent`, and a positive definite matrix has positive determinant. The square root of a positive real is positive, so $\operatorname{covol}(L)>0$.

## D3. `Formalism.F.discreteTopology_span_singleton`

Let $E$ be a type in an arbitrary universe equipped with `NormedAddCommGroup E` and `InnerProductSpace ℝ E`; no finite-dimensionality is assumed. Let $v\in E$ be nonzero. Then the $\mathbb Z$-submodule $\operatorname{span}_{\mathbb Z}\{v\}$, with the subspace topology inherited from $E$, has the discrete topology. The element $v$ is implicit and the hypothesis $v\ne 0$ is explicit.

Proof. Since $v\ne0$, its norm is positive. The proof uses the criterion that a topological additive group is discrete if and only if the singleton of zero is open, namely `discreteTopology_iff_isOpen_singleton_zero`. Inside the subtype $\operatorname{span}_{\mathbb Z}\{v\}$, it proves

$$
\{0\}=\{x\in \operatorname{span}_{\mathbb Z}\{v\}:\|x\|<\|v\|\},
$$

i.e. the singleton of zero is exactly the open ball of radius $\|v\|$ around zero. For the nontrivial inclusion, an element of the span has the form $n v$ for some integer $n$. The inequality $\|n v\|<\|v\|$ becomes $|n|\,\|v\|<\|v\|$, hence $|n|<1$ because $\|v\|>0$. Since $n$ is an integer, $n=0$, so the element is zero. Thus the singleton of zero is an open ball and is open, giving the discrete topology.

## D4. `Formalism.F.covol_basic_properties`

This theorem has no explicit parameters and proves the universe-polymorphic proposition `Formalism.F.CovolBasic`. In unfolded form it states: for every type $E$ in an arbitrary universe equipped with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, the following conjunction holds:

$$
\operatorname{covol}(\bot)=1,
$$

and for every $v\in E$, if $v\ne0$, then

$$
\operatorname{covol}\bigl(\operatorname{span}_{\mathbb Z}\{v\}\bigr)=\|v\|.
$$

Here $\bot$ is the bottom $\mathbb Z$-submodule of $E$.

Proof. For the first conjunct, the bottom submodule has the discrete topology automatically. The proof applies `Formalism.F.covol_eq_gram` to $\bot$ with the empty basis indexed by `Fin 0`. The corresponding Gram matrix is the empty matrix, whose determinant is $1$. Therefore $\operatorname{covol}(\bot)=\sqrt{1}=1$.

For the second conjunct, let $v\ne0$. By D3, `Formalism.F.discreteTopology_span_singleton`, the submodule $\operatorname{span}_{\mathbb Z}\{v\}$ has the discrete topology. The constant one-element family $v$ is first shown to be $\mathbb R$-linearly independent using $v\ne0$, and then it is restricted to a $\mathbb Z$-linearly independent family. From this, `Basis.span` gives a $\mathbb Z$-basis of the $\mathbb Z$-span of the constant range; transporting along the equality of that span with $\operatorname{span}_{\mathbb Z}\{v\}$ gives a $\mathbb Z$-basis $b$ indexed by `Unit` of the desired submodule. The underlying $E$-valued family of $b$ is constantly $v$. Applying `Formalism.F.covol_eq_gram` with this basis rewrites the covolume as the square root of the determinant of a $1\times1$ Gram matrix. Its only entry is the real inner product of $v$ with itself, which equals $\|v\|^2$. The determinant of a $1\times1$ matrix is that entry, so the covolume is $\sqrt{\|v\|^2}$. Since norms are nonnegative, this equals $\|v\|$.
