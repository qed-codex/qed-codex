---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/CharacterExtendScalarsRep.lean"
declarations: ["GlobalTheory.BI.extendScalarsRep", "GlobalTheory.BI.character_extendScalarsRep", "GlobalTheory.BI.isChar_baseChange"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "654f4984e5095a2872e1d6dffce9bcd476e7da7addecdada536d1a65b605d8c4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is written in the namespace `GlobalTheory.BI`, with that same namespace opened, and lies in a noncomputable section. No global variables or notation are introduced. All type parameters named $K,L,G$ are ordinary types in `Type` (universe $0$), not universe-polymorphic. The assumptions used are that $K$ and $L$ are fields, that $L$ is a $K$-algebra via `Algebra K L`, and that $G$ is a group. Natural numbers $n$ are used as dimensions, and `Fin n → K` and `Fin n → L` are the standard coordinate vector spaces over $K$ and $L$. The existing predicate `GlobalTheory.BI.IsChar` and Mathlib’s representation, matrix, linear-map, and trace notions are used. The definition below is noncomputable.

## D1. `GlobalTheory.BI.extendScalarsRep`

This is a noncomputable definition. Its parameters, in order, are:

- explicit $K : \text{Type}$ with implicit instance `Field K`;
- explicit $L : \text{Type}$ with implicit instance `Field L`;
- implicit instance `Algebra K L`;
- implicit $G : \text{Type}$ with implicit instance `Group G`;
- implicit $n : \mathbb{N}$;
- explicit $\rho : \text{Representation } K\ G\ (\text{Fin } n \to K)$.

It returns a representation

$$
\text{Representation } L\ G\ (\text{Fin } n \to L).
$$

For each $g \in G$, the underlying $L$-linear endomorphism of $\text{Fin } n \to L$ is defined as follows. Take the $K$-linear endomorphism $\rho(g)$ of $\text{Fin } n \to K$. Form its matrix in the standard basis using `LinearMap.toMatrix'`. Apply the algebra map $K \to L$ entrywise to this matrix. Finally interpret the resulting $L$-matrix as an $L$-linear endomorphism of $\text{Fin } n \to L$ using `Matrix.toLin'`.

The resulting representation has the usual two proof fields. The identity field shows that this construction sends the identity endomorphism to the identity endomorphism; it uses the identity law for $\rho$, compatibility of `LinearMap.toMatrix'` with the identity, compatibility of entrywise matrix mapping with the identity matrix, and compatibility of `Matrix.toLin'` with the identity. The multiplication field shows that this construction sends products to products; it uses the multiplication law for $\rho$, compatibility of `LinearMap.toMatrix'` with composition, compatibility of entrywise matrix mapping with matrix multiplication, and compatibility of `Matrix.toLin'` with matrix multiplication.

## D2. `GlobalTheory.BI.character_extendScalarsRep`

This theorem states that for all parameters as in the previous definition, and for every $g \in G$,

$$
(\text{extendScalarsRep } K\ L\ \rho).\text{character}(g)
=
\text{algebraMap } K\ L\ \bigl(\rho.\text{character}(g)\bigr).
$$

The explicit parameters are $K,L,\rho,g$; the parameters $G$ and $n$ are implicit; the field, algebra, and group assumptions are instance arguments. All types $K,L,G$ lie in `Type`.

The proof compares traces. Let

$$
M = \text{LinearMap.toMatrix'}(\rho(g)).
$$

First, the character of the extended representation at $g$ is the trace over $L$ of the linear map represented by the entrywise-mapped matrix $M$ with entries mapped by `algebraMap K L`. By `Matrix.trace_toLin'_eq`, this trace equals the trace of the entrywise-mapped matrix itself. Second, the original character of $\rho$ at $g$ is the trace over $K$ of $\rho(g)$; using the inverse relationship between `Matrix.toLin'` and `LinearMap.toMatrix'` together with `Matrix.trace_toLin'_eq`, this equals the trace of $M$. Substituting these two descriptions reduces the claim to the statement that taking the trace of the entrywise image of a matrix under `algebraMap K L` is the same as applying `algebraMap K L` to the original trace. This follows because the trace is the sum of the diagonal entries and the algebra map preserves finite sums, using `Matrix.trace` and `map_sum`.

## D3. `GlobalTheory.BI.isChar_baseChange`

This theorem states, for all $K,L,G$ with $K$ and $L$ fields, $L$ a $K$-algebra, and $G$ a group, and for every function $\chi : G \to L$,

$$
\text{IsChar } K\ L\ \chi \implies \text{IsChar } L\ L\ \chi.
$$

Here $K,L,G$ are explicit type parameters in `Type`, the field/algebra/group assumptions are instance arguments, and $\chi$ is explicit. The hypothesis is `IsChar K L χ`; the conclusion is `IsChar L L χ`. No positivity condition on the dimension is assumed.

The proof starts with a witness for `IsChar K L χ`, consisting of a natural number $n$, a representation $\rho : \text{Representation } K\ G\ (\text{Fin } n \to K)$, and a proof that for every $g \in G$,

$$
\chi(g) = \text{algebraMap } K\ L\ (\rho.\text{character}(g)).
$$

It uses the same $n$ and replaces $\rho$ by the extended representation

$$
\sigma = \text{extendScalarsRep } K\ L\ \rho
$$

over $L$. For each $g$, the previous theorem gives

$$
\sigma.\text{character}(g)
=
\text{algebraMap } K\ L\ (\rho.\text{character}(g)).
$$

Combining this with the witness equality gives $\chi(g)=\sigma.\text{character}(g)$. Since the conclusion `IsChar L L χ` compares with `algebraMap L L (σ.character g)`, and the algebra map from $L$ to itself is the identity, this is exactly the required equality. Thus $n$ and $\sigma$ witness `IsChar L L χ`.
