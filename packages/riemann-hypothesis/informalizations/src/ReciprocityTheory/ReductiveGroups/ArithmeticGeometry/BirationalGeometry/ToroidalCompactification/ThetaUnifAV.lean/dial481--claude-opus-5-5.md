---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/ThetaUnifAV.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.lbPow", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.hermForm", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsThetaFn"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5aa4c046a04d28e3948d7655c9a0b4727f3f6a679e164234893b2e56db163bb7", "reformalizer": "gpt-6.2-sol", "total": 5, "undecided": 2, "verified": 3, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib, in a `noncomputable section`, namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. Opened: `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, and `ReciprocityTheory.ChartRestriction.G.Semi` (the line-bundle library: `LB` with fields `ι`, `U`, `g`; sections `LB.Sec` with field `f`; generators `LB.Gen` with field `s` and predicate `IsGen`; `LB.LinComb`; `LB.pull`; `eSec`). All schemes are `Scheme.{0}`.

Context notions used: `Sp R` (the scheme `Spec (CommRingCat.of R)`); `valAt' x U f` (the complex value at a $\mathbb{C}$-point $x$ of a section $f\in\Gamma(X,U)$, or $0$ if $x$ does not land in $U$); the structure `HolUnif A L g` for an object $A$ of `Over (Sp ℂ)` with a group-object structure, a line bundle $L$ on $A$`.left` and $g\in\mathbb{N}$ — its fields used here are `ex` (the exponential map, sending $z\in\mathbb{C}^g$ to a point from the monoidal unit `𝟙_ (Over (Sp ℂ))` to $A$), `Λ` (the period lattice, a `Submodule ℤ` of $\mathbb{C}^g$) and `fr` (a frame of $L$: for each chart index $i$ of $L$ a function $\mathbb{C}^g\to\mathbb{C}$); its predicates `HolUnif.IsAH`, `HolUnif.IsRig`, `HolUnif.IsDiff`; `epsR ℂ` (the dual-number point as an object over `Sp ℂ`) and `IsTangent`; `unitOn`; and from `ReciprocityTheory.ChartRestriction.G.Out` the structure `Out.PolAV` (fields `A`, `g`, `L`) and the relation `Out.WeilIs`. Here $\mathbb{C}^g$ means `Fin g → ℂ`; "$x$ lands in $U$" means $\top \le x^{-1}U$ (preimage of opens, `⁻¹ᵁ`); for a morphism $\varphi$ of over-objects, $\varphi$`.left` is its underlying morphism of schemes. Elements of the lattice `u.Λ` are coerced to vectors in $\mathbb{C}^g$ when needed.

Within the sub-namespace `HolUnif` (D3, D4) the section variables are, in order: implicit $A$ of type `Over (Sp ℂ)`, instance `[GrpObj A]`, implicit line bundle $L$ on $A$`.left`, implicit natural number $g$, and an **explicit** `u : HolUnif A L g`. Both D3 and D4 use `u`, hence take all five, in that order, before their own arguments.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.lbPow` (abbreviation)

An `abbrev`. Arguments: implicit scheme $X$, explicit line bundle $L$ on $X$, explicit natural number $n$. Value: the line bundle on $X$ given by `LB.LinComb` of $L$ with index type $K$ named as `PUnit`, the constant family of morphisms whose value is the identity morphism of $X$, and the constant coefficient family whose value is $n$ cast to $\mathbb{Z}$. This is $L^{\otimes n}$; its chart indices are functions from `PUnit` to the chart indices of $L$.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.hermForm`

