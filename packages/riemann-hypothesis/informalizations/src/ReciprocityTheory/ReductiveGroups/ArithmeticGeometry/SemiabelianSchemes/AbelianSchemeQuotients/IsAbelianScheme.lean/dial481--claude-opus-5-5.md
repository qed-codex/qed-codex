---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/SemiabelianSchemes/AbelianSchemeQuotients/IsAbelianScheme.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Semi.IsAbelianScheme", "ReciprocityTheory.ChartRestriction.G.Semi.TorusExtension", "ReciprocityTheory.ChartRestriction.G.Semi.IsSemiAbelian"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "315bee61fe9705c3c2e6249a4c73766449621b253cfaebd07ec6b8fb4198aa93", "reformalizer": "gpt-6.2-sol", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. A universe variable $u$ is declared. Opened: `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `AlgebraicGeometry`, and the scoped notation of `CategoryTheory.Obj` (so that for a monoid object $M$, `η` denotes its unit from the monoidal unit `𝟙_` and `μ` its multiplication). Targets are in the namespace `ReciprocityTheory.ChartRestriction.G.Semi`. There is one section variable: an implicit scheme $S$ in `Scheme.{u}`; it is included only in declarations that mention $S$.

Group objects: for an object $G$ of the over-category `Over S`, `[GrpObj G]` is a group-object structure with respect to the cartesian monoidal structure (fibre products over the base). `IsCommMonObj G` says it is commutative; `IsMonHom f` says a morphism of group objects respects the structure; `G.hom` is the structure morphism to the base and `f.left` is the underlying morphism of schemes of a morphism $f$ in `Over`. For a field $K$, `Spec (.of K)` means the spectrum of $K$ seen as a commutative ring (`CommRingCat.of K`).

From the context: `splitTorus T X`, for a scheme $T$ and an abelian group $X$ (in `Type u`), is the split torus over $T$ with character group $X$ (the base change from $\mathrm{Spec}\,\mathbb{Z}$ of the spectrum of the group ring of $X$), as an object of `Over T` carrying a group-object instance.

## D1. `ReciprocityTheory.ChartRestriction.G.Semi.IsAbelianScheme`

A `class` valued in `Prop`. Parameters: implicit scheme $S$ (`Scheme.{u}`); explicit object $A$ of `Over S`; instance `[GrpObj A]`. Fields:

* `comm` : `IsCommMonObj A` (the group law is commutative);
* `smooth` : the structure morphism `A.hom` is smooth (`Smooth`);
* `proper` : `A.hom` is proper (`IsProper`);
* `geomConnected` : `A.hom` has geometrically connected fibres (`GeometricallyConnected`).

So an abelian scheme over $S$ is a smooth proper commutative group scheme with geometrically connected fibres.

## D2. `ReciprocityTheory.ChartRestriction.G.Semi.TorusExtension`

A `structure` (data, not a proposition). Parameters: implicit type $K$ in `Type u` with instance `[Field K]`; explicit object $G$ of `Over (Spec (.of K))`; instance `[GrpObj G]`. (The section variable $S$ is not used.) It records a presentation of $G$ as an extension of an abelian variety by a split torus over the field $K$. Fields, in order:

1. `X` : a type in `Type u` (the character lattice);
2. `addCommGroup` : an instance-implicit field, `AddCommGroup X`;
3. `free` : instance-implicit, `X` is a free $\mathbb{Z}$-module (`Module.Free ℤ X`);
4. `finite` : instance-implicit, `X` is a finitely generated $\mathbb{Z}$-module (`Module.Finite ℤ X`);
5. `B` : an object of `Over (Spec (.of K))`;
6. `grpB` : instance-implicit, a group-object structure on `B`;
7. `isAbelian` : `IsAbelianScheme B`;
8. `q` : a morphism from $G$ to `B` (in `Over`);
9. `q_hom` : `IsMonHom q`;
10. `q_flat` : the underlying scheme morphism `q.left` is flat (`Flat`);
11. `q_surjective` : `q.left` is surjective (`Surjective`);
12. `q_quasiCompact` : `q.left` is quasi-compact (`QuasiCompact`);
13. `i` : a morphism from the split torus `splitTorus` over `Spec (.of K)` with character group `X` to $G$;
14. `i_hom` : `IsMonHom i`;
15. `isKernel` : the square with top `i`, left the unique morphism `toUnit` (argument left as a placeholder) from the torus to the monoidal unit, right `q`, and bottom the unit `η` of `B` (typed as a morphism from the monoidal unit `𝟙_` of the over-category to `B`) is a pullback, `IsPullback` with arguments in the order `i`, `toUnit _`, `q`, `η`. That is, the torus is the kernel of `q`.

## D3. `ReciprocityTheory.ChartRestriction.G.Semi.IsSemiAbelian`

A `class` valued in `Prop`. Parameters: implicit scheme $S$ (`Scheme.{u}`); explicit object $G$ of `Over S`; instance `[GrpObj G]`. Fields:

* `comm` : `IsCommMonObj G`;
* `smooth` : `G.hom` is smooth;
* `separated` : `G.hom` is separated (`IsSeparated`);
* `quasiCompact` : `G.hom` is quasi-compact (`QuasiCompact`);
* `geomConnected` : `G.hom` is `GeometricallyConnected`;
* `fibres` : for every type $\Omega$ in `Type u` with instances `[Field Ω]` and `[IsAlgClosed Ω]`, and every morphism $p$ from `Spec (.of Ω)` to $S$, there exists (`Nonempty`) a `TorusExtension` of the base change of $G$ along $p$, that is, of the object obtained by applying the pullback functor `Over.pullback p` (via `.obj`) to $G$, with its induced group-object structure; here the field of `TorusExtension` is $\Omega$.

So a semi-abelian scheme is a smooth, separated, quasi-compact commutative group scheme with connected fibres each of whose geometric fibres is an extension of an abelian variety by a split torus.
