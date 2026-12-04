---
module: "src/Formalism/LatticeLocalGlobal/LatticeLocalGlobalOfGlobal.lean"
declarations: ["Formalism.LatticeLocalGlobalTheory.SUnitIsUnit", "Formalism.LatticeLocalGlobalTheory.LatticeLocalGlobalOfGlobal", "Formalism.LatticeLocalGlobalTheory.gramσ", "Formalism.LatticeLocalGlobalTheory.GramChangeσ", "Formalism.LatticeLocalGlobalTheory.DualGramσ", "Formalism.LatticeLocalGlobalTheory.IndexWellDefined", "Formalism.LatticeLocalGlobalTheory.DetIntegral", "Formalism.LatticeLocalGlobalTheory.HeightFromPeriod"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "15f39c7c43c72a06776c36572d9b65750978337cdd1f983509f84cf1bb9a5f53", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 3, "verified": 8, "wrong": 0}
---

# Setting

The entire module is in a `noncomputable` section and in the namespace `Formalism.LatticeLocalGlobalTheory`. It opens `IsDedekindDomain`; hence `HeightOneSpectrum R` denotes the height-one spectrum of a Dedekind domain `R`, with `w.asIdeal` the associated height-one prime ideal and `w.valuation L` the valuation on `L` at `w`.

All type parameters in the declarations are required to lie in `Type` (universe 0). The module contains only definitions; several of them are definitions of propositions. There are no theorem or instance declarations. When `Fintype n` and `DecidableEq n` are assumed, `n` is a finite index type with decidable equality, and `Fintype.card n` is its cardinality. `Matrix n n K` is the type of `n` by `n` matrices over `K`; `Module.Basis n R A` is a basis of `A` over `R` indexed by `n`; `Module.Dual R M` is the `R`-linear dual. The symbol `⊤` denotes the top submodule. The reference definition `locAt` is used but not restated.

## D1. `Formalism.LatticeLocalGlobalTheory.OneMapIntegralBig`

This defines the following proposition. For all types `R`, `L`, `K`, `V`, `EE`, with `R` a commutative ring and a Dedekind domain, `L` a field and an `R`-algebra that is a fraction ring of `R`, `K` a field with `L`-algebra and `R`-algebra structures compatible via the scalar tower `R → L → K`, `V` an additive commutative group with `K`-module and `R`-module structures compatible via the scalar tower `R → K → V`, and `EE` an additive commutative group with `K`-module and `R`-module structures compatible via the scalar tower `R → K → EE`, and for all `R`-submodules `N ⊆ V` and `RR ⊆ EE`, all `K`-bilinear maps `B : V × EE → K`, and all functions `ζ : HeightOneSpectrum R → L`, if `HeightOneSpectrum R` is nonempty, if `w.valuation L (ζ w) = 1` for every `w`, and if for every `w`, every `φ ∈ N`, and every `F ∈ RR` there exists `p ∈ L` such that `w.valuation L p ≤ 1` and

$$
\operatorname{algebraMap}_{L\to K}(\zeta w)\cdot B(\varphi,F)=\operatorname{algebraMap}_{L\to K}(p),
$$

then there exists an `R`-linear map

$$
\beta : N \to \operatorname{Dual}_R(RR)
$$

such that for every `φ ∈ N` and `F ∈ RR`,

$$
\operatorname{algebraMap}_{R\to K}(\beta(\varphi)(F))=B(\varphi,F).
$$

The typeclass assumptions are implicit instance arguments; the data `N`, `RR`, `B`, `ζ`, and the listed hypotheses are bound explicitly inside the proposition.

## D2. `Formalism.LatticeLocalGlobalTheory.SUnitIsUnit`

This defines the following proposition. For all types `R`, `L`, with `R` a commutative ring and a Dedekind domain, `L` a field and an `R`-algebra that is a fraction ring of `R`, and for all `s ∈ R` and `z ∈ L` with `z ≠ 0`, if there exists `n ∈ ℕ` such that

$$
\operatorname{algebraMap}_{R\to L}(s)^n z
$$

is integral over `R`, and if there exists `n ∈ ℕ` such that

$$
\operatorname{algebraMap}_{R\to L}(s)^n z^{-1}
$$

is integral over `R`, then for every height-one prime `w : HeightOneSpectrum R`, if `s ∉ w.asIdeal`, then

$$
w.valuation L z = 1.
$$

