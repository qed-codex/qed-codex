---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/SemiabelianSchemes/AbelianSchemeQuotients/IsAbelianScheme.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Semi.IsAbelianScheme"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a313c1c897358a3c08b0ffc667de395489d7bfd9cb46bab19d19bba4daf412c9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 1, "wrong": 2}
---

# Setting

The module is written in universe `u`, inside the namespace `ReciprocityTheory.ChartRestriction.G.Semi`. There is an implicit ambient variable `S : Scheme.{u}`. In declarations depending on `S`, the category `Over S` is the category of schemes over `S`; for an object `A` of `Over S`, the notation `A.hom` means its structural morphism to `S`. For a morphism `q` in an overcategory, `q.left` means its underlying morphism of schemes. The notation `𝟙_` denotes the monoidal unit, which in these overcategories is the terminal object, and `η` denotes the unit morphism of a group object. `IsMonHom` means morphism of monoid objects, and `IsCommMonObj` means commutative monoid object. `Spec (CommRingCat.of K)` denotes the spectrum of the field `K`. No new local notation is introduced. The three declarations below are a Prop-valued class, a data structure, and a Prop-valued class; no noncomputable definitions occur in this module.

# D1. `ReciprocityTheory.ChartRestriction.G.Semi.IsAbelianScheme`

This is a Prop-valued class on an object `A : Over S`, with an implicit instance `[GrpObj A]`. It has exactly the following fields, in order:

1. `comm`: `IsCommMonObj A`, meaning that `A` is a commutative monoid object for its given group-object structure.
2. `smooth`: `Smooth A.hom`, meaning that the structural morphism from `A` to `S` is smooth.
3. `proper`: `IsProper A.hom`, meaning that the structural morphism from `A` to `S` is proper.
4. `geomConnected`: `GeometricallyConnected A.hom`, meaning that the structural morphism from `A` to `S` is geometrically connected.

The class has no further fields and no data beyond these four propositions.

# D2. `ReciprocityTheory.ChartRestriction.G.Semi.TorusExtension`

This is a structure. Its parameters are:

- an implicit field `K : Type u`, with an implicit instance `[Field K]`;
- an explicit object `G : Over (Spec (CommRingCat.of K))`, with an implicit instance `[GrpObj G]`.

The structure has the following fields, in order:

1. `X`: a type in `Type u`.
2. `addCommGroup`: an instance field giving `AddCommGroup X`.
3. `free`: an instance field giving `Module.Free ℤ X`; thus `X` is a free module over the integers.
4. `finite`: an instance field giving `Module.Finite ℤ X`; thus `X` is a finite module over the integers. Together with the previous fields, `X` is a finite free abelian group, i.e. a finite free `ℤ`-module.
5. `B`: an object of `Over (Spec (CommRingCat.of K))`.
6. `grpB`: an instance field giving `GrpObj B`.
7. `isAbelian`: a proof that `B` is an abelian scheme in the sense of D1, using the group-object structure `grpB`.
8. `q`: a morphism `G ⟶ B` in the overcategory over `Spec (CommRingCat.of K)`.
9. `q_hom`: a proof that `q` is a morphism of monoid objects, i.e. `IsMonHom q`.
10. `q_flat`: a proof that the underlying scheme morphism `q.left` is flat.
11. `q_surjective`: a proof that the underlying scheme morphism `q.left` is surjective.
12. `q_quasiCompact`: a proof that the underlying scheme morphism `q.left` is quasi-compact.
13. `i`: a morphism
    

$$
\operatorname{splitTorus}(\operatorname{Spec}K, X) \longrightarrow G
$$

    in the overcategory over `Spec K`, where the split torus is taken with its standard group-object structure.
14. `i_hom`: a proof that `i` is a morphism of monoid objects, i.e. `IsMonHom i`.
15. `isKernel`: a proof that the square
    

$$
\begin{array}{ccc}
    \operatorname{splitTorus}(\operatorname{Spec}K, X) & \xrightarrow{i} & G\\
    \downarrow{\operatorname{toUnit}} & & \downarrow{q}\\
    \mathbf{1} & \xrightarrow{\eta} & B
    \end{array}
$$

    is a pullback square. Here `toUnit` is the unique morphism from the split torus object to the terminal/monoidal unit object of the overcategory, and `η` is the unit morphism of the group object `B`. Equivalently, the split torus is identified as the kernel of `q` via the given pullback condition.

# D3. `ReciprocityTheory.ChartRestriction.G.Semi.IsSemiAbelian`

This is a Prop-valued class on an object `G : Over S`, with an implicit instance `[GrpObj G]`. It has exactly the following fields, in order:

1. `comm`: `IsCommMonObj G`, meaning that `G` is a commutative monoid object.
2. `smooth`: `Smooth G.hom`, meaning that the structural morphism from `G` to `S` is smooth.
3. `separated`: `IsSeparated G.hom`, meaning that the structural morphism from `G` to `S` is separated.
4. `quasiCompact`: `QuasiCompact G.hom`, meaning that the structural morphism from `G` to `S` is quasi-compact.
5. `geomConnected`: `GeometricallyConnected G.hom`, meaning that the structural morphism from `G` to `S` is geometrically connected.
6. `fibres`: for every type `Ω : Type u` equipped with a field structure `[Field Ω]` and an algebraically closed field structure `[IsAlgClosed Ω]`, and for every morphism
   

$$
p : \operatorname{Spec}(\Omega) \longrightarrow S,
$$

   the pullback `(Over.pullback p).obj G`, considered with its induced group-object structure over `Spec Ω`, admits a torus extension in the sense of D2. Formally, this field asserts
   

$$
\operatorname{Nonempty}\bigl(\operatorname{TorusExtension}((\operatorname{Over.pullback}\ p).\mathrm{obj}\ G)\bigr).
$$

   The field `Ω` is required to lie in `Type u`.

The class has no further fields.
