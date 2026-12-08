---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/DvrData.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.UnramExt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.ξ", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.DvrDataOver", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.SplitOver", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.DvrDataAt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.SplitsAt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.ξ_ab", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.dvrData_of_splitting"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "76c763c60f65032228b0a94769eb9839b35473cc8f8be3c11028e643909993b4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 8, "wrong": 0}
---

**Setting**

The module is a `noncomputable section` in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens the namespaces `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `IsLocalRing`, `NumberField`, `ReciprocityTheory.ChartRestriction.G.Out`, and `ReciprocityTheory.ChartRestriction.G.Semi`, and it opens the scoped notation `CategoryTheory.Obj`. We use the reference abbreviations `Sp R` for the spectrum scheme of a commutative ring `R`, and `spMap f` for the morphism of spectra induced by a ring homomorphism `f`. The reference notions `abLocus`, `SAB`, `SABMap`, `ValPt`, `Model`, `PELUnif`, `PsiUnitOn`, `TorsionIso`, `SplitExt`, `IsGt`, `ResidueField`, `maximalIdeal`, and `IsAdicComplete` are used with the meanings given in the reference material.

D1 uses only the explicit parameter `V : Type` with `[CommRing V]`. The field `W` of `UnramExt V` is also a type in `Type` (universe 0), so the structure `UnramExt V` lies in `Type 1`.

For D2–D8 the following ambient variables are implicit unless explicitly listed: `E : Type` with `[Field E]`, `[NumberField E]`, `[NumberField.IsCMField E]`; `H : Host E`; `D : Datum H`; `l : Level H`; `Xo : Moduli D l`; `c : Coeff l`; `O : Type` with `[CommRing O]`; `β : O →+* c.F`; and `Y : Model Xo c β`. Thus `Y` is a model of `Xo` with coefficients `c` and level structure `β`.

---

D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.UnramExt`

For an explicit type `V` in `Type` with a commutative ring structure, `UnramExt V` is a structure with the following fields, in order:

- `W : Type`, a type in `Type`;
- `ring : CommRing W`, an instance field;
- `dom : IsDomain W`, an instance field;
- `dvr : IsDiscreteValuationRing W`, an instance field;
- `alg : Algebra V W`, an instance field;
- `fin : Module.Finite V W`;
- `inj : Function.Injective (algebraMap V W)`;
- `unram : Algebra.FormallyUnramified V W`;
- `complete : IsAdicComplete (maximalIdeal W) W`.

After the structure is defined, the fields `ring`, `dom`, `dvr`, and `alg` are registered as instances. Thus `UnramExt V` packages a type `W` which is a domain and a discrete valuation ring, an algebra over `V`, finite as a `V`-module, with injective structure map, formally unramified over `V`, and complete with respect to its maximal ideal.

---

D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.ξ`

Let `P : ValPt Y` and `W : UnramExt P.V`. Then `ValPt.ξ P W` is the morphism of schemes

$$
\xi(P,W) \colon \operatorname{Sp}(W.W) \longrightarrow Y.X
$$

defined as the composite

$$
\operatorname{Sp}(W.W)
\xrightarrow{\operatorname{spMap}(\operatorname{algebraMap}(P.V,W.W))}
\operatorname{Sp}(P.V)
\xrightarrow{P.yt}
Y.X .
$$

Here `P.yt : Sp P.V ⟶ Y.X` is the field of the `ValPt` structure. This declaration is an abbreviation, so it is definitionally transparent.

---

D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.DvrDataOver`

Let `P : ValPt Y`, `W : UnramExt P.V`, and `t : SAB H (Sp W.W)`. Then `DvrDataOver P W t` is the proposition that there exists

$$
Q : \mathrm{PELUnif}(\operatorname{maximalIdeal}(W.W), t)
$$

such that both of the following hold:

1. For every `y` in the `X`-type of the underlying `DegPre` `Q.D.toPre`,
   

