---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/LinCombTrivG.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.Inh.geomConn_id", "ReciprocityTheory.ChartRestriction.G.Out.Inh.trivLB", "ReciprocityTheory.ChartRestriction.G.Out.Inh.trivLB_isLB", "ReciprocityTheory.ChartRestriction.G.Out.Inh.powOver_triv_g", "ReciprocityTheory.ChartRestriction.G.Out.Inh.surj_appLE"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "949ef6e33de20d91700dad24c762df7be200f7b51e5c0bd04727c74ac9d167fe", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 1, "verified": 5, "wrong": 1}
---

# Setting

The module is a noncomputable section with implicit arguments disabled. It lives in the namespace `ReciprocityTheory.ChartRestriction.G.Out.Inh`, opens the usual category-theoretic and algebraic-geometric namespaces, and opens `ReciprocityTheory.ChartRestriction.G.Semi`, so names from `Semi` are used unqualified. A local instance makes the category of objects over a base scheme cartesian monoidal. All schemes occurring in the declarations are schemes in universe `0`, i.e. `Scheme.{0}`. In D4 the index type `K` is a type in `Type` equipped with a finite type instance. The structure `PolAV S` lies in `Type 1`. The scheme variable `S : Scheme.{0}` is introduced before D7 and is an explicit parameter of D7.

## D1. `ReciprocityTheory.ChartRestriction.G.Out.Inh.geomConn_id`

This is an instance. For every scheme `S : Scheme.{0}`, it supplies the instance that the identity morphism on `S` is geometrically connected. There are no additional hypotheses.

Proof: use the criterion for geometric connectedness. Given an algebraically closed field and a morphism from its spectrum to `S`, the pullback along the identity morphism is canonically isomorphic to the trivial pullback. Since one side of the pullback square is an identity, the pullback scheme is isomorphic to the spectrum of the field. The spectrum of a field is connected, and the canonical homeomorphism from that spectrum to the pullback scheme is continuous and surjective, so the pullback scheme is connected. This verifies the criterion.

## D2. `ReciprocityTheory.ChartRestriction.G.Out.Inh.trivLB`

For an explicit scheme `X : Scheme.{0}`, this defines the trivial `LB` object on `X`. Its fields are:

- the index type is the singleton type `PUnit`;
- the open subset attached to the unique index is the top open of `X`;
- the transition unit attached to any two indices is the unit element of the units of sections over the intersection of the top open with itself.

Thus the definition has one explicit parameter `X : Scheme.{0}` and no assumptions.

## D3. `ReciprocityTheory.ChartRestriction.G.Out.Inh.trivLB_isLB`

For every explicit scheme `X : Scheme.{0}`, the theorem states that the trivial `LB` object on `X` satisfies the line-bundle condition, i.e. `(trivLB X).IsLB`.

Equivalently, the three conditions of `LB.IsLB` hold:

1. the opens of `trivLB X` cover `X`, since the only open is the top open;
2. the self-transition condition holds for the unique index, since the transition unit is `1` and restriction preserves `1`;
3. the cocycle condition holds for all indices, again because all transition units are `1` and the identity reduces to `1 * 1 = 1`.

Proof: the cover condition is immediate. The self-transition condition follows from `map_one`. The cocycle condition also follows by rewriting all transition units to `1`, applying `map_one` to the restrictions, and using `one_mul`.

## D4. `ReciprocityTheory.ChartRestriction.G.Out.Inh.linComb_triv_g`

Let `X` and `Y` be implicit schemes in universe `0`. Let `K` be an implicit type in `Type` with a finite type instance. Let `φ : K → (Y ⟶ X)` and `ε : K → ℤ` be explicit. Let `j` and `j'` be explicit index functions from `K` to the index type of the trivial `LB` on `X`, namely the singleton type.

The theorem states that for the `LB` object obtained by applying the linear-combination construction `LB.LinComb` to `trivLB X`, the morphism family `φ`, and the integer weights `ε`, the transition unit at the pair of indices `(j, j')` is equal to `1`.

Proof: unfold the transition unit of `LB.LinComb`. It is a finite product over `K` of factors obtained by pulling back the transition units of `trivLB X` and raising them to the integer powers `ε k`. Every transition unit of `trivLB X` is `1`; restriction and pullback preserve `1`; every integer power of `1` is `1`. Applying the product-equals-one lemma for finite products shows the whole product is `1`.

## D5. `ReciprocityTheory.ChartRestriction.G.Out.Inh.powOver_triv_g`

Let `S : Scheme.{0}` be implicit, let `A : Over S` be explicit, let `U : S.Opens` be explicit, and let `N : ℕ` be explicit. Let `j` and `j'` be explicit indices of the `LB` object obtained by applying `powOver` to `A`, the trivial `LB` on `A.left`, the open `U`, and the natural number `N`.