## D3. `Formalism.LatticeLocalGlobalTheory.LatticeLocalGlobalOfGlobal`

This defines the following proposition. For all types `R`, `L`, `EE`, with `R` a commutative ring and a Dedekind domain, `L` a field and an `R`-algebra that is a fraction ring of `R`, and `EE` an additive commutative group with `L`-module and `R`-module structures compatible via the scalar tower `R → L → EE`, and for all `R`-submodules `Λ₀ ⊆ EE`, all functions `Λ' : HeightOneSpectrum R → Submodule_R(EE)`, and all finite sets `S` of height-one primes, if `Λ₀` is finitely generated over `R`, if the `L`-span of the underlying set of `Λ₀` is all of `EE`, if `Λ' w` is finitely generated over `R` for every `w`, if the `L`-span of the underlying set of `Λ' w` is all of `EE` for every `w`, and if `Λ' w = Λ₀` for every `w ∉ S`, then there exists an `R`-submodule `RR ⊆ EE` such that

$$
(RR : \operatorname{Set} EE)=\{x\in EE\mid \forall w,\ x\in \operatorname{locAt} w(\Lambda' w)\},
$$

`RR` is finitely generated over `R`, the `L`-span of `RR` is all of `EE`, and for every `w`,

$$
\operatorname{locAt} w(RR)=\operatorname{locAt} w(\Lambda' w).
$$

## D4. `Formalism.LatticeLocalGlobalTheory.gramσ`

This defines a function. Its implicit parameters are types `K`, `M`, `n`, with `K` a commutative ring, `M` an additive commutative group and a `K`-module. Its explicit parameters are a ring homomorphism `σ : K → K`, a map

$$
B : M \to (M \to K)
$$

which is additive and satisfies `B(a x, y) = σ(a) B(x,y)` for `a ∈ K` and `B(x, a y) = a B(x,y)`, and a family `v : n → M`. The result is the `n` by `n` matrix over `K` whose `(i,j)` entry is

$$
B(v_i,v_j).
$$

No finiteness or decidable-equality assumption on `n` is made.

## D5. `Formalism.LatticeLocalGlobalTheory.GramChangeσ`

This defines the following proposition. For all types `K`, `M`, `n`, with `K` a commutative ring, `M` an additive commutative group and a `K`-module, and with `n` finite and decidable equality, and for all ring homomorphisms `σ : K → K`, all maps `B : M → (M → K)` that are additive and satisfy `B(a x, y) = σ(a) B(x,y)` and `B(x, a y) = a B(x,y)`, all families `v : n → M`, and all matrices `g : Matrix n n K`, let

$$
v'_j=\sum_{i\in n} g_{i j}\, v_i.
$$

Then

$$
\operatorname{gramσ}(σ,B,v')=(g.\mathrm{map}(σ))^{\mathsf T}\cdot \operatorname{gramσ}(σ,B,v)\cdot g
$$

and

$$
\det(\operatorname{gramσ}(σ,B,v'))=\sigma(\det g)\cdot \det g\cdot \det(\operatorname{gramσ}(σ,B,v)).
$$

Here `g.map σ` applies `σ` entrywise to `g`, and `·` denotes matrix multiplication.

## D6. `Formalism.LatticeLocalGlobalTheory.DualGramσ`

This defines the following proposition. For all types `K`, `M`, `n`, with `K` a field, `M` an additive commutative group and a `K`-module, and with `n` finite and decidable equality, and for all ring homomorphisms `σ : K → K` and all maps `B : M → (M → K)` that are additive and satisfy `B(a x, y) = σ(a) B(x,y)` and `B(x, a y) = a B(x,y)`, if

$$
\sigma(B(x,y))=B(y,x)
$$

for all `x,y ∈ M`, then for every `K`-basis `v : Module.Basis n K M` and every family `w : n → M`, if

$$
B(w_i,v_j)=\begin{cases}1,&i=j,\\0,&i\ne j,\end{cases}
$$

for all `i,j`, then

$$
\operatorname{gramσ}(σ,B,w)=(\operatorname{gramσ}(σ,B,v))^{-1}
$$

and

$$
\det(\operatorname{gramσ}(σ,B,w))\cdot \det(\operatorname{gramσ}(σ,B,v))=1.
$$

## D7. `Formalism.LatticeLocalGlobalTheory.FormIsForm`

This defines the following proposition. For all types `k`, `K`, `E`, `ι`, with `k` a field, `K` a field and a `k`-algebra, `E` an additive commutative group with `K`-module and `k`-module structures compatible via the scalar tower `k → K → E`, and with `E` finite-dimensional over `K`, and for every family `ψ : ι → Module.Dual K E`, if the functionals `ψ_i` separate points in the sense that

$$
(\forall i,\ \psi_i(v)=0)\implies v=0
$$

for every `v ∈ E`, then for every `k`-submodule `W ⊆ E`, if

$$
\dim_k W=\dim_K E,
$$

and if for every `v ∈ W` and every `i`,

$$
\psi_i(v)\in \operatorname{range}(\operatorname{algebraMap}_{k\to K}),
$$

then for every index type `m` and every `k`-basis `b : Module.Basis m k W`, the family of images of `b` in `E` is `K`-linearly independent and spans `E` over `K`:

$$
\operatorname{LinearIndependent}_K(j\mapsto b_j)
\quad\text{and}\quad
\operatorname{span}_K(\{b_j\mid j\in m\})=E.
$$

## D8. `Formalism.LatticeLocalGlobalTheory.IndexWellDefined`

This defines the following proposition. For all types `R`, `A`, `n`, with `R` a commutative ring, `A` an additive commutative group and an `R`-module, and with `n` finite and decidable equality, and for every pair of `R`-bases `b,b' : Module.Basis n R A`, the determinant of the change-of-basis matrix `b.toMatrix b'` is a unit of `R`:

$$
\operatorname{IsUnit}(\det(b.toMatrix b')).
$$

## D9. `Formalism.LatticeLocalGlobalTheory.DescendIntegral`

This defines the following proposition. For all types `R`, `L`, `X`, with `R` a commutative ring, `L` a field and an `R`-algebra, and `X` an additive commutative group with `L`-module and `R`-module structures compatible via the scalar tower `R → L → X`, and for every `R`-submodule `Mt ⊆ X`, every `L`-submodule `U ⊆ X`, and every `L`-linear map `f : X → L`, if `f` vanishes on `U`, and if `f(Mt)` is contained in the image of `R` in `L`, then there exists an `L`-linear map

$$
g : X/U \to L
$$

such that

$$
g(U.\mathrm{mkQ}(x))=f(x)
$$

for all `x ∈ X`, and such that for every `y` in the image of `Mt` under the quotient map `U.mkQ`, viewed as an `R`-submodule of `X/U`, one has

$$
g(y)\in \operatorname{range}(\operatorname{algebraMap}_{R\to L}).
$$

## D10. `Formalism.LatticeLocalGlobalTheory.DetIntegral`

This defines the following proposition. For all types `R`, `L`, `n`, with `R` a commutative ring and a Dedekind domain, `L` a field and an `R`-algebra that is a fraction ring of `R`, and with `n` finite and decidable equality, and for every height-one prime `w : HeightOneSpectrum R`, every matrix `H : Matrix n n L`, and every `c ∈ L`, if

$$
w.valuation L(c\cdot H_{ij})\le 1
$$

for all `i,j`, then

$$
w.valuation L\left(c^{\operatorname{card}(n)}\cdot \det H\right)\le 1.
$$

## D11. `Formalism.LatticeLocalGlobalTheory.HeightFromPeriod`

This defines the following proposition. For all types `V`, `EE`, `Q`, each an additive commutative group and a normed vector space over `ℂ`, and for every `ℂ`-bilinear map `B : V × EE → ℂ`, every function `P : V → Q → ℂ`, every `ℂ`-linear map `io : Q → EE`, and all real numbers `c,p`, if `io` is surjective, if `0 < c`, if

$$
c\,\|F\|^2\le \|io(F)\|^2
$$

for all `F ∈ Q`, if

$$
\|B(\varphi,io(F))\|=\|P(\varphi,F)\|
$$

for all `φ ∈ V` and `F ∈ Q`, and if

$$
\|P(\varphi,F)\|\le p\,\|\varphi\|\,\|F\|
$$

for all `φ ∈ V` and `F ∈ Q`, then for all `φ ∈ V` and `x ∈ EE`,

$$
\|B(\varphi,x)\|^2\le \frac{p^2}{c}\,\|\varphi\|^2\,\|x\|^2.
$$

Here all norms are the relevant complex or real norms, and `B` is `ℂ`-linear in each argument.
