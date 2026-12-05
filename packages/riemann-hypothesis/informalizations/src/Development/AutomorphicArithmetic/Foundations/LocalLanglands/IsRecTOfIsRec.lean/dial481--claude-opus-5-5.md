---
module: "src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/IsRecTOfIsRec.lean"
declarations: ["UpperTheory.Zero.LLC.GoodCusp", "UpperTheory.Zero.LLC.Good", "UpperTheory.Zero.LLC.Toral", "UpperTheory.Zero.LLC.TypeLaw", "UpperTheory.Zero.LLC.LawsT", "UpperTheory.Zero.LLC.IsRecT", "UpperTheory.Zero.LLC.RecTExists", "UpperTheory.Zero.LLC.RecTUnique", "UpperTheory.Zero.LLC.AbConverse", "UpperTheory.Zero.LLC.lawsT_of_laws", "UpperTheory.Zero.LLC.isRecT_of_isRec"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f6e55f6b3826c8703e17fabd20b57cefbc1d42691f2036ecace30036ab95ae88", "reformalizer": "gpt-6.2-sol", "total": 11, "undecided": 0, "verified": 11, "wrong": 0}
---

# Setting

The whole file is wrapped in a `noncomputable section` (closed by a bare `end` at the very end). Every declaration lives in the namespace `UpperTheory.Zero.LLC`. All the background objects (irreducible smooth representations of $\mathrm{GL}_n$ over a local field, Weil–Deligne classes, the reciprocity-law structure `GlobalTheory.LocLanglands.Laws`, the predicate `GlobalTheory.LocLanglands.IsRec`, the hypothesis `GlobalTheory.Published.DepthZeroTypeInertia`, and so on) come from the context file, and you should use them exactly as given there.

**Opened namespaces.** Open all of the following (they appear over four `open` lines, with some repeats, which are harmless):

- `NumberField`, which gives the ring-of-integers notation `𝓞 E`;
- `IsDedekindDomain`, so `HeightOneSpectrum` is unqualified;
- `Formalism.ConjugateSelfDual`, for `IsPlaceOver`, `normV`, and the Galois group `G E Ω`;
- `ReciprocityTheory.Gal`, for the inertia subgroup `Ine`;
- `Polynomial`, for `X`, `C`, and `aeval`;
- `GlobalTheory.WeilDeligne`, for `WD`, `Weil`, and `ineIncl`;
- `GlobalTheory.LocGL`, for `IrrGL`, `HasSupport`, and `IsL`;
- `GlobalTheory.LocLanglands`, for `Laws`, `IsRec`, `cls`, `segSum`, `IsIrrWD`, `IsTameWD`, `IsLocalArtin`, and `EpsFamily`;
- `GlobalTheory.GLq`, for `Gn`, `Mt`, and the cuspidal-character predicate `IsCusp`;
- `ValuativeRel`;
- `Matrix`, for the `GL` notation;
- `GlobalTheory.PRep`;
- `GlobalTheory.SmGL`, for `IrrRep`, `IsSmoothChar`, `HasCentralChar`, `contra`, and `Segment`;
- `GlobalTheory.SplitWeil`.

**Local instances.** Right after the opens, the two declarations `GlobalTheory.LocalData.complRel` and `GlobalTheory.LocalData.isLocalField` are made local instances (with the attribute command for local instances). They supply the `ValuativeRel` and `IsNonarchimedeanLocalField` structures on the completion `w.adicCompletion E`. Without them the operations `IrrGL.tw`, `IrrGL.nu`, `IrrGL.ofChar`, and the predicate `HasSupport` would not typecheck at the completion.

**Two variable blocks.**

1. Inside an inner `section Classes … end Classes`, there is the ambient block: an implicit type $k$ (in `Type`) with instance arguments `Field k`, `ValuativeRel k`, `TopologicalSpace k` and `IsNonarchimedeanLocalField k`, in this order. D1–D3 live in that section.
2. After that section closes, there is the ambient block used by D4–D11, in this order:
   - implicit types $E$ and $\Omega$ (both in `Type`);
   - instance arguments, in this order: a field structure on $E$ (`Field`), then `NumberField` for $E$, then a field structure on $\Omega$, then the algebra `Algebra E Ω`, and last `IsAlgClosure` for $E$ inside $\Omega$;
   - an implicit valuation subring $A$ of $\Omega$;
   - an implicit $w$, a height-one prime of `𝓞 E` (an element of `HeightOneSpectrum (𝓞 E)`);
   - an implicit proof `h` that $A$ lies over $w$ (`IsPlaceOver A w`).

   For D4 (`TypeLaw`) and D6 (`IsRecT`) only, `h` is made **explicit**, using the one-shot form that declares the variable `h` explicit just for the next declaration. Everywhere else `h` stays implicit.

Write $\mathcal{K} =$ `w.adicCompletion E` for the completion of $E$ at $w$. Throughout, a "reciprocity candidate" means a function `rc` from $\mathrm{IrrGL}(\mathcal{K})$ to `WD h`.

# D1. `UpperTheory.Zero.LLC.GoodCusp` (def)

Takes $y$ of type `IrrGL k` (with the section-1 implicit $k$ and its four instances) and returns a `Prop`. Recall from context that `IrrGL k` is a sigma type whose first component is the size $n$, written `y.1`. The proposition is a disjunction:

$$y_1 = 1 \quad\vee\quad \big(\text{(P)} \wedge \text{(Q)}\big),$$

where:

- (P) is the existence of a natural number $g$, an anonymous witness of `Fact (Nat.Prime g)` (as a further existential binder whose name is underscore), and a ring isomorphism $i$ from the $g$-adic numbers to $k$ (type `ℚ_[g] ≃+* k`), such that $i$ is `Continuous`.
- (Q) is the existence of $y_0$ in `IrrGL k`, a monoid homomorphism $\chi$ from $k^\times$ to $\mathbb{C}^\times$, and a proof `hχ` that $\chi$ satisfies `IsSmoothChar`, such that both of the following hold:
  - the space of vectors of `y₀.rep` fixed by the first principal congruence subgroup, i.e. `GlobalTheory.PRep.fixed` applied to `y₀.rep` and to the subgroup `GlobalTheory.SplitWeil.KOne` taken at the field $k$ with index type `Fin` of $y_{0,1}$ (the size of $y_0$), is different from the bottom submodule $\bot$;
  - $y$ equals the twist `y₀.tw χ hχ`.

In words: a cuspidal datum is *good* if it is a character of $\mathrm{GL}_1$, or if $k$ is (continuously) a $g$-adic field and the datum is a twist of a depth-zero representation.

# D2. `UpperTheory.Zero.LLC.Good` (def)

For $x$ in `IrrGL k` (same implicit section data), `Good x` is the proposition: there exists $s$ (a multiset of `IrrGL k`, inferred) such that `HasSupport` holds for `x.rep` and $s$, and every $y \in s$ satisfies `GoodCusp y` (D1). So $x$ is good when its cuspidal support consists of good cuspidal data.

# D3. `UpperTheory.Zero.LLC.Toral` (def)

For $x$ in `IrrGL k`, `Toral x` says: there exists $s$ with `HasSupport` of `x.rep` and $s$, and every $y \in s$ has first component $y_1 = 1$. In words: the cuspidal support lies in the torus, with every support element a character of $\mathrm{GL}_1$.

(End of `section Classes`.)

# D4. `UpperTheory.Zero.LLC.TypeLaw` (def)

Binders: the section-2 implicit data, with `h` **explicit** (so the usage is `TypeLaw h rc`), then an explicit `rc` from `IrrGL (w.adicCompletion E)` to `WD h`. The result is a `Prop`.

The body is exactly the "conclusion part" of the context definition `GlobalTheory.Published.DepthZeroTypeInertia`, specialized to the fixed $E$, $\Omega$, $A$, $w$, `h` and the given `rc`, and with **no** `IsRec` hypothesis. Concretely, it is a universally quantified statement whose leading binders are, in this exact order:

1. a type $E'$ (in `Type`);
2. six instance binders, in this order: `Field` on $E'$; then `NumberField` on $E'$; then the algebra structure of $E'$ over $E$; then the algebra structure of $\Omega$ over $E'$; then the scalar-tower condition `IsScalarTower` for the triple $E \subseteq E' \subseteq \Omega$; and finally `IsAlgClosure` of $E'$ in $\Omega$;
3. a natural number $g$, followed by an instance binder `Fact (Nat.Prime g)`;
4. $w'$, a height-one prime of `𝓞 E'`;
5. $h'$, a proof of `IsPlaceOver A w'`.

After these binders, the remainder is word for word the same proposition that follows the `IsRec h rc →` arrow in `DepthZeroTypeInertia`. Mathematically, it says the following.

- For every ring isomorphism $i : \mathbb{Q}_g \simeq \mathcal{K}$ that is continuous;
- every $n$ with $0 < n$;
- if the image of $g$ in `𝓞 E'` (a double cast from $\mathbb{N}$) is not in the square of the ideal `w'.asIdeal`, and `normV w'` $= g^n$;
- for every `a'` from `Weil h'` to the units of `w'.adicCompletion E'` satisfying `IsLocalArtin h' a'`;
- for every field $K$ (in `Type`) with an `Algebra (ZMod g) K` instance and every ring hom `red` from `𝓞 E'` to $K$ that is surjective, with kernel equal to `w'.asIdeal`;
- for every $\theta : K^\times \to \mathbb{C}^\times$ with `GlobalTheory.Published.IsRegularChar g n θ`;
- for every `τ : FDRep ℂ (Gn g n)` whose character satisfies the `GlobalTheory.GLq` cuspidality predicate `IsCusp`;
- assuming the Green character formula: for every $y \in$ `Gn g n` whose matrix characteristic polynomial (of `y` cast to `Mt g n`) is `Irreducible`, and every $z \in K^\times$ that is a root of it (via `aeval` at $z$ cast to $K$), we have
$$\tau.\mathrm{character}(y) = (-1)^{n-1}\sum_{j \in \mathrm{range}\,n} \theta\big(z^{g^j}\big),$$
with $\theta(\cdot)$ cast from $\mathbb{C}^\times$ to $\mathbb{C}$;
- for every $\sigma$ in the type `GlobalTheory.SmGL.IrrRep` of the group `GL (Fin n)` over the completion $\mathcal{K}$, such that `GlobalTheory.SerSys.TameGen.Inflates` holds for $\tau$ and the composite of `σ.ρ` with `Matrix.GeneralLinearGroup.map i.toRingHom`;
- the following two conclusions hold (joined by $\wedge$):
  - `(rc (cls σ)).mono0` (monodromy zero), and
  - for every element `t` of the inertia subgroup `Ine (F := E') A`, every $x \in$ `𝓞 E'`, and every $z \in K^\times$ with `red x = z` (the right side coerced), if
  $$\mathrm{Valued.v}\Big(a'(\mathrm{ineIncl}\ h'\ t) - \mathrm{algebraMap}_{E' \to \mathcal{K}'}(x)\Big) < 1,$$
  where $\mathcal{K}'$ = `w'.adicCompletion E'`, $a'(\ldots)$ is coerced from units to $\mathcal{K}'$ and $x$ is coerced to $E'$, then
  $$(\mathrm{rc}(\mathrm{cls}\,\sigma)).\mathrm{inePol}\big(\mathrm{restrictScalars}_E(t)\big) = \prod_{j \in \mathrm{range}\,n}\Big(X - C\big(\theta(z^{g^j})\big)\Big).$$
  Here `t` is viewed as an element of `G E' Ω` and turned into an $E$-algebra automorphism by `AlgEquiv.restrictScalars E`, and $\theta(\ldots)$ is cast to $\mathbb{C}$.

