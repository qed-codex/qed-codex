---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/IsHolPeriods.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTypeFn", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsPeriod", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsHolTo", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsHolPeriods", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsDerivAt0", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsThetaFrame"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "97fe8e82a1d6154ed5c3caf158e834ef0c763408b15caf6ed47be7e40cc59f60", "reformalizer": "gpt-6.2-sol", "total": 8, "undecided": 1, "verified": 6, "wrong": 1}
---

# Setting

Lean 4 (v4.33.1) with Mathlib, inside a `noncomputable section`. All targets are in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. Opened namespaces: `AlgebraicGeometry`, `CategoryTheory`, `Limits` (i.e. `CategoryTheory.Limits`), `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, and also `ReciprocityTheory.ChartRestriction.G.Semi` (the context's line-bundle library: `LB`, `LB.Sec`, `LB.pull`, `RigLB`, `eSec`, …). Note that, unlike other files of this project, this one does *not* install a local cartesian monoidal instance on `Over`; the only monoidal notions used are the unit object $\mathbb{1}$ of `Over X` and `toUnit`, the morphism to it.

Section variables (declared once for the whole file, in this order): an implicit type $E$ with instances `Field E`, `NumberField E` and `IsCMField E` (Mathlib's `NumberField.IsCMField`), and an implicit `H : Host E`. As usual a declaration only picks up those section variables it mentions; instance variables on $E$ come along whenever $E$ does.

Context notions used (all in the same namespace unless noted):
* `Host E`: data attached to the CM field $E$; used fields are `rt` (an element of the ring of integers $\mathcal{O}_E$, written `𝓞 E`, a square root of $-d$), `rt0` (a complex number, the chosen complex value of that root) and `bar` (complex conjugation as a ring automorphism of $\mathcal{O}_E$).
* `Datum H`: a hermitian lattice datum; fields `La` (a type with `AddCommGroup` and `Module (𝓞 E)` instances), `EF` (an integral alternating bilinear form on `La`, a `LinearMap.BilinForm ℤ La`), `p`, `q` (natural numbers, the signature).
* `Level H`: level data with natural numbers `M` and `A`, an ideal `Mb` of $\mathcal{O}_E$, and the derived natural number `Level.M'` (written `l.M'`, the lcm of `M` and `A`).
* `Moduli D l`: a moduli scheme with fields `X` (a scheme), `s` (structure morphism from `X` to `Sp (KA l)`) and `univ` (the universal object, whose field `t` is a structure with `G` an object of `Over X` carrying a group object instance, `act.act a` the endomorphism of `G` given by $a\in\mathcal{O}_E$, and `PP` a rigidified line bundle `RigLB G`; `univ` also has the level-structure maps `eta` and `etaA` from `D.La` to points $\mathbb{1}\to G$).
* `KA l` (an intermediate field of $\mathbb{C}/\mathbb{Q}$, used as a type), `baseKA l` (whose field `ρ` is an element of `KA l`).
* `Sp R` is `Spec` of `CommRingCat.of R`, and `spMap f` is the induced morphism `Sp R' ⟶ Sp R` for a ring map $f : R \to R'$; `epsPt t` is the over-object `Over.mk` of (the morphism from `Sp` of dual numbers over $k$ induced by `algebraMap k (DualNumber k)`, followed by $t$).
* `valAt' x U f` is the complex value of a section $f\in\Gamma(X,U)$ at a $\mathbb{C}$-point $x$, defined to be $0$ when the point does not land in $U$; `hermForm Hm z w` is the complex number $z\cdot \bigl(Hm\,\overline{w}\bigr)$ (dot product); `unitOn` sends a unit of $R$ to a unit of global sections of `Sp R`; `omegaStd` is the standard symplectic pairing on `Fin h ⊕ Fin h → ℤ`; `thetaChar τ a b z` is the theta function with characteristics.
* `Out.WeilIs` (namespace `ReciprocityTheory.ChartRestriction.G.Out`) is the Weil-pairing relation.