Arguments: implicit natural number $g$; explicit complex $g\times g$ matrix $Hm$ (indexed by `Fin g`); explicit vectors $z, w\in\mathbb{C}^g$. Value: the complex number obtained as the dot product (`dotProduct`, notation `⬝ᵥ`) of $z$ with the matrix–vector product of $Hm$ and the entrywise conjugate of $w$ (`star w`, then `Matrix.mulVec`). In formulas $\sum_i z_i\,(Hm\,\overline{w})_i$.

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsFnPow`

Arguments: the five section variables above (with `u` explicit), then explicit natural $n$, explicit section $s$ of the bundle `lbPow L n` (an element of `LB.Sec`), explicit function $\theta : \mathbb{C}^g\to\mathbb{C}$.

Value: for every chart index $j$ of `lbPow L n` and every $z\in\mathbb{C}^g$: if the point (`u.ex z`)`.left` lands in the chart of `lbPow L n` indexed by $j$, then the value `valAt'` at that point, on that chart, of the local function $s.f_j$ equals $\theta(z)$ times the $n$-th power of `u.fr` evaluated at the chart index $j$(`PUnit.unit`) of $L$ and at $z$. (Multiplication binds looser than the power: the product is $\theta(z)\cdot(\mathrm{fr}\cdots)^n$.) In words, $s$ is represented by the function $\theta$ in the frame.

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.HolUnif.IsThetaFn`

Arguments: the five section variables (with `u` explicit), then explicit complex $g\times g$ matrix $Hm$, explicit function $\chi$ from the lattice `u.Λ` (as a type) to $\mathbb{C}$, explicit natural $n$, explicit $\theta : \mathbb{C}^g\to\mathbb{C}$.

Value: $\theta$ is complex-differentiable everywhere (`Differentiable ℂ θ`), and for every lattice element $l$ of `u.Λ` and every $z\in\mathbb{C}^g$,
$$\theta(z + l) \;=\; \Bigl(\chi(l)\cdot \exp\bigl(\pi\cdot \mathrm{hermForm}(Hm, z, l) + \tfrac{\pi}{2}\cdot \mathrm{hermForm}(Hm, l, l)\bigr)\Bigr)^{n}\cdot \theta(z),$$
with $\pi$ the real number `Real.pi` cast to $\mathbb{C}$, $\exp$ being `Complex.exp`, and $l$ coerced to $\mathbb{C}^g$. (The quantity $\pi/2$ is `Real.pi / 2`.)

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ThetaUnifAV`

A `Prop`-valued definition with no arguments. It states: for every $P$ of type `Out.PolAV (Sp ℂ)` and every generator `rig` of the pullback of `P.L` along `eSec P.A` (an element of `LB.Gen` of that bundle) with `rig.IsGen`, there exist
* `u` of type `HolUnif` for `P.A`, `P.L` and `P.g`;
* a complex `P.g`$\times$`P.g` matrix $Hm$;
* a function $\chi$ from `u.Λ` to $\mathbb{C}$;
* an integral bilinear form `Ef` on `u.Λ` (`LinearMap.BilinForm ℤ` on the lattice as a type),

such that the following nine statements hold, joined by conjunctions in this order:

1. `u.IsAH Hm χ`;
2. `u.IsRig rig`;
3. for every morphism $v$ from `epsR ℂ` to `P.A` with `IsTangent v`, there is a unique $w\in\mathbb{C}^{g}$ with `u.IsDiff w v`;
4. for every $w\in\mathbb{C}^g$ there is a unique $v$ (from `epsR ℂ` to `P.A`) such that `IsTangent v` and `u.IsDiff w v`;
5. for every endomorphism $f$ of `P.A` that is a monoid morphism (`IsMonHom f`) there is a $\mathbb{C}$-linear map $F$ from $\mathbb{C}^g$ to itself such that for all $z$, `u.ex` at $F(z)$ equals `u.ex z` followed by $f$;
6. for every natural $n$, both: (a) for every section $s$ (of `lbPow P.L n`) there is a unique $\theta$ such that `u.IsThetaFn Hm χ n θ` and `u.IsFnPow n s θ`; (b) for every $\theta$ with `u.IsThetaFn Hm χ n θ` there is a unique section $s$ with `u.IsFnPow n s θ`;
7. for all $a, b$ in `u.Λ`, the integer `Ef a b` cast to $\mathbb{R}$ equals the imaginary part of `hermForm Hm a b` (with $a$, $b$ coerced to vectors);
8. `Ef` is bijective (`Function.Bijective`, viewing `Ef` as a map from the lattice to linear forms on it);
9. for every natural $k$, all $a, b$ in `u.Λ` and every complex unit $c$: if $0<k$ and the value of $c$ is `Complex.exp` of ((minus ($2\cdot\pi\cdot i$), with `Real.pi` and `Complex.I`) times the cast of `Ef a b` to $\mathbb{C}$, divided by the cast of $k$), then `Out.WeilIs` holds for `P.A`, `P.L`, the level $k$ (cast to $\mathbb{Z}$), the points `u.ex` of $k^{-1}\cdot a$ and `u.ex` of $k^{-1}\cdot b$ (complex scalar multiplication by the inverse of the cast of $k$, with $a$ and $b$ coerced to vectors in $\mathbb{C}^g$), and the unit `unitOn c`.
