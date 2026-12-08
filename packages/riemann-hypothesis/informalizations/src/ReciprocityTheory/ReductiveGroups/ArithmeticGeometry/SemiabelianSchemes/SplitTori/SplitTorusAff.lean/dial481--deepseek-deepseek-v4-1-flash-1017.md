---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/SemiabelianSchemes/SplitTori/SplitTorusAff.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Semi.ZU", "ReciprocityTheory.ChartRestriction.G.Semi.torusRing", "ReciprocityTheory.ChartRestriction.G.Semi.instHopfAlgebraCarrierTorusRing", "ReciprocityTheory.ChartRestriction.G.Semi.splitTorusAff"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "14ee5a6a0e3842b7d1f663bcc12e9ec388e5b43b86b5719879c8268818bfb1f6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 7, "verified": 4, "wrong": 1}
---

# Setting

Work in a single universe `u`. The module is in the namespace `ReciprocityTheory.ChartRestriction.G.Semi`. It opens the namespaces `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, and `AlgebraicGeometry`, and the scoped notation `CategoryTheory.Obj`. We write `CommRingCat.{u}` for the category of commutative rings whose underlying types lie in `Type u`, and `Scheme.{u}` for schemes in universe `u`. The symbol `Spec` denotes the scheme spectrum functor. For a scheme `S`, `Over S` is the slice category of schemes over `S`; `GrpObj G` means that `G` is a group object in that slice category. The monoidal unit `𝟙_ (Over S)` is the terminal object of `Over S`.

The type parameter `X` is always required to be an ordinary type in `Type u` with an `AddCommGroup` instance. The ring parameter `R` is an object of `CommRingCat.{u}`, so its underlying commutative ring lies in `Type u`. The scheme parameter `S` is an object of `Scheme.{u}`. A variable `{S : Scheme.{u}}` is introduced before D9 and is implicit in D9–D12.

The declarations marked noncomputable in the module are D2, D3, D4, D5, D6, D7, D8, D10, D11, and D12. D1 and D9 are not marked noncomputable.

## D1. `ReciprocityTheory.ChartRestriction.G.Semi.ZU`

This is an abbreviation with no parameters. It defines

$$
\mathrm{ZU} : \mathrm{CommRingCat}.{u}
$$

to be the commutative ring object obtained by packaging the universe-lifted integers:

$$
\mathrm{ZU} = \mathrm{CommRingCat.of}(\mathrm{ULift}.{u}\,\mathbb Z).
$$

Thus its underlying commutative ring is the copy of the integers lifted to `Type u`.

## D2. `ReciprocityTheory.ChartRestriction.G.Semi.torusRing`

This is a noncomputable abbreviation. Its parameters are:
- `R : CommRingCat.{u}`,
- `X : Type u`,
- an instance `[AddCommGroup X]`.

It returns an object of `CommRingCat.{u}`. The definition is

$$
\mathrm{torusRing}(R,X)
  =
  \mathrm{CommRingCat.of}(\mathrm{AddMonoidAlgebra}(R,X)).
$$

Here `R` is used through its underlying commutative ring. The underlying ring is the monoid algebra of the additive monoid `X` over the commutative ring underlying `R`, with basis symbols indexed by elements of `X` and multiplication corresponding to addition in `X`. Because `X` is an additive commutative group, this is a commutative ring.

## D3. `ReciprocityTheory.ChartRestriction.G.Semi.instHopfAlgebraCarrierTorusRing`

This is a noncomputable instance. Its parameters are the same as for D2:
- `R : CommRingCat.{u}`,
- `X : Type u`,
- `[AddCommGroup X]`.

It states that the underlying ring of `torusRing R X` has the structure of a Hopf algebra over the underlying commutative ring of `R`:

$$
\mathrm{HopfAlgebra}(R,\ \mathrm{torusRing}(R,X)).
$$

The proof is by definitional transport: the module uses `inferInstanceAs` to identify this with the existing Hopf algebra structure on `AddMonoidAlgebra R X`. No new Hopf algebra operations are defined here; the instance only records the already available structure.

## D4. `ReciprocityTheory.ChartRestriction.G.Semi.splitTorusAff`

This is a noncomputable abbreviation. Its parameters are:
- `R : CommRingCat.{u}`,
- `X : Type u`,
- `[AddCommGroup X]`.

It returns an object of the slice category `Over (Spec R)`:

$$
\mathrm{splitTorusAff}(R,X)
  =
  (\mathrm{Spec}(\mathrm{torusRing}(R,X))).\mathrm{asOver}(\mathrm{Spec}\,R).
$$

Thus the underlying scheme is `Spec` of the ring `torusRing R X`, equipped with its canonical structure morphism to `Spec R`. This structure morphism is the one determined by the `R`-algebra structure on `torusRing R X`.

## D5. `ReciprocityTheory.ChartRestriction.G.Semi.toZ`

This is a noncomputable definition. Its only explicit parameter is:
- `S : Scheme.{u}`.

It defines a morphism

$$
\mathrm{toZ}(S) : S \longrightarrow \mathrm{Spec}(\mathrm{ZU})
$$

by

$$
\mathrm{toZ}(S)
  =
  \mathrm{specULiftZIsTerminal}.\mathrm{from}(S).
$$

Here `Spec ZU` is a terminal object of `Scheme.{u}`, so `toZ S` is the unique morphism from `S` to that terminal scheme.

## D6. `ReciprocityTheory.ChartRestriction.G.Semi.splitTorus`

This is a noncomputable definition. Its parameters are:
- `S : Scheme.{u}`,
- `X : Type u`,
- `[AddCommGroup X]`.

It returns an object of `Over S`:

$$
\mathrm{splitTorus}(S,X)
  =
  (\mathrm{Over.pullback}(\mathrm{toZ}(S))).\mathrm{obj}
  \bigl(\mathrm{splitTorusAff}(\mathrm{ZU},X)\bigr).
$$

Thus `splitTorus S X` is obtained by base-changing the affine split torus `splitTorusAff ZU X` over `Spec ZU` along the terminal morphism `toZ S : S ⟶ Spec ZU`. Equivalently, it is the pullback/fiber product over `Spec ZU`, considered as an object over `S`.

## D7. `ReciprocityTheory.ChartRestriction.G.Semi.instGrpObjOverSchemeSplitTorus`

This is a noncomputable instance. Its parameters are:
- `S : Scheme.{u}`,
- `X : Type u`,
- `[AddCommGroup X]`.

It states that

$$
\mathrm{GrpObj}(\mathrm{splitTorus}(S,X))
$$

holds: the split torus over `S` associated to `X` is a group object in `Over S`.

The proof uses `Functor.grpObjObj`. The source object `splitTorusAff ZU X` is a group object over `Spec ZU` via its Hopf algebra structure from D3. The base-change functor `Over.pullback (toZ S)` transports this group object structure to its image `splitTorus S X` over `S`.

## D8. `ReciprocityTheory.ChartRestriction.G.Semi.Gm`

This is a noncomputable abbreviation. Its only explicit parameter is:
- `S : Scheme.{u}`.

It defines

$$
\mathrm{Gm}(S)
  =
  \mathrm{splitTorus}(S,\mathrm{ULift}.{u}\,\mathbb Z).
$$

Thus `Gm S` is the split torus over `S` associated to the additive commutative group `ULift.{u} ℤ`, i.e. the multiplicative group scheme over `S`. It is an object of `Over S`.

## D9. `ReciprocityTheory.ChartRestriction.G.Semi.characters`

This is a definition, not marked noncomputable. It uses the implicit scheme variable `{S : Scheme.{u}}`. Its explicit parameter is:
- `G : Over S`,
and it has the instance parameter:
- `[GrpObj G]`.

It defines a type in `Type u`:

$$
\mathrm{characters}(G)
  =
  \{\, f : G \longrightarrow \mathrm{Gm}(S) \mid \mathrm{IsMonHom}(f) \,\}.
$$

Here the morphism `f` is taken in the slice category `Over S`, and `Gm S` is regarded with its group object structure from D7. The predicate `IsMonHom f` records that `f` is a morphism of monoid objects. Thus `characters G` is the subtype of morphisms in `Over S` from `G` to `Gm S` that are monoid homomorphisms. No quotient or further equivalence is imposed.

## D10. `ReciprocityTheory.ChartRestriction.G.Semi.mulN`

This is a noncomputable definition. It uses the implicit scheme variable `{S : Scheme.{u}}`. Its explicit parameters are:
- `G : Over S`,
and it has the instance parameter:
- `[GrpObj G]`.

It defines a function

$$
\mathrm{mulN}(G) : \mathbb N \to (G \longrightarrow G),
$$

where the morphisms are in `Over S`. The definition is recursive:
- For `0`,
  

$$
\mathrm{mulN}(G,0)
    =
    \mathrm{toUnit}(G) \gg \eta.
$$

  Here `toUnit G : G ⟶ 𝟙_ (Over S)` is the unique morphism to the monoidal unit/terminal object, and `η : 𝟙_ (Over S) ⟶ G` is the unit of the group object `G`.
- For `n + 1`,
  

$$
\mathrm{mulN}(G,n+1)
    =
    \mathrm{lift}(\mathrm{mulN}(G,n),\ 1_G) \gg \mu.
$$

  Here `lift` is the canonical morphism into the product `G × G` in the Cartesian monoidal category `Over S`, and `μ : G × G ⟶ G` is the multiplication of the group object `G`.

Thus `mulN G n` is the `n`-th power endomorphism of the group object `G`; at `n = 0` it is the constant map to the identity.

## D11. `ReciprocityTheory.ChartRestriction.G.Semi.torsion`

This is a noncomputable definition. It uses the implicit scheme variable `{S : Scheme.{u}}`. Its explicit parameters are:
- `G : Over S`,
- `N : ℕ`,
and it has the instance parameter:
- `[GrpObj G]`.

It defines an object of `Over S`:

$$
\mathrm{torsion}(G,N)
  =
  \mathrm{pullback}\bigl(\mathrm{mulN}(G,N),\ \eta\bigr),
$$

where the pullback is taken in the category `Over S`, with the cospan

$$
G \xrightarrow{\mathrm{mulN}(G,N)} G
  \xleftarrow{\eta} 𝟙_(\mathrm{Over}\,S).
$$

Thus `torsion G N` is the pullback object expressing the kernel of the `N`-th power map. The module defines only this object; it does not assert an additional group object structure on it.

## D12. `ReciprocityTheory.ChartRestriction.G.Semi.torsion.ι`

This is a noncomputable definition. It uses the implicit scheme variable `{S : Scheme.{u}}`. Its explicit parameters are:
- `G : Over S`,
- `N : ℕ`,
and it has the instance parameter:
- `[GrpObj G]`.

It defines a morphism in `Over S`:

$$
\mathrm{torsion.ι}(G,N) : \mathrm{torsion}(G,N) \longrightarrow G.
$$

The definition is

$$
\mathrm{torsion.ι}(G,N)
  =
  \mathrm{pullback.fst}.
$$

That is, it is the first projection of the pullback square defining `torsion G N`. Although the name contains `ι`, the declaration itself asserts only this first pullback projection; no monomorphism or subgroup-object property is included.