The theorem states that the transition unit of this `powOver` object at `(j, j')` is equal to `1`.

Proof: this is the special case of D4 `linComb_triv_g` obtained by taking the source scheme to be `A.left`, the target scheme to be the open subscheme associated to the inverse image of `U`, the index type to be `Fin N`, the morphism family to be the canonical inclusion of that inverse-image open, and all weights to be `1`. This is exactly the definition of `powOver`.

## D6. `ReciprocityTheory.ChartRestriction.G.Out.Inh.surj_appLE`

Let `X` and `Y` be implicit schemes in universe `0`. Let `f : X ⟶ Y` be explicit, and assume `f` is an isomorphism. Let `D` be an explicit open subset of `X`, assume `D = ⊤`, and let `e` be an explicit proof that `D` is contained in the inverse image under `f` of the top open of `Y`.

The theorem states that the underlying function of the ring homomorphism on sections induced by `f` from global sections of `Y` to sections of `X` over `D` is surjective.

Proof: substitute `D = ⊤`. The inclusion of `D` into the inverse image of the top open is an isomorphism of open subschemes, because both are the top open. Since `f` is an isomorphism, the induced map on global sections is an isomorphism of commutative rings. Composing with the isomorphism coming from the inclusion shows that the induced ring homomorphism is an isomorphism, hence bijective, and therefore surjective.

## D7. `ReciprocityTheory.ChartRestriction.G.Out.Inh.zeroPolAV`

For an explicit scheme `S : Scheme.{0}`, this is a noncomputable definition of an element of the structure `PolAV S` (which lies in `Type 1`). Its fields, in the order of `PolAV`, are as follows.

1. The field `A` is the monoidal unit object in the category of objects over `S`. Its underlying scheme is `S`, and its structure morphism is the identity morphism on `S`.

2. The group-object instance on `A` is the canonical group-object instance on the monoidal unit.

3. The field `isAb` is a proof that `A` is an abelian scheme. Its components are:
   - `comm`: the canonical commutative monoid object instance on `A`;
   - `smooth`: a proof that the structure morphism of `A`, namely the identity on `S`, is smooth;
   - `proper`: a proof that this structure morphism is proper;
   - `geomConnected`: a proof that this structure morphism is geometrically connected, using the instance D1 `geomConn_id S`.

4. The field `g` is `0`.

5. The field `smoothDim` is a proof that the structure morphism of `A` is smooth of relative dimension `0`. This is the standard instance for the identity morphism on `S`.

6. The field `L` is the trivial `LB` on `A.left`, equivalently on `S`.

7. The field `isLB` is the proof from D3 `trivLB_isLB` that this trivial `LB` satisfies `IsLB`.

8. The field `rigid` is a proof of `Rigidified A L`. The witness is the generator of the pullback of `L` along the unit section of `A` whose component at every index is the unit `1`. The generator condition is checked using D4 `linComb_triv_g`: all transition units of the pulled-back trivial `LB` are `1`, and the required equality reduces to `1 = 1 * 1` after applying `map_one` and `one_mul`.

9. The field `sym` is a proof of `Sym A L`. For every point of `S`, one takes the open `U = ⊤`. The required generator for the two-term linear combination is again the constant unit generator, with every component equal to `1`. Its generator condition is checked using D4 `linComb_triv_g`, because the relevant transition units are all `1`.

10. The field `ample` is a proof of `RelAmple A L`. For every affine open `U` of `S`, one takes `N = 1` and `M = 0`. The family of sections is the constant family consisting of the unique section `s0` of `powOver A L U 1` whose every component is the ring unit `1`. Then:
    - the section `s0` is compatible with the transition units because those transition units are `1` by D5 `powOver_triv_g`;
    - its nonzero locus is the top open, since each component is `1` and the basic open of `1` is top;
    - the nonzero locus is affine: after identifying the underlying scheme of `A` with `S`, the relevant open is `U`, which is affine by hypothesis, and the top open of an affine scheme is affine;
    - the auxiliary section `r` from the single index is chosen constantly equal to `1`;
    - the compatibility condition in `RelAmple` holds because all transition units and all chosen sections are `1`, so it reduces to `1 = 1 * 1`;
    - the required polynomial evaluation map is surjective: apply D6 `surj_appLE` to the restriction of the identity morphism over `U`. Given any section on the nonzero locus, this surjectivity lifts it to a section `a` of the coefficient ring, and the constant polynomial `C a` evaluates to that section by the standard evaluation property of constant polynomials.

11. The field `ktriv` is a proof of `KTriv A L`. Since `A` is the terminal object in the category of objects over `S`, every morphism into `A` is unique. For any commutative ring, morphism from its spectrum to `S`, and morphism into `A`, the conclusion that the morphism equals the composite of the canonical map from the base with the unit section of `A` follows from uniqueness of morphisms to the terminal object. The local-generation hypothesis involving `translDiff` is not needed.
