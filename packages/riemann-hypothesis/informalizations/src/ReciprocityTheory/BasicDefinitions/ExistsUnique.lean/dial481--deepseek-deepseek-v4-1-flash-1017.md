---
module: "src/ReciprocityTheory/BasicDefinitions/ExistsUnique.lean"
declarations: ["ReciprocityTheory.Def.PS", "ReciprocityTheory.Def.Pattern", "ReciprocityTheory.Def.Pattern.full", "ReciprocityTheory.Def.Pattern.upper", "ReciprocityTheory.Def.Pattern.diag", "ReciprocityTheory.Def.Pattern.Mem", "ReciprocityTheory.Def.IsResidual", "ReciprocityTheory.Def.MazurFin"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5ada692d0ec19bc0b2c10eff8f27b79a35c1708dee946e226aced8c90afee6a0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 2, "verified": 8, "wrong": 3}
---

# Setting

All declarations are in the namespace `ReciprocityTheory.Def`. The module uses universe variables `u`, `v`, `w`, and `w'`, and opens the `IsLocalRing` and `Matrix` namespaces. No declaration is marked noncomputable.

The class `IsCNL` has fields `noeth`, `complete`, and `localHom` registered as typeclass instances; its field `resSurj` is not registered as an instance.

In the `Pattern` namespace, `n` is an implicit natural-number variable for `Mem` and `mat`; `full`, `upper`, and `diag` take `n` explicitly. The structure `Pattern n` itself lies in `Type`, not in an arbitrary universe. The abbreviation `PS` returns a type in `Type u`.

In the `Lift` section, `O` is an explicit commutative local ring, `G` is an implicit group with a topology, and `n` is an implicit natural number. Individual declarations below state only the assumptions that actually occur in their types.

## D1. `ReciprocityTheory.Def.IsCNL`

This is a Prop-valued class. Its explicit parameters are a type `O` in universe `u` and a type `A` in universe `w`. Its implicit assumptions are that `O` is a commutative ring, that `O` is a local ring, that `A` is a commutative ring, that `A` is a local ring, and that `A` is an `O`-algebra.

Its fields, in order, are:

1. `noeth`: `A` is a Noetherian ring.
2. `complete`: `A` is complete for the adic topology defined by its maximal ideal.
3. `localHom`: the algebra map from `O` to `A` is a local ring homomorphism.
4. `resSurj`: the map from `O` to the residue field of `A`, sending `x` to the residue of the image of `x` under the algebra map, is surjective.

The first three fields are registered as instances; the fourth is not.

## D2. `ReciprocityTheory.Def.PS`

This is an abbreviation. It takes an explicit type `O` in universe `u`, an implicit commutative ring structure on `O`, and an explicit natural number `a`. It is definitionally the type of multivariate formal power series in the `a` variables indexed by the finite set with `a` elements, with coefficients in `O`. Its result lies in `Type u`.

## D3. `ReciprocityTheory.Def.Pattern`

This is a structure with explicit parameter `n : ℕ`. It lies in `Type`. Its fields, in order, are:

1. `rel`: a binary relation on the finite index set with `n` elements.
2. `refl`: a proof that `rel` is reflexive: for every index `i`, `rel i i` holds.
3. `trans`: a proof that `rel` is transitive: for all indices `i`, `j`, `l`, if `rel i j` and `rel j l` hold, then `rel i l` holds.

Thus a pattern is a reflexive transitive relation on an `n`-element finite index set.

## D4. `ReciprocityTheory.Def.Pattern.full`

For explicit `n : ℕ`, `full n` is the pattern on the `n`-element index set whose relation is always true. Its reflexivity and transitivity proofs are trivial. This is the full or universal pattern.

## D5. `ReciprocityTheory.Def.Pattern.upper`

For explicit `n : ℕ`, `upper n` is the pattern whose relation is the usual order `i ≤ j` on the `n`-element index set. Reflexivity is the reflexivity of `≤`, and transitivity is the transitivity of `≤`. This is the upper-triangular pattern.

## D6. `ReciprocityTheory.Def.Pattern.diag`

For explicit `n : ℕ`, `diag n` is the pattern whose relation is equality `i = j`. Reflexivity is equality reflexivity, and transitivity is transitivity of equality. This is the diagonal pattern.

## D7. `ReciprocityTheory.Def.Pattern.Mem`

Let `n` be implicit, let `S : Pattern n` be explicit, let `A` be an implicit type in an arbitrary universe with a zero element, and let `X` be an explicit `n × n` matrix over `A`. Then `S.Mem X` is the proposition:

for all indices `i` and `j`, if the relation `S.rel i j` does not hold, then the entry `X i j` is zero.

Thus `X` has zero entries outside the relation prescribed by `S`.

## D8. `ReciprocityTheory.Def.Pattern.mat`

Let `n` be implicit, let `S : Pattern n` be explicit, and let `A` be an explicit type in an arbitrary universe with an implicit commutative ring structure. Then `S.mat A` is the `A`-submodule of the module of `n × n` matrices over `A` whose carrier is the set of matrices satisfying `S.Mem`.

The submodule conditions are proved entrywise:

- If `X` and `Y` satisfy `S.Mem`, then at every pair of indices where `S.rel` fails, both corresponding entries of `X` and `Y` are zero, so the corresponding entry of `X + Y` is zero.
- The zero matrix satisfies `S.Mem`.
- If `X` satisfies `S.Mem` and `c` is an element of `A`, then at every pair of indices where `S.rel` fails, the corresponding entry of `X` is zero, so the corresponding entry of `c • X` is zero.