$$
\mathrm{PsiUnitOn}(Q.D.toPre, y, \xi(P,W)^{-1}(\mathrm{abLocus}(Y.t.G)))
$$

   holds. Here `ξ(P,W)` is `ValPt.ξ P W`, and the set is a subset of `Sp(W.W)`.

2. `Q.TorsionIso` holds.

Equivalently, `DvrDataOver P W t` asserts the existence of a PEL-uniformisation `Q` over the complete local ring `W.W` with maximal ideal `maximalIdeal W.W`, whose associated `DegPre` satisfies the `PsiUnitOn` condition on the whole preimage of the abelian locus of `Y.t.G`, and whose torsion isomorphism condition holds.

---

D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SplitOver`

Let `V : Type` with `[CommRing V]`, let `W : UnramExt V`, and let `t : SAB H (Sp W.W)`. Then `SplitOver W t` is the proposition that there exists

$$
S : \mathrm{SplitExt}(\operatorname{Sp}(\operatorname{ResidueField}(W.W)))
$$

such that

$$
S.\mathrm{IsGt}\bigl((\mathrm{Over.pullback}(\operatorname{spMap}(\operatorname{residue}(W.W)))) .\mathrm{obj}\, t.G\bigr)
$$

holds. In words, `SplitOver W t` means that after pulling back the group object `t.G` from `Sp(W.W)` to the spectrum of the residue field of `W.W` along the residue morphism, the resulting group object admits a split extension `S` satisfying the `IsGt` condition (i.e. having a `GtDatum`).

---

D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.DvrDataAt`

Let `P : ValPt Y`. Then `DvrDataAt P` is the proposition that there exist

- `W : UnramExt P.V`,
- `t : SAB H (Sp W.W)`,
- `m : SABMap t Y.t (ValPt.ξ P W)`, a map of `SAB` structures from `t` to `Y.t` lying over the morphism `ξ(P,W) : Sp(W.W) ⟶ Y.X`,

such that both `SplitOver W t` and `DvrDataOver P W t` hold.

Thus `DvrDataAt P` combines the splitting condition at the residue field with the PEL-uniformisation data over the complete discrete valuation ring.

---

D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SplitsAt`

Let `P : ValPt Y`. Then `SplitsAt P` is the proposition that there exist

- `W : UnramExt P.V`,
- `t : SAB H (Sp W.W)`,
- `m : SABMap t Y.t (ValPt.ξ P W)`,

such that `SplitOver W t` holds. This is the same existential shape as `DvrDataAt P`, but without requiring `DvrDataOver P W t`.

---

D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ValPt.ξ_ab`

Let `P : ValPt Y` and `W : UnramExt P.V`. Then the set

$$
(\xi(P,W))^{-1}\bigl(\mathrm{abLocus}(Y.t.G)\bigr)
$$

is nonempty as a subset of the points of `Sp(W.W)`. Equivalently, there exists a point of `Sp(W.W)` whose image under `ValPt.ξ P W` lies in the abelian locus of `Y.t.G`.

Proof outline:

1. A private auxiliary lemma constructs a ring homomorphism
   

$$
\mathrm{lift} : P.K' \longrightarrow \operatorname{FractionRing}(W.W)
$$

   satisfying
   

