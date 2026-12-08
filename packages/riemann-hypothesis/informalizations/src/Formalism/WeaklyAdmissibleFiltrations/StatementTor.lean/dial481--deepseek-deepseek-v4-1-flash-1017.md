---
module: "src/Formalism/WeaklyAdmissibleFiltrations/StatementTor.lean"
declarations: ["Formalism.WeaklyAdmissibleFiltrations.actT", "Formalism.WeaklyAdmissibleFiltrations.StableSub", "Formalism.WeaklyAdmissibleFiltrations.actQ", "Formalism.WeaklyAdmissibleFiltrations.BQ", "Formalism.WeaklyAdmissibleFiltrations.actD", "Formalism.WeaklyAdmissibleFiltrations.BD"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f6cc3d2af2f6e70e7d3e737316eeb33802234906f60721c3b9bd18c5f2d1fb8c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 12, "verified": 6, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.WeaklyAdmissibleFiltrations`, with `Module` and `TensorProduct` opened. All named types are in `Type` (universe 0). The account uses the reference structures `PeriodData` and `Lattice`, and the reference submodules `latticeCocycles`, `latticeFiniteCocycles`, and `finiteCocycles`, without expanding them.

The first variable block (Tor) has the following ambient data. All typeclass arguments are implicit.  
- `G : Type`, with `[Group G]`.  
- `Qp, K₀, K : Type`, with `[Field Qp]`, `[Field K₀]`, `[Field K]`, algebra structures `[Algebra Qp K₀]`, `[Algebra Qp K]`, `[Algebra K₀ K]`, and `[IsScalarTower Qp K₀ K]`.  
- `B, BdR : Type`, with `[CommRing B]`, `[CommRing BdR]`, algebra structures `[Algebra Qp B]`, `[Algebra K₀ B]`, `[IsScalarTower Qp K₀ B]`, `[Algebra Qp BdR]`, `[Algebra K₀ BdR]`, `[Algebra K BdR]`, `[IsScalarTower Qp K BdR]`, `[IsScalarTower K₀ K BdR]`, and `[IsScalarTower Qp K₀ BdR]`.  
- `PD : PeriodData G Qp K₀ K B BdR`; this is an explicit section parameter exactly when a declaration uses it.  
- `LL : Type`, with `[Field LL]` and `[Algebra Qp LL]`.  
- `O : Type`, with `[CommRing O]` and `[Algebra O LL]`.  
- `V : Type`, with `[AddCommGroup V]`, `[Module LL V]`, `[Module Qp V]`, `[IsScalarTower Qp LL V]`, `[Module O V]`, and `[IsScalarTower O LL V]`.  
- `ρ : Representation LL G V`.

The second variable block (TorMore) has the same ambient data, with an additional `[TopologicalSpace G]`. For the last three declarations below, one also has `[TopologicalSpace V]`, `[ContinuousAdd V]`, and `[ContinuousConstSMul LL V]`. Unused section variables are not parameters of a declaration.

D1. `Formalism.WeaklyAdmissibleFiltrations.actT`  
This is a definition. It uses the Tor-section data relevant to `G`, `LL`, `O`, `V`, and `ρ`; it does not use `PD`, `Qp`, `K₀`, `K`, `B`, or `BdR`. The explicit arguments are `L : Lattice (O := O) ρ` and `g : G`. It defines an `O`-linear endomorphism of the subtype `L.T` (the `O`-submodule `L.T` of `V`, regarded as a type). It is the restriction to `L.T` of the `O`-linear map obtained from `ρ g` by restricting scalars from `LL` to `O`; the required stability of `L.T` is `L.stable g`. Thus, for `x ∈ L.T`, it sends `x` to `ρ g x` inside `L.T`.

D2. `Formalism.WeaklyAdmissibleFiltrations.StableSub`  
This is a definition. It has the same ambient data as D1. The explicit arguments are `L : Lattice (O := O) ρ` and `I : Submodule O L.T`. It defines the proposition that for every `g : G` and every `x ∈ I`, the element `actT L g x` again lies in `I`. In other words, `I` is stable under the action of `G` on `L.T`.

D3. `Formalism.WeaklyAdmissibleFiltrations.actQ`  
This is a definition. It has the same ambient data as D1. The explicit arguments are `L : Lattice (O := O) ρ`, `I : Submodule O L.T`, a proof `hI : StableSub L I`, and `g : G`. It defines the `O`-linear map on the quotient `L.T / I` induced by `actT L g`; the stability `hI g` is used to show that `actT L g` maps `I` into itself. On classes it sends the class of `x` to the class of `actT L g x`.

D4. `Formalism.WeaklyAdmissibleFiltrations.quotientCocycles`  
This is a definition. It additionally assumes `[TopologicalSpace G]`. The explicit arguments are `L : Lattice (O := O) ρ`, `I : Submodule O L.T`, and `hI : StableSub L I`. It defines an `O`-submodule of the function space `G → (L.T / I)`. Its elements are locally constant functions `c` satisfying, for all `g h : G`,

$$
c(g h) = c(g) + \operatorname{actQ}(L,I,hI,g)(c(h)).
$$

Thus it is the submodule of locally constant 1-cocycles for the quotient action `actQ`.

D5. `Formalism.WeaklyAdmissibleFiltrations.BQ`  
This is a definition. It has the same ambient data as D1. The explicit arguments are `L : Lattice (O := O) ρ`, `I : Submodule O L.T`, and `hI : StableSub L I`. It defines the `O`-submodule of `G → (L.T / I)` consisting of the range of the product map whose `g`-component is `actQ L I hI g - id`. Equivalently, these are the coboundaries `g ↦ actQ(L,I,hI,g)(x) - x` for some `x : L.T / I`.

D6. `Formalism.WeaklyAdmissibleFiltrations.QuotientCohomology`  
This is a type abbreviation. It assumes `[TopologicalSpace G]`. The explicit arguments are `L : Lattice (O := O) ρ`, `I : Submodule O L.T`, and `hI : StableSub L I`. It defines the type

$$
\left(\operatorname{quotientCocycles} L I hI\right)
\big/
\left(\operatorname{BQ} L I hI \text{ pulled back along the subtype inclusion}\right).
$$

More precisely, it is the quotient of the subtype of `quotientCocycles L I hI` by the preimage of `BQ L I hI` under the subtype map into `G → (L.T / I)`. This is the first cohomology of the quotient action with locally constant cocycles.

D7. `Formalism.WeaklyAdmissibleFiltrations.evT`  
This is a definition. It assumes `[TopologicalSpace G]`, `[TopologicalSpace V]`, `[ContinuousAdd V]`, and `[ContinuousConstSMul LL V]`. It does not use `PD`. The explicit arguments are `L : Lattice (O := O) ρ` and `g : G`. It defines an `O`-linear map

$$
\operatorname{latticeCocycles} L \longrightarrow L.T,
$$

namely evaluation at `g`: a lattice cocycle `c` is sent to `c(g)`, regarded as an element of `L.T`. The fact that `c(g)` lies in `L.T` comes from membership in `latticeCocycles L`.

D8. `Formalism.WeaklyAdmissibleFiltrations.redT`  
This is a definition. It assumes the same topology and continuity conditions as D7. It does not use `PD` or `hI`. The explicit arguments are `L : Lattice (O := O) ρ` and `I : Submodule O L.T`. It defines an `O`-linear map

$$
\operatorname{latticeCocycles} L \longrightarrow \bigl(G \to (L.T / I)\bigr),
$$

sending a lattice cocycle `c` to the function `g ↦ (c(g) mod I)`. Equivalently, it is the product over `g : G` of the quotient map `I.mkQ` composed with `evT L g`.

D9. `Formalism.WeaklyAdmissibleFiltrations.HfQ`  
This is a definition. It uses the explicit section parameter `PD` and assumes the same topology and continuity conditions as D7. The explicit arguments are `L : Lattice (O := O) ρ`, `I : Submodule O L.T`, and `hI : StableSub L I`. It defines the `O`-submodule of `G → (L.T / I)`

$$
\left(\left(\operatorname{latticeFiniteCocycles} PD L\right)
\text{ pulled back along } \operatorname{latticeCocycles} L \subseteq G \to V\right)
\text{ mapped by } \operatorname{redT} L I
\;\; \vee \;\;
\operatorname{BQ} L I hI .
$$

Here `∨` is the join (supremum) of submodules. Thus `HfQ` consists of reductions modulo `I` of finite lattice cocycles, together with the coboundaries `BQ`.

D10. `Formalism.WeaklyAdmissibleFiltrations.quotientFiniteCohomology`  
This is a definition. It uses `PD` and assumes the same topology and continuity conditions as D7. The explicit arguments are `L : Lattice (O := O) ρ`, `I : Submodule O L.T`, and `hI : StableSub L I`. It defines an `O`-submodule of `QuotientCohomology L I hI`. It is the image under the quotient map from `quotientCocycles L I hI` to `QuotientCohomology L I hI` of the preimage of `HfQ PD L I hI` under the subtype inclusion

$$
\operatorname{quotientCocycles} L I hI \hookrightarrow G \to (L.T / I).
$$

Equivalently, it is the finite part of the quotient cohomology, represented by cocycles lying in `HfQ`.

D11. `Formalism.WeaklyAdmissibleFiltrations.Z1urQ`  
This is a definition in the TorMore block, so it assumes `[TopologicalSpace G]` but not a topology on `V`. It does not use `PD`. The explicit arguments are `L : Lattice (O := O) ρ`, `I : Submodule O L.T`, `hI : StableSub L I`, and `J : Subgroup G`. It defines an `O`-submodule of `G → (L.T / I)`. Its elements are functions `c` such that `c` lies in `quotientCocycles L I hI` and there exists `x : L.T / I` satisfying, for every `g ∈ J`,

$$
c(g) = \operatorname{actQ}(L,I,hI,g)(x) - x.
$$

Thus it is the submodule of quotient cocycles whose restriction to `J` is a coboundary.

D12. `Formalism.WeaklyAdmissibleFiltrations.actD`  
This is a definition. It does not use `PD` or any topology. The explicit arguments are `L : Lattice (O := O) ρ` and `g : G`. It defines an `O`-linear endomorphism of the quotient `V / L.T` induced by the `O`-linear map obtained from `ρ g` by restricting scalars from `LL` to `O`. The stability `L.stable g` shows that `L.T` is mapped into itself. On classes it sends the class of `v` to the class of `ρ g v`.

D13. `Formalism.WeaklyAdmissibleFiltrations.divisibleCocycles`  
This is a definition. It assumes `[TopologicalSpace G]` but not a topology on `V`, and it does not use `PD`. The explicit argument is `L : Lattice (O := O) ρ`. It defines an `O`-submodule of `G → (V / L.T)`. Its elements are locally constant functions `c` satisfying, for all `g h : G`,

$$
c(g h) = c(g) + \operatorname{actD}(L,g)(c(h)).
$$

Thus it is the submodule of locally constant 1-cocycles for the action `actD` on the divisible quotient.

D14. `Formalism.WeaklyAdmissibleFiltrations.BD`  
This is a definition. It does not use `PD` or any topology. The explicit argument is `L : Lattice (O := O) ρ`. It defines the `O`-submodule of `G → (V / L.T)` consisting of the range of the product map whose `g`-component is `actD L g - id`. Equivalently, these are the coboundaries `g ↦ actD(L,g)(x) - x` for some `x : V / L.T`.

D15. `Formalism.WeaklyAdmissibleFiltrations.DivisibleCohomology`  
This is a type abbreviation. It assumes `[TopologicalSpace G]` and does not use `PD`. The explicit argument is `L : Lattice (O := O) ρ`. It defines the type

$$
\left(\operatorname{divisibleCocycles} L\right)
\big/
\left(\operatorname{BD} L \text{ pulled back along the subtype inclusion}\right).
$$

More precisely, it is the quotient of the subtype of `divisibleCocycles L` by the preimage of `BD L` under the subtype map into `G → (V / L.T)`. This is the first cohomology of the divisible quotient with locally constant cocycles.

D16. `Formalism.WeaklyAdmissibleFiltrations.HfD`  
This is a definition. It uses `PD` and assumes `[TopologicalSpace G]`, `[TopologicalSpace V]`, `[ContinuousAdd V]`, and `[ContinuousConstSMul LL V]`. The explicit arguments are `PD` (as a section parameter) and `L : Lattice (O := O) ρ`. It defines the `O`-submodule of `G → (V / L.T)`

$$
\left(\left(\operatorname{finiteCocycles} PD \rho\right)
\text{ restricted in scalars to } O\right)
\text{ mapped by postcomposition with } V \to V/L.T
\;\; \vee \;\;
\operatorname{BD} L .
$$

Here the map postcomposes a function `G → V` with the quotient map `V → V/L.T`, and `∨` is the join of submodules. Thus `HfD` consists of reductions modulo `L.T` of finite cocycles, together with the coboundaries `BD`.

D17. `Formalism.WeaklyAdmissibleFiltrations.divisibleFiniteCohomology`  
This is a definition. It uses `PD` and assumes the same topology and continuity conditions as D16. The explicit arguments are `PD` and `L : Lattice (O := O) ρ`. It defines an `O`-submodule of `DivisibleCohomology L`. It is the image under the quotient map from `divisibleCocycles L` to `DivisibleCohomology L` of the preimage of `HfD PD L` under the subtype inclusion

$$
\operatorname{divisibleCocycles} L \hookrightarrow G \to (V / L.T).
$$

Equivalently, it is the finite part of the divisible cohomology, represented by cocycles lying in `HfD`.

D18. `Formalism.WeaklyAdmissibleFiltrations.divisibleFiniteCohomologyLength`  
This is a definition. It uses `PD` and assumes the same topology and continuity conditions as D16. The explicit arguments are `PD` and `L : Lattice (O := O) ρ`. It defines an element of `ℕ∞` (the extended natural numbers), namely

$$
\operatorname{Module.length}_O \bigl(\operatorname{divisibleFiniteCohomology} PD L\bigr),
$$

the length of the `O`-module underlying the submodule `divisibleFiniteCohomology PD L`. No finiteness hypothesis is imposed; the value may be infinite.