## D9. `ReciprocityTheory.Def.IsResidual`

This is a Prop-valued structure. Its parameters, in order, are:

- `O`, explicit, a type in universe `u`, with implicit commutative ring and local ring structures.
- `G`, implicit, a type in universe `v`, with implicit group and topological space structures.
- `n`, implicit, a natural number.
- `S : Pattern n`, explicit.
- `rbar`, explicit, a monoid homomorphism from `G` to the general linear group of `n × n` matrices over the residue field of `O`.

Its fields, in order, are:

1. `cont`: the set of elements `g` of `G` such that `rbar g` is the identity is open in `G`.
2. `mem`: for every `g` in `G`, the underlying matrix of `rbar g` satisfies `S.Mem`.

## D10. `ReciprocityTheory.Def.IsLift`

This is a Prop-valued structure. Its parameters, in order, are:

- `O`, explicit, a type in universe `u`, with implicit commutative ring and local ring structures.
- `G`, implicit, a type in universe `v`, with implicit group and topological space structures.
- `n`, implicit, a natural number.
- `S : Pattern n`, explicit.
- `rbar`, explicit, a monoid homomorphism from `G` to the general linear group of `n × n` matrices over the residue field of `O`.
- `A`, implicit, a type in universe `w`, with implicit assumptions that `A` is a commutative ring, that `A` is a local ring, that `A` is an `O`-algebra, and that the algebra map from `O` to `A` is a local ring homomorphism.
- `ρ`, explicit, a monoid homomorphism from `G` to the general linear group of `n × n` matrices over `A`.

Its fields, in order, are:

1. `cont`: for every natural number `N`, the set of elements `g` of `G` such that, for all indices `i` and `j`, the entry `ρ(g)_{ij} - δ_{ij}` belongs to the `N`-th power of the maximal ideal of `A`, is open in `G`. Here `δ_{ij}` is the entry of the identity matrix.
2. `red`: for every `g` in `G`, reducing `ρ(g)` entrywise modulo the maximal ideal of `A` gives the same matrix as applying the residue-field map induced by the algebra map from `O` to `A` entrywise to `rbar(g)`.
3. `mem`: for every `g` in `G`, the underlying matrix of `ρ(g)` satisfies `S.Mem`.

## D11. `ReciprocityTheory.Def.push`

The ambient section fixes an explicit commutative local ring `O`; this declaration uses its commutative ring structure. The parameters are:

- `O`, explicit, the section’s commutative local ring.
- `G`, implicit, a group.
- `n`, implicit, a natural number.
- `A`, implicit, a type in universe `w` with a commutative ring structure and an `O`-algebra structure.
- `B`, implicit, a type in universe `w'` with a commutative ring structure and an `O`-algebra structure.
- `f`, explicit, an `O`-algebra homomorphism from `A` to `B`.
- `ρ`, explicit, a monoid homomorphism from `G` to the general linear group of `n × n` matrices over `A`.

The definition returns a monoid homomorphism from `G` to the general linear group of `n × n` matrices over `B`. It is obtained by applying `f` entrywise to the matrices in the image of `ρ`; equivalently, it is the composition of `ρ` with the map on general linear groups induced by the underlying ring homomorphism of `f`.

## D12. `ReciprocityTheory.Def.IsUniversal`

This is a Prop-valued structure. Its parameters, in order, are:

- `O`, explicit, a type in universe `u`, with implicit commutative ring and local ring structures.
- `G`, implicit, a type in universe `v`, with implicit group and topological space structures.
- `n`, implicit, a natural number.
- `S : Pattern n`, explicit.
- `rbar`, explicit, a monoid homomorphism from `G` to the general linear group of `n × n` matrices over the residue field of `O`.
- `R`, explicit, a type in universe `u`, with implicit assumptions that `R` is a commutative ring, that `R` is a local ring, that `R` is an `O`-algebra, and that `R` satisfies `IsCNL O R`.
- `ρu`, explicit, a monoid homomorphism from `G` to the general linear group of `n × n` matrices over `R`.

Its fields, in order, are:

1. `isLift`: `ρu` is a lift of `rbar` relative to the pattern `S`, i.e. `IsLift O S rbar ρu` holds.
2. `existsUnique`: for every type `A` in universe `u` equipped with a commutative ring structure, a local ring structure, an `O`-algebra structure, and an `IsCNL O A` structure, and for every monoid homomorphism `ρ` from `G` to the general linear group of `n × n` matrices over `A`, if `ρ` is a lift of `rbar` relative to `S`, then there exists a unique `O`-algebra homomorphism `f` from `R` to `A` such that pushing `ρu` along `f` equals `ρ`.

The quantifier over `A` is restricted to the same universe `u` as `O` and `R`.

## D13. `ReciprocityTheory.Def.MazurFin`

This definition takes an explicit natural number `p`, an explicit type `G` in universe `v`, and implicit assumptions that `G` is a group and has a topological space structure. It is a proposition asserting:

for every open subgroup `H` of `G`, the type of continuous monoid homomorphisms from `H` to the multiplicative version of the additive group $\mathbb{Z}/p\mathbb{Z}$ is finite.

Equivalently, every open subgroup of `G` has only finitely many continuous multiplicative characters valued in $\mathbb{Z}/p\mathbb{Z}$.