$$
\mathrm{lift}\circ \operatorname{algebraMap}(P.V,P.K')
   =
   \operatorname{algebraMap}(W.W,\operatorname{FractionRing}(W.W))
   \circ \operatorname{algebraMap}(P.V,W.W).
$$

   This is the universal property of the fraction field, applied to the injective composite
   $P.V \to W.W \to \operatorname{FractionRing}(W.W)$.

2. A private auxiliary lemma shows that the spectrum of a field is nonempty. Applying it to `FractionRing W.W` gives a point `z` of
   $\operatorname{Sp}(\operatorname{FractionRing}(W.W))$.

3. A private auxiliary lemma states that, under the compatibility condition on `lift`, one has
   

$$
\operatorname{spMap}(W.W\to\operatorname{FractionRing}(W.W)) \circ \xi(P,W)
   =
   \operatorname{spMap}(\mathrm{lift}) \circ P.y \circ Y.j .
$$

   This follows from the definition of `ξ(P,W)`, the compatibility field `P.ext` of `ValPt`, and functoriality of `Spec`.

4. Evaluating this equality at `z` gives
   

$$
(\xi(P,W))(\operatorname{spMap}(W.W\to\operatorname{FractionRing}(W.W))(z))
   =
   \operatorname{pullback.fst}(Y.s,\operatorname{spMap}\beta)
     \bigl(Y.jQ(P.y(\operatorname{spMap}(\mathrm{lift})(z)))\bigr).
$$

5. Another private auxiliary lemma, using the model field `Y.ab_gen`, shows that for every point `p` of `Xo.XF c`, the point `Y.jQ p` lies in the preimage under `pullback.fst(Y.s, spMap β)` of `abLocus(Y.t.G)`. Applying this to `p = P.y(spMap lift z)` shows that the right-hand side above lies in `abLocus(Y.t.G)`.

Thus the point
$\operatorname{spMap}(W.W\to\operatorname{FractionRing}(W.W))(z)$ lies in the preimage of the abelian locus under `ξ(P,W)`, proving nonemptiness.

---

D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.dvrData_of_splitting`

Let `Y : Model Xo c β`, let `h3 : Y.N3` be a proof that `Y` satisfies the N3 condition from the reference material, let `P : ValPt Y`, and let `hs : SplitsAt P`. Then `DvrDataAt P` holds.

Proof outline:

1. Unpack `hs : SplitsAt P` to obtain `W : UnramExt P.V`, `t : SAB H (Sp W.W)`, a `SABMap m : SABMap t Y.t (ValPt.ξ P W)`, and a proof `hsp : SplitOver W t`.

2. Establish the required characteristic-zero instances:
   - `CharZero P.K'` is the field `P.char0` of `ValPt`;
   - `CharZero P.V` follows from the injective algebra map `P.V → P.K'` and `CharZero P.K'`;
   - `CharZero W.W` follows from the injectivity of `P.V → W.W` and `CharZero P.V` (by natural-number cast injectivity).

3. Apply the N3 hypothesis `h3` with the ring `R = W.W`. The required hypotheses are:
   - `W.W` is a commutative ring, a domain, and a local ring (from `UnramExt`);
   - `CharZero W.W`, just established;
   - `IsNoetherianRing W.W` and `IsIntegrallyClosed W.W`, available from the discrete valuation ring structure;
   - `IsAdicComplete (maximalIdeal W.W) W.W`, which is the `complete` field of `W`;
   - the morphism `ξ = ValPt.ξ P W : Sp W.W ⟶ Y.X`;
   - the object `t : SAB H (Sp W.W)`;
   - the `SABMap m : SABMap t Y.t ξ`;
   - the nonemptiness of `ξ⁻¹(abLocus(Y.t.G))`, supplied by D7 `ValPt.ξ_ab P W`;
   - the splitting condition `SplitOver W t`, supplied by `hsp`.

4. The conclusion of N3 is exactly
   

$$
\mathrm{UniformisationConclusion}\bigl(t,\xi^{-1}(\mathrm{abLocus}(Y.t.G))\bigr).
$$

   By definition, this gives a
   

$$
Q : \mathrm{PELUnif}(\operatorname{maximalIdeal}(W.W), t)
$$

   such that for every `y` in `Q.D.toPre.X`, `PsiUnitOn Q.D.toPre y (ξ⁻¹(abLocus(Y.t.G)))` holds, and `Q.TorsionIso` holds. This is precisely `DvrDataOver P W t`.

5. Combining this `DvrDataOver P W t` with the already known `SplitOver W t` and the witnesses `W`, `t`, `m` gives `DvrDataAt P`.