General notation: $f^{-1}U$ is `⁻¹ᵁ`, the preimage of an open under a morphism of schemes; "the point $x$ lands in $U$" means $\top \le x^{-1}U$. For a morphism $\varphi$ of over-objects, $\varphi$`.left` is its underlying morphism of schemes.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsTypeFn`

Arguments: implicit $E$ with its three instances; **explicit** $H$ of type `Host E` (its own binder, so the section variable $H$ is not used); explicit natural numbers $p$ and $q$; implicit natural number $g$; explicit function `ty` from `Fin g` to complex embeddings of $E$ (ring homomorphisms $E\to\mathbb{C}$).

Value (a proposition): for every embedding $\tau : E \to \mathbb{C}$, two conditions hold (conjunction):
* if $\tau$ sends the root `H.rt` (coerced from $\mathcal{O}_E$ to $E$) to the complex number `H.rt0`, then the number `Nat.card` of indices $i$ with `ty i` equal to $\tau$ (a subtype of `Fin g`) equals $p$;
* if $\tau$ sends `H.rt` to something different from `H.rt0`, that number equals $q$.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsPeriod`

Arguments: implicit $E$ with its three instances; implicit $H$ (section variable); explicit $D$ of type `Datum H`; implicit $g:\mathbb{N}$; explicit `ty` as in D1; explicit $P$, an additive group homomorphism (`AddMonoidHom`, arrow `→+`) from `D.La` to $\mathbb{C}^g$ (functions `Fin g → ℂ`).

Value: the conjunction of five conditions, in this order:
1. ($\mathcal{O}_E$-semilinearity via `ty`) for all $a \in \mathcal{O}_E$, all $x$ in `D.La` and all $i$, the $i$-th coordinate of $P(a\cdot x)$ equals the image of $a$ (coerced to $E$) under `ty i`, times the $i$-th coordinate of $P(x)$;
2. $P$ is injective;
3. the range of $P$ (an additive subgroup, as a subtype with the subspace topology) has the discrete topology (`DiscreteTopology`);
4. the real span (`Submodule.span ℝ`, viewing $\mathbb{C}^g$ as a real vector space) of the set-theoretic range of $P$ is everything;
5. there exists a complex $g\times g$ matrix $Hm$ (rows and columns indexed by `Fin g`) that is Hermitian (`Matrix.IsHermitian`), positive in the sense that for every nonzero $z$ the real part of `hermForm Hm z z` is strictly positive, and such that for all $x, y$ in `D.La`, the imaginary part of `hermForm Hm (P x) (P y)` equals the integer `D.EF x y` cast to $\mathbb{R}$.

In words, $P$ is a period lattice of type `ty` polarized by $D$'s alternating form.

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsHolTo`

Arguments (no section variables): implicit type $V$ with `NormedAddCommGroup V` and `NormedSpace ℂ V`; implicit scheme $X$ (in `Scheme.{0}`); explicit set $B\subseteq V$; explicit family $y$ of $\mathbb{C}$-points of $X$ parametrised by $V$ (each $y(b)$ a morphism `Sp ℂ ⟶ X`).

Value: for every open $U$ of $X$ and every section $f\in\Gamma(X,U)$, writing $B_U$ for the set of $b\in B$ such that $y(b)$ lands in $U$ (set-builder with a membership binder over $B$), both: $B_U$ is open in $V$; and the function $b \mapsto$ `valAt'` of $y(b)$, $U$, $f$ is complex-differentiable on $B_U$ (`DifferentiableOn ℂ`).

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsHolPeriods`

Arguments: implicit $E$ with its three instances, implicit $H$, explicit $D$ of type `Datum H`, implicit naturals $g$ and $m$ (in that order), explicit `ty` (from `Fin g` to embeddings $E\to\mathbb{C}$), explicit set $B$ of points of $\mathbb{C}^m$ (`Fin m → ℂ`), explicit family $P$ assigning to each $b\in\mathbb{C}^m$ an additive homomorphism from `D.La` to $\mathbb{C}^g$.

Value: for every $b\in B$, `IsPeriod D ty` holds for $P(b)$; and for every $x$ in `D.La`, the function $b\mapsto P(b)(x)$ is complex-differentiable on $B$.

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsDerivAt0`

