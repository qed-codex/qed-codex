---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/QkToAkU.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.QkToAkU"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1b3ce3646febd2429e482c8f8d81678d01b95ed559738fed5e280b8ab79338c9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a `noncomputable section` with `autoImplicit` disabled. All declarations are in the namespace `ReciprocityTheory.ChartRestriction.G.Out`. The module opens `CategoryTheory`, `CategoryTheory.Limits`, `AlgebraicGeometry`, `MonoidalCategory`, `CartesianMonoidalCategory`, and `MonObj`; inside the namespace it also opens `Semi`. It uses the local instance `Over.cartesianMonoidalCategory`. No module-wide variables or notation are introduced.

The parameters $R$ and $F$ appearing in D1 are ordinary types in `Type` (universe 0). The definition D1 is noncomputable.

## D1. `ReciprocityTheory.ChartRestriction.G.Out.QkToAkU`

This is a definition, not a theorem. It takes the following parameters, in order.

1. Implicit $R : \mathrm{Type}$, with assumptions `[CommRing R]` and `[IsDomain R]`.
2. Implicit $I : \mathrm{Ideal}(R)$.
3. Implicit $D : \mathrm{DegData}(R,I)$.
4. Implicit $A : \mathrm{PolAV}(\operatorname{Spec}(\operatorname{CommRingCat.of}(\operatorname{FractionRing} R)))$.
5. Implicit $G : \mathrm{Over}(\operatorname{Spec}(\operatorname{CommRingCat.of} R))$, with assumptions `[GrpObj G]` and `[IsCommMonObj G]`.
6. Explicit $U : \mathrm{UnifPre}(I,D,A,G)$.
7. Explicit $F : \mathrm{Type}$, with assumptions `[Field F]` and `[Algebra (FractionRing R) F]`.
8. Explicit $k : \mathbb{N}$.
9. Explicit $p : \mathrm{QkPt}(D.\mathrm{toPre},F,k)$.
10. Explicit $x : \mathrm{TFK}_R(F) \to A.A$, a morphism in the over category over $\operatorname{Spec}(\operatorname{FractionRing} R)$.

It returns a proposition.

The proposition `QkToAkU(U,F,k,p,x)` is defined as follows. Let $w$ range over isomorphisms of line-bundle structures

$$
w : \mathrm{LB.Iso}\bigl(A.L.\mathrm{pull}(U.\mathrm{gen}.\mathrm{hom}.\mathrm{left}),\;
U.LG.L.\mathrm{pull}(\operatorname{pullback}.\mathrm{fst}(G.\mathrm{hom},jK_R))\bigr).
$$

For every such $w$, if $w$ is generating, i.e. if `w.IsGen` holds, then the predicate

$$
\operatorname{QkToAk}\bigl(D.\mathrm{toPre},\,F,\,A,\,k,\,
U.\mathrm{ExpandsF}(F,k,w),\,p,\,x\bigr)
$$

holds.

Here $U.\mathrm{ExpandsF}(F,k,w)$ is the binary predicate obtained by fixing $k$ and $w$ in `UnifPre.ExpandsF`: it takes a section of the $k$-th power line bundle on $\mathrm{TFK}_R(F)$ and a family over $D.\mathrm{toPre}$, and returns a proposition. Thus the definition says: for every generating isomorphism $w$ between the two pulled-back line-bundle structures, the relation `QkToAk` holds for the predicate `ExpandsF` specialised to that $w$, with the point $p$ and the morphism $x$.

There is no proof; the declaration is a definition by universal quantification.