Use the full names `GlobalTheory.Published.IsRegularChar`, `GlobalTheory.SmGL.IrrRep`, and `GlobalTheory.SerSys.TameGen.Inflates` (the first and third are not opened). Every other identifier is the same one used in the context's `DepthZeroTypeInertia` body. In short: `TypeLaw h rc` is $\forall E', \ldots, g, w', h'$, followed by the `DepthZeroTypeInertia` conclusion for $(E, E', \Omega, g, A, w, h, w', h', \mathrm{rc})$.

# D5. `UpperTheory.Zero.LLC.LawsT` (structure)

A `structure … : Prop` with parameters (after the section-2 implicit data, `h` implicit):

- `a`, a monoid hom from `Weil h` to the units of $\mathcal{K}$;
- `ha`, a proof of `IsLocalArtin h a`;
- `rc`, from `IrrGL (w.adicCompletion E)` to `WD h`.

Unlike `Laws`, there is **no** epsilon-family parameter. It has exactly twelve fields, in this order. Here $x, y$ range over `IrrGL (w.adicCompletion E)`, $\chi$ over characters of $\mathcal{K}^\times$ with smoothness proof `hχ`, and `Good` is D2 at $k = \mathcal{K}$.

1. `dim`: for all $x$, `(rc x).lpDim` equals $x_1$. This is the same as the `dim` field of `Laws`.
2. `one`: for all $\chi$ and `hχ`, `rc` of `IrrGL.ofChar χ hχ` (written with leading-dot constructor notation) equals `WD.lpOfChar` applied to `h`, to the composite character `χ.comp a`, and to the smoothness proof obtained from `ha` and `hχ` (the lemma `IsLocalArtin.smooth`). Same as `Laws.one`.
3. `langlands`: for every list $l$ of `Segment (w.adicCompletion E)` and every $x$, if `IsL` holds for $l$ coerced to a multiset and `x.rep`, then `rc x = segSum rc l`. Note that it uses the context function `segSum`, not the unfolded `sumList` expression.
4. `cusp`: for all $x$, `x.IsCusp` (the `IrrGL` cuspidality, accessed with dot notation) **implies** `IsIrrWD (rc x)`. This is only one direction, an implication rather than an iff.
5. `nu`: for all $x$ and every **real** $s$, `rc (x.nu s)` (with $s$ coerced to $\mathbb{C}$) equals `(rc x).lpTw s`.
6. `absCentral`: for all $x$ and $\omega$, if `HasCentralChar x.rep ω`, then for every $\sigma$ (in `Weil h`)
$$\Big\|\prod (\mathrm{rc}\,x).\mathrm{eig}(\sigma)\Big\| = \big\|\omega(a\,\sigma)\big\|,$$
where the product is the multiset product `.prod` of `(rc x).eig σ`, and $\omega(a\,\sigma)$ is coerced to $\mathbb{C}$. It is an equality of norms.
7. `twist`: for all $x$, $\chi$, `hχ`, if `Good x` then rc of the twist `x.tw χ hχ` equals `lpChar` of `rc x` with rc of the one-dimensional class `ofChar χ hχ`.
8. `central`: for all $x$ and $\omega$, if `Good x` and `HasCentralChar x.rep ω`, then for all $\sigma$ the multiset product of `(rc x).eig σ` equals $\omega(a\,\sigma)$ coerced to $\mathbb{C}$. The `Good` hypothesis comes **before** the central-character hypothesis.
9. `dual`: for every $n$ and two elements $\pi, \pi'$ of `IrrRep` for the group `GL (Fin n)` over $\mathcal{K}$: if `Good` holds for the class `cls π`, and there exists (`Nonempty`) an equivalence (`Equiv`) between the representation of $\pi'$ and the contragredient `contra` of the representation of $\pi$, then rc of `cls π'` equals the dual `lpDual` of rc of `cls π`.
10. `inj`: for all $x, y$, if `Good y` and `rc x = rc y` then $x = y$.
11. `depth`: for all $x$, if `Good x` and the fixed space `GlobalTheory.PRep.fixed` of `x.rep`, under the subgroup `GlobalTheory.SplitWeil.KOne` at the field $\mathcal{K}$ with index type `Fin` of $x_1$, is not $\bot$, then `IsTameWD (rc x)`.
12. `type`: `TypeLaw h rc` (D4).

The binder names and positions in fields 1, 2, 3, 6, 8, and 9 are exactly those of the matching `Laws` fields. Only the extra `Good` antecedents, the one-directional `cusp`, and the norm form in `absCentral` differ.

# D6. `UpperTheory.Zero.LLC.IsRecT` (def)

With `h` **explicit** (so the usage is `IsRecT h rc`) and explicit `rc`, `IsRecT h rc` is the proposition that there exist `a` and `ha` such that `LawsT a ha rc` holds, where `h` is passed to `LawsT` by named argument. This is the "tame" analogue of `IsRec`, which needs no epsilon family.

# D7. `UpperTheory.Zero.LLC.RecTExists` (def)

A closed `Prop`, using no section variables. For all types $E$ and $\Omega$ with the same five instance binders as the section-2 block (field on $E$, number field on $E$, field on $\Omega$, algebra of $\Omega$ over $E$, algebraic closure; same order), every valuation subring $A$ of $\Omega$, every height-one prime $w$ of `𝓞 E`, and every `h : IsPlaceOver A w`, there exists `rc` with `IsRecT h rc`.

# D8. `UpperTheory.Zero.LLC.RecTUnique` (def)

A closed `Prop`. It has the same leading binders as D7: $E$, $\Omega$, the five instances, $A$, $w$, `h`. Then come two candidates `rc` and `rc'`, both from `IrrGL (w.adicCompletion E)` to `WD h`. The statement: if `IsRecT h rc` and `IsRecT h rc'`, then for every $x$ with `Good x`, `rc x = rc' x`.

# D9. `UpperTheory.Zero.LLC.AbConverse` (def)

Section-2 implicit data (`h` implicit). Explicit arguments: $y$ in `WD h` and $x$ in `IrrGL (w.adicCompletion E)`. The value is a `Prop`.

For every family $\xi$ indexed by `Fin x.1` of monoid homs from `Weil h` to $\mathbb{C}^\times$, if for every element `t` of `Ine (F := E) A` (named argument `F`) we have
$$y.\mathrm{charPol}(\mathrm{ineIncl}\ h\ t) = \prod_{j}\Big(X - C\big(\xi_j(\mathrm{ineIncl}\ h\ t)\big)\Big),$$
then `Toral x` (D3). In this product, $j$ runs over all of `Fin x.1` and the value $\xi_j(\ldots)$ is coerced from $\mathbb{C}^\times$ to $\mathbb{C}$. In words: if the inertia characteristic polynomials of $y$ split into the given abelian characters, then $x$ has toral support.

# D10. `UpperTheory.Zero.LLC.lawsT_of_laws` (theorem)

Binders (after the section-2 implicit data, with `h` implicit):

- implicit `a` from `Weil h` to the units of $\mathcal{K}$;
- implicit `ha : IsLocalArtin h a`;
- implicit `ε : EpsFamily A`;
- implicit `rc` from `IrrGL (w.adicCompletion E)` to `WD h`;
- explicit `H : Laws a ha ε rc`;
- explicit `hT : TypeLaw h rc`.

Conclusion: `LawsT a ha rc`.

Proof: build the structure field by field (anonymous structure instance with `where`-style fields):

- `dim` is `H.dim`;
- `one` is `H.one`;
- `langlands` is `H.langlands` (definitionally equal, because `segSum` unfolds to the same mapped `sumList` expression);
- `cusp`: for $x$, take the forward direction `.1` of the iff `H.cusp x`;
- `nu` is the context lemma `Laws.nu_eq` applied to `H`;
- `absCentral`: given $x, \omega$, the central-character proof and $\sigma$, rewrite with `H.central x ω hω σ`; then both sides are the same norm;
- `twist`: given $x, \chi$, `hχ` and the ignored `Good` proof, use `H.twist x χ hχ`;
- `central`: given $x, \omega$ and the ignored `Good` proof, use `H.central x ω`;
- `dual`: given $n, \pi, \pi'$ and the ignored `Good` proof, use `H.dual n π π'`;
- `inj`: given $x, y$, the ignored `Good` proof and the equation $e$, apply injectivity, the first component of the bijectivity field `H.bij`, to $e$;
- `depth`: given $x$ and the ignored `Good` proof, use the forward direction of `H.depth x`;
- `type` is `hT`.

# D11. `UpperTheory.Zero.LLC.isRecT_of_isRec` (theorem)

Binders (after the section-2 implicit data, with `h` implicit):

- explicit `hD : GlobalTheory.Published.DepthZeroTypeInertia`;
- implicit `rc` from `IrrGL (w.adicCompletion E)` to `WD h`;
- explicit `H : IsRec h rc`.

Conclusion: `IsRecT h rc`.

Proof:

1. First establish `hT : TypeLaw h rc`. Introduce $E'$, its six instance arguments (anonymously), $g$, the `Fact` instance (anonymously), $w'$ and $h'$. Then the goal is exactly `hD` instantiated at $E$, $E'$, $\Omega$, $g$, $A$, $w$, `h`, $w'$, $h'$, `rc`, followed by `H`. The instance arguments of `hD` are found by instance search from the local context.
2. Then destructure `H` (an existential over `a`, `ha`, `ε`, a Deligne-epsilon proof which is discarded, and a `Laws` proof). Conclude with the anonymous pair consisting of `a`, `ha`, and `lawsT_of_laws` (D10) applied to the `Laws` proof and `hT`.
