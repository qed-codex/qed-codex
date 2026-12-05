---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/QkToAkU.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.QkToAkU"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "10f1454e6d7bf0c84ce44eb2a4f18667b41cff10f9c7c6086bd6a1fb992175d7", "reformalizer": "gpt-6.2-sol", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file sets `autoImplicit` to false and starts a `noncomputable section`. It opens `CategoryTheory`, `CategoryTheory.Limits`, `AlgebraicGeometry`, `MonoidalCategory`, `CartesianMonoidalCategory` and `MonObj`, and makes `Over.cartesianMonoidalCategory` a local instance. The single target lives in the namespace `ReciprocityTheory.ChartRestriction.G.Out`, where `Semi` (that is, `ReciprocityTheory.ChartRestriction.G.Semi`, home of the cocycle line bundles `LB`) is opened. There are no section variables.

Context used (from other files of the same namespace):
* `DegData R I` is degeneration data over a domain $R$ with an ideal $I$; its field `toPre` is a `DegPre R`.
* `PolAV S` is a polarized abelian scheme over $S$. Its fields include the group object `A` (in `Over S`) and the line bundle `L : LB A.left`.
* `UnifPre I D A G` is a "uniformization pre-datum". It relates a group object $G$ over $\operatorname{Spec} R$ to the generic abelian variety $A$ over $\operatorname{Spec}$ of the fraction field. Its fields used here are:
    * `gen`, an isomorphism from the base change of $G$ along `jK R` to `A.A`;
    * `LG`, a rigidified line bundle on $G$, with underlying bundle `LG.L`.
* `UnifPre.ExpandsF`: for `U`, a field `F`, a natural `k` and a cocycle isomorphism `w`, it is a relation between sections of the $k$-th power line bundle over `TFK F` and families `Fam`.
* `jK R` is the morphism from $\operatorname{Spec}\operatorname{Frac}R$ to $\operatorname{Spec}R$.
* `TFK F` is $\operatorname{Spec} F$ as an object over the generic point.
* `QkPt D F k` is a type of level-$k$ points attached to the pre-data `D`.
* `QkToAk D F P' k E p x` is the proposition comparing a $Q_k$-point $p$ with an $A_k$-point $x$ via the expansion relation $E$.

## D1. `ReciprocityTheory.ChartRestriction.G.Out.QkToAkU`

A def with result type `Prop`. Arguments, in this order:
1. implicit `R : Type`, with instance arguments `[CommRing R]` and `[IsDomain R]`;
2. implicit `I : Ideal R`;
3. implicit `D : DegData R I`;
4. implicit `A`, a `PolAV` over $\operatorname{Spec}$ of `CommRingCat.of (FractionRing R)`;
5. implicit `G`, an object of `Over` $\operatorname{Spec}$ (`CommRingCat.of R`), with instance arguments `[GrpObj G]` and `[IsCommMonObj G]`;
6. explicit `U : UnifPre I D A G`;
7. explicit `F : Type`, with `[Field F]` and `[Algebra (FractionRing R) F]`;
8. explicit natural `k`;
9. explicit `p : QkPt D.toPre F k`;
10. explicit `x`, a morphism from `TFK (R := R) F` to `A.A` (the base $R$ is passed by name).

Value. Write $L_1$ for the pullback (`LB.pull`) of the bundle `A.L` along `U.gen.hom.left`. Write $L_2$ for the pullback of `U.LG.L` along the first projection `pullback.fst G.hom (jK R)` of the fiber product of `G.hom` and `jK R`. The proposition says: for every `w : LB.Iso` $L_1$ $L_2$ such that `w.IsGen`, the proposition `QkToAk` holds with arguments in this order:
* `D.toPre`;
* `F`;
* `A` (as the polarized abelian variety);
* `k`;
* the relation `U.ExpandsF F k w`;
* `p`;
* `x`.

So the $Q_k$/$A_k$ comparison holds for every generating isomorphism between the two pulled-back line bundles.