Arguments (no section variables): implicit $g$; implicit scheme $X$; explicit $e$, a family of $\mathbb{C}$-points of $X$ indexed by $\mathbb{C}^g$; explicit tangent vector $w\in\mathbb{C}^g$; explicit $v$, a morphism from `Sp` of the dual numbers over $\mathbb{C}$ (Mathlib's `DualNumber ℂ`) to $X$.

Value: the conjunction of
* the closed point of $v$ is $e(0)$: the morphism `spMap` of the ring homomorphism underlying `TrivSqZeroExt.fstHom ℂ ℂ ℂ` (the projection $a+b\varepsilon \mapsto a$), followed by $v$, equals $e(0)$;
* for every open $U$ of $X$, every proof $h$ that $v$ lands in $U$, and every $f\in\Gamma(X,U)$: take the image of $f$ under the ring map underlying `v.appLE U ⊤ h` (into global sections of the dual-number spectrum), transport it to the ring of dual numbers with the ring map underlying the forward direction of the isomorphism `Scheme.ΓSpecIso` for `CommRingCat.of (DualNumber ℂ)` (the result viewed as a dual number, via `show`), and take its $\varepsilon$-component `TrivSqZeroExt.snd`. This equals the Fréchet derivative `fderiv ℂ` of the function $z \mapsto$ `valAt'` of $e(z)$, $U$, $f$, at the point $0$, applied to $w$.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsThetaFrame`

Arguments (no section variables): implicit naturals $g$ and $m$; implicit scheme $S$; implicit object $G$ of `Over S` with `[GrpObj G]`; explicit $L$ of type `RigLB G` (rigidified line bundle; $L$`.L` is the underlying `LB`, with chart index type $L$`.L.ι`, charts $L$`.L.U` and transition units $L$`.L.g`; $L$`.rig` is the rigidification, a generator of the pullback of $L$`.L` along `eSec G`); explicit set $B$ of points of $\mathbb{C}^m$; explicit $y$ assigning to $b$ a $\mathbb{C}$-point of $S$; explicit $e$ assigning to $b$ and $z\in\mathbb{C}^g$ a $\mathbb{C}$-point of $G$`.left`; explicit $\theta$ assigning to $b$ and $z$ a complex number.

Value: there exists a frame `fr`, a function taking a chart index $j$ and a pair $(b,z)\in\mathbb{C}^m\times\mathbb{C}^g$ to a complex number, such that the following five conditions hold (conjunction, in order):

1. for every $j$, `fr j` is complex-differentiable on the set of pairs $(b,z)$ with $b\in B$ and $e(b)(z)$ landing in the chart $L$`.L.U j`;
2. for all $j$, $b$, $z$ with $b\in B$ and $e(b)(z)$ landing in chart $j$: $\mathrm{fr}_j(b,z)\neq 0$;
3. for all $j$, $j'$, $b$, $z$ with $b\in B$ and $e(b)(z)$ landing in the intersection of charts $j$ and $j'$: $\mathrm{fr}_j(b,z)$ equals the value (`valAt'`) at $e(b)(z)$ on that intersection of the transition unit $L$`.L.g j j'` (its underlying section, `.val`), times $\mathrm{fr}_{j'}(b,z)$;
4. (rigidification) for all $j$ and $b$ with $b\in B$ and $e(b)(0)$ landing in chart $j$: $\mathrm{fr}_j(b,0)$ equals the value at $y(b)$ of the rigidifying unit — namely `valAt'` at the point $y(b)$, on the chart of the pulled-back bundle (pullback of $L$`.L` along `eSec G`) indexed by the constant function with value $j$, of the underlying section (`.val`) of the component of $L$`.rig` at that constant index;
5. (theta function) for every $b\in B$ there is a section $s$ of the pullback of $L$`.L` along the first projection `pullback.fst` of the fibre product of $G$`.hom` and $y(b)$ (Mathlib's `pullback` in the category of schemes), such that for all $j$, all $z$, and every $\mathbb{C}$-point $x$ of that fibre product: if $x$ followed by the first projection equals $e(b)(z)$, $x$ followed by the second projection equals the identity of `Sp ℂ`, and $e(b)(z)$ lands in chart $j$, then the value (`valAt'`) at $x$, on the chart of the pulled-back bundle indexed by the constant function $j$, of the component of $s$ (its field `f`) at that constant index equals $\theta(b)(z)\cdot \mathrm{fr}_j(b,z)$.

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.FamilyUnif`

A `structure` (data-carrying) with parameters: implicit $E$ with its three instances; implicit $H$; implicit $D$ of type `Datum H`; implicit $l$ of type `Level H`; explicit `Xo` of type `Moduli D l`; explicit ring homomorphism $\sigma$ from the field `KA l` (as a type) to $\mathbb{C}$; implicit $g:\mathbb{N}$; explicit `ty` from `Fin g` to embeddings $E\to\mathbb{C}$. It describes the complex uniformization of the $\sigma$-fibre of the moduli space. Throughout, $G$ abbreviates `Xo.univ.t.G`, and "$P$ is a period" for index $i$ means `IsPeriod (Di i) ty P`. Fields, in order:

* `n` : a natural number; `n_pos` : $0 < n$.
* `Di` : a family of data indexed by `Fin n`, each of type `Datum H`.
* `sig` : for every $i$, the signature of `Di i` matches that of $D$: its `p` equals `D.p` and its `q` equals `D.q`.
* `t` : for every $i$, an $\mathcal{O}_E$-linear map from `D.La` to `(Di i).La`.
* `t_inj` : for every $i$ and every $a$ in `D.La`: $t_i(a)$ is divisible by `l.M'` in `(Di i).La` (there is $b$ with $t_i(a) = $ `l.M'` $\cdot b$, natural-number scalar) if and only if $a$ is divisible by `l.M'` in `D.La`.
* `t_surj` : for every $i$ and every $b$ in `(Di i).La` there are $a$ in `D.La` and $e$ in `(Di i).La` with $b = t_i(a) + $ `l.M'` $\cdot e$.
* `u` : for every $i$, a function whose input is an additive monoid homomorphism from `(Di i).La` into $\mathbb{C}^g$ and whose output is a $\mathbb{C}$-point of `Xo.X` (morphisms `Sp ℂ ⟶ Xo.X`).
* `ex` : for every $i$ and $P$, a function from $\mathbb{C}^g$ to morphisms in `Over Xo.X` from `Over.mk (u i P)` to $G$ (the exponential map onto the fibre).
* `over_σ` : for every $i$ and $P$, if $P$ is a period then `u i P` followed by `Xo.s` equals `spMap σ`.
* `ex_add` : for every $i$, $P$ that is a period, and all $z$, $w$: `ex i P` at $z+w$ is the product (group structure on morphisms into the group object $G$) of its values at $z$ and $w$.
* `ex_onto` : for a period $P$, `ex i P` is surjective.
* `ex_ker` : for a period $P$ and every $z$: `ex i P z` equals $1$ iff $z$ lies in the range of $P$.
* `ex_lin` : for a period $P$, every $a\in\mathcal{O}_E$ and every $z$: `ex i P` evaluated at the vector whose $k$-th coordinate is (`ty k` of $a$ coerced to $E$) times $z_k$ equals `ex i P z` followed by the action endomorphism `Xo.univ.t.act.act a`.
* `ex_weil` : for a period $P$, every natural $k$, all $a, b$ in `(Di i).La` and every complex unit $c$: if $0<k$ and the value of $c$ equals $\exp\!\bigl(-(2\pi i)\cdot \mathrm{EF}(a,b) / k\bigr)$ — precisely, `Complex.exp` of ((minus the product $2\cdot\pi\cdot i$, built from `Real.pi` and `Complex.I`) times the cast to $\mathbb{C}$ of `(Di i).EF a b`) divided by the cast of $k$ — then `Out.WeilIs` holds for the group object $G$, the line bundle `Xo.univ.t.PP.L`, the level $k$ (cast to $\mathbb{Z}$), the two points `ex i P` of $k^{-1}\cdot P(a)$ and of $k^{-1}\cdot P(b)$ (complex scalar multiplication by the inverse of the cast of $k$), and the unit `unitOn c`.
* `ex_eta` : for a period $P$ and every $a$ in the submodule obtained by multiplying the whole module `D.La` (as $\top$, a submodule over $\mathcal{O}_E$) by the ideal that is the image of `l.Mb` under `H.bar` (viewed as a ring homomorphism; `Ideal.map`), the composite of `toUnit` (from `Over.mk (u i P)`) with `Xo.univ.eta a` equals `ex i P` at the vector $M^{-1}\cdot P(t_i(a))$, where $M$ is `l.M` cast to $\mathbb{C}$.
* `ex_etaA` : for a period $P$ and every $a$ in `D.La`, `toUnit` followed by `Xo.univ.etaA a` equals `ex i P` at $A^{-1}\cdot P(t_i(a))$, $A$ being `l.A` cast to $\mathbb{C}$.
* `onto` : every $\mathbb{C}$-point $y$ of `Xo.X` with $y$ followed by `Xo.s` equal to `spMap σ` is of the form `u i P` for some $i$ and some period $P$ for $i$ (existential over $i$ and $P$ with the conjunction "period and `u i P` equals $y$").
* `disj` : for all $i$, $j$ and $P$, $P'$ with $P$ a period for $i$ and $P'$ a period for $j$: if `u i P` equals `u j P'` then $i = j$.
* `fibre` : for all $i$ and $P$, $P'$ both periods for $i$: `u i P` equals `u i P'` if and only if there exist an $\mathcal{O}_E$-linear automorphism $\gamma$ of `(Di i).La` (a linear equivalence) and a $\mathbb{C}$-linear automorphism $h$ of $\mathbb{C}^g$ such that (four conjuncts) $\gamma$ preserves `(Di i).EF`; for every $a$ in the submodule (image of `l.Mb` under `H.bar`)$\,\cdot\top$ of `(Di i).La` there is $e$ with $\gamma(a) = a + $ `l.M` $\cdot e$; for every $a$ there is $e$ with $\gamma(a) = a + $ `l.A` $\cdot e$; and for every $a$, $P'(\gamma(a)) = h(P(a))$.
* `hol` : for every $i$, every natural $m$, every set $B$ in $\mathbb{C}^m$ and every family $P$ of homomorphisms from `(Di i).La` into $\mathbb{C}^g$ (additive monoid homomorphisms) indexed by $\mathbb{C}^m$: if $B$ is open and `IsHolPeriods (Di i) ty B P`, then `IsHolTo B` holds for $b\mapsto$ `u i (P b)`, and `IsHolTo` holds on the product set $B\times\mathbb{C}^g$ (`B ×ˢ Set.univ`) for the family sending a pair $(b,z)$ to the underlying scheme morphism of `ex i (P b) z`.
* `ex_diff` : for every $i$ and every period $P$, two statements (conjunction): (a) for every $w\in\mathbb{C}^g$ there is a unique morphism $v$ in `Over Xo.X` from `epsPt (u i P)` to $G$ such that `IsDerivAt0` holds for the family $z\mapsto$ (`ex i P z`)`.left`, the vector $w$, and $v$`.left`; (b) for every such morphism $v$ whose closed point is correct — `spMap` of the ring homomorphism of `TrivSqZeroExt.fstHom ℂ ℂ ℂ` followed by $v$`.left` equals (`ex i P 0`)`.left` — there is a unique $w$ with `IsDerivAt0` for the same family, $w$ and $v$`.left`.
* `theta` : for every $i$, natural $m$, set $B$ in $\mathbb{C}^m$, family $P$ as in `hol`, $\mathbb{Z}$-linear isomorphism `bas` from `Fin g ⊕ Fin g → ℤ` to `(Di i).La`, unit `sgn` of $\mathbb{Z}$, and two matrix-valued families $h$ and $\tau$ (each assigning to $b\in\mathbb{C}^m$ a complex $g\times g$ matrix): if $B$ is open, $B$ is preconnected (`IsPreconnected`), `IsHolPeriods (Di i) ty B P` holds, the form is standard in the basis (for all $a$, $b$, `(Di i).EF` of `bas a` and `bas b` equals `sgn` coerced to $\mathbb{Z}$ times `omegaStd a b`), and for every $b\in B$ the entrywise imaginary part of $\tau(b)$ (`Matrix.map` with `Complex.im`) is positive definite (`Matrix.PosDef`) and for every $k$ in `Fin g` the matrix $h(b)$ sends (via `mulVec`) $P(b)$ of `bas` of the basis vector `Pi.single (Sum.inl k) 1` to the standard vector `Pi.single k 1`, and sends $P(b)$ of `bas` of `Pi.single (Sum.inr k) 1` to $\tau(b)$ times `Pi.single k 1`; then there exist characteristics $c_1, c_2\in\mathbb{C}^g$ with every coordinate of $c_1$ equal to $0$ or $1/2$, every coordinate of $c_2$ equal to $0$ or $1/2$, and `IsThetaFrame` holding for the rigidified bundle `Xo.univ.t.PP`, the set $B$, the family $b\mapsto$ `u i (P b)`, the family $(b,z)\mapsto$ the underlying scheme morphism of `ex i (P b) z`, and the function $(b,z)\mapsto$ `thetaChar` of $\tau(b)$, $c_1$, $c_2$ and $h(b)$ times $z$.
* `lift` : for every natural $m$, set $B$ in $\mathbb{C}^m$ and family $y$ of $\mathbb{C}$-points of `Xo.X` indexed by $\mathbb{C}^m$: if $B$ is open, every $y(b)$ for $b\in B$ lies over $\sigma$ ($y(b)$ followed by `Xo.s` equals `spMap σ`), and `IsHolTo B y`, then for every $b_0\in B$ there exist a set $B'$, an index $i$ in `Fin n` and a family $P$ of homomorphisms from `(Di i).La` into $\mathbb{C}^g$ (additive monoid homomorphisms) indexed by $\mathbb{C}^m$ such that $B'$ is open, $b_0\in B'$, $B'\subseteq B$, `IsHolPeriods (Di i) ty B' P` holds, and `u i (P b)` equals $y(b)$ for every $b\in B'$.

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.N1c`

A `Prop`-valued definition with no arguments (the section variables are not used, since it quantifies its own $E$): for every type $E$ with instances `Field`, `NumberField`, `IsCMField`, every $H$ of type `Host E`, every $D$ of type `Datum H`, every $l$ of type `Level H`, every `Xo` of type `Moduli D l`, every ring homomorphism $\sigma$ from `KA l` to $\mathbb{C}$, every natural $g$ and every `ty` from `Fin g` to embeddings $E\to\mathbb{C}$: if $1 \le$ `D.p` $+$ `D.q`, if $\sigma$ maps the element `ρ` of `baseKA l` to `H.rt0`, and if `IsTypeFn H D.p D.q ty` holds (three hypotheses in this order), then the type `FamilyUnif Xo σ ty` is nonempty.
