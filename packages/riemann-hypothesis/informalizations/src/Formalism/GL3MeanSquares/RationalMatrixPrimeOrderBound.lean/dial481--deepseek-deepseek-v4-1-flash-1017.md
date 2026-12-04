---
module: "src/Formalism/GL3MeanSquares/RationalMatrixPrimeOrderBound.lean"
declarations: ["Formalism.HermitianLattices.RamifiedHeckeModels.RationalMatrixPrimeOrderBound", "Formalism.HermitianLattices.RamifiedHeckeModels.LogRatioAtMostOne", "Formalism.HermitianLattices.RamifiedHeckeModels.HeckeKernelPreservesRamified", "Formalism.HermitianLattices.RamifiedHeckeModels.CauchySchwarzUnitModulus", "Formalism.HermitianLattices.RamifiedHeckeModels.ImprimitiveOrbitCondition"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f74ebfdab9d9489937bb4cecf5b40857fee811b3b4f1bb752f1472ceafc34bf2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 5, "verified": 5, "wrong": 0}
---

# Setting

This module is in the namespace `Formalism.HermitianLattices.RamifiedHeckeModels`. It opens `Finset`, `Matrix`, `ComplexConjugate`, and `Formalism.HermitianLattices.LocalLatticeBases`; hence names such as `range`, `filter`, `conj`, `kerK`, and `chainK` are used unqualified in the source. There are no ambient module-level variables. All ten declarations are definitions of closed propositions: none has external parameters, and none is marked noncomputable. Several quantified types are written as `Type` in the source, so they are in Lean’s `Type` rather than an arbitrary universe: `R` and `M` in D3–D4, `O`, `L`, and each `M i` in D8, and `V` in D9. In the statements below, `ZMod q` denotes the integers modulo `q`, `(ZMod q)ˣ` its unit group, `Fin n` the type with `n` elements, and `Set.range (Int.cast : ℤ → ℚ)` the set of rational numbers that are integer-valued.

## D1. `Formalism.HermitianLattices.RamifiedHeckeModels.RationalMatrixPrimeOrderBound`

This defines the proposition: for all natural numbers `n` and `p`, if `p` is prime, then for every rational square matrix `A` of size `n × n`, if `A^p` is the identity matrix and `A` is not the identity matrix, then `p ≤ n + 1`.

## D2. `Formalism.HermitianLattices.RamifiedHeckeModels.LogRatioAtMostOne`

This defines the proposition: for every natural number `q`, if `3 ≤ q`, then

$$
\frac{\log(q-1)}{q-2}\le 1,
$$

where `q` is viewed as a real number and `log` is the real logarithm.

## D3. `Formalism.HermitianLattices.RamifiedHeckeModels.LemmaC_twist`

This defines the proposition: for every type `R` in `Type` with a commutative ring structure, a domain structure, and a discrete valuation ring structure, for every `ϖ : R` with `Irreducible ϖ`, for every type `M` in `Type` with an additive commutative group structure and an `R`-module structure, for all `R`-submodules `S` and `B` of `M`, for all `R`-linear maps `U, D : M → M`, and for all natural numbers `e` and `b`, if

1. the image of `S` under multiplication by `ϖ^b` on `M` is contained in `B`,
2. the image of `B` under `U` is contained in `S`,
3. the image of `S` under `D` is contained in `B`,
4. for every `s ∈ S`, one has `U(D(s)) = ϖ^e • s`,
5. `S` is free as an `R`-module,
6. `S` is finite as an `R`-module,

then

$$
\operatorname{length}_R\!\left(
  S \big/ i_S^{-1}\big((\varpi^b U)(S)\big)
\right)
\le
\operatorname{length}_R\!\left(
  B \big/ i_B^{-1}\big((\varpi^b \mathrm{id}_M)(S)\big)
\right)
+
e\cdot \operatorname{finrank}_R(S),
$$

where `i_S : S → M` and `i_B : B → M` are the inclusion maps, `i_S^{-1}` and `i_B^{-1}` denote preimages under these inclusions, and the right-hand summand is regarded as a natural number in the length comparison.

## D4. `Formalism.HermitianLattices.RamifiedHeckeModels.LemmaC_twist_ram`

This defines the proposition: for every type `R` in `Type` with a commutative ring structure, a domain structure, and a discrete valuation ring structure, for every `ϖ : R` with `Irreducible ϖ`, for every type `M` in `Type` with an additive commutative group structure and an `R`-module structure, for all `R`-submodules `P`, `S`, and `B` of `M`, for all `R`-linear maps `U, D : M → M`, and for all natural numbers `e` and `b`, if

1. the image of `S` under multiplication by `ϖ^b` on `M` is contained in `B`,
2. the image of `B` under `U` is contained in `S`,
3. the image of `S` under `D` is contained in `B`,
4. the image of `P` under `U` is contained in `P`,
5. the image of `P` under `D` is contained in `P`,
6. for every `x ∈ M`, if `ϖ • x ∈ P`, then `x ∈ P`,
7. for every `s ∈ S ∩ P`, one has `U(D(s)) = ϖ^e • s`,
8. `S` is free as an `R`-module,
9. `S` is finite as an `R`-module,

then

$$
\operatorname{length}_R\!\left(
  (S\cap P) \big/ i_{S\cap P}^{-1}\big((\varpi^b U)(S\cap P)\big)
\right)
\le
\operatorname{length}_R\!\left(
  B \big/ i_B^{-1}\big((\varpi^b \mathrm{id}_M)(S)\big)
\right)
+
e\cdot \operatorname{finrank}_R(S),
$$

where the inclusions and preimages are as in D3 and the right-hand summand is again regarded as a natural number.

## D5. `Formalism.HermitianLattices.RamifiedHeckeModels.TableauExponentRange`

This defines the proposition: for every Young diagram `μ`, every semistandard Young tableau `T` of shape `μ`, and every natural number `j`, the number of cells `c` of `μ` whose tableau entry `T(c_1,c_2)` equals `j` is at most the length `μ.rowLen 0` of the first row of `μ`. Thus, for each `j`,

$$
\#\{c\in \mu.\mathrm{cells} : T(c_1,c_2)=j\}
\le \mu.\mathrm{rowLen}(0).
$$

## D6. `Formalism.HermitianLattices.RamifiedHeckeModels.ConjRatioPowUnitModulus`

This defines the proposition: for every complex number `z` and every natural number `g`, if `z ≠ 0`, then

1. the complex norm of $(z/\overline z)^g$ is `1`, and
2. if `Complex.normSq z` is viewed as a complex number, then

$$
(\operatorname{normSq} z)^g \cdot \left(\frac{z}{\overline z}\right)^g = z^{2g}.
$$

Here `conj` is complex conjugation, `‖·‖` is the complex norm, and `Complex.normSq z` is the squared norm of `z` as a real number.

## D7. `Formalism.HermitianLattices.RamifiedHeckeModels.HeckeKernelPreservesRamified`

This defines the proposition: for every natural number `q` with a nonzero assumption (`NeZero q`), for all natural numbers `n` and `n'`, for every complex-valued function `w` on matrices with `n'` rows and `n` columns over `ZMod q`, and for every complex-valued function `ph` on vectors `Fin n → ZMod q`, if for every vector `f : Fin n → ZMod q`,

$$
\sum_{c\in (ZMod q)^\times} ph(c\cdot f)=0,
$$

then for every vector `fW : Fin n' → ZMod q`,

$$
\sum_{c\in (ZMod q)^\times} \mathrm{kerK}(w,ph)(c\cdot fW)=0.
$$

Here `kerK` is the function named `Formalism.HermitianLattices.LocalLatticeBases.kerK` from the reference material, and `c • f` means pointwise scalar multiplication by the unit `c` viewed in `ZMod q`.

## D8. `Formalism.HermitianLattices.RamifiedHeckeModels.LatticeColumnOperatorBound`

This defines the proposition: for all types `O` and `L` in `Type`, with `O` a commutative ring, `L` a field, and an algebra structure from `O` to `L`; for every family of types `M i` in `Type` indexed by `i : ℕ`, each with an additive commutative group structure, an `L`-module structure, an `O`-module structure, and scalar-tower compatibility between `O`, `L`, and `M i`; for every family of `O`-submodules `S i` of `M i`; for every family of `L`-linear endomorphisms `U j` of `M j`; for every family of `L`-linear maps `K j : M j → M (j+1)`; for every family of units `c j` of `L`; for every `ϖ : O`, every `e1 : ℕ`, and every function `w : ℕ → ℕ`, if

1. for every `j`,

$$
U_{j+1}\circ K_j = (c_j)\cdot (K_j\circ U_j),
$$

where `c_j` is viewed in `L`,
2. for every `j` and every `s ∈ S_j`,

$$
\varpi^{e1}\cdot U_{j+1}(K_j(s)) \in S_{j+1},
$$

3. for every `j` there exists `r : O` such that, in `L`,

$$
\mathrm{algebraMap}(r) = c_j^{-1}\cdot (\mathrm{algebraMap}(\varpi))^{w_j},
$$

where `c_j^{-1}` is the inverse unit viewed in `L`,

then for every natural number `m` and every `s ∈ S_0`,

$$
\varpi^{\,m e1+\sum_{j=0}^{m-1}(m-j)w_j}
\cdot
\mathrm{chainK}_L(M,K)_m\big((U_0)^m(s)\big)
\in S_m.
$$

Here `chainK` is the function named `Formalism.HermitianLattices.LocalLatticeBases.chainK` from the reference material, and `(U_0)^m` is the `m`-fold iterate of `U_0`.

## D9. `Formalism.HermitianLattices.RamifiedHeckeModels.CauchySchwarzUnitModulus`

This defines the proposition: for every type `V` in `Type` with a normed additive commutative group structure and a complex inner product space structure, for all vectors `y, y' ∈ V`, every real number `T`, and every complex number `ε`, if `0 < T`, `‖y‖^2 = 1/T`, and `‖y'‖^2 = 1/T`, then

1. the complex norm of

$$
(T:\mathbb C)\cdot \langle y,y'\rangle
$$

is at most `1`, and
2. if `ε = 1` or `ε = -1`, and

$$
(T:\mathbb C)\cdot \langle y,y'\rangle = ε,
$$

then `y' = ε • y`.

Here `⟨·,·⟩` is the complex inner product `inner ℂ · ·`.

## D10. `Formalism.HermitianLattices.RamifiedHeckeModels.ImprimitiveOrbitCondition`

This defines the proposition: for every natural number `q` with `q` prime, every natural number `n`, every vector `f : Fin n → ZMod q`, every integer vector `e : Fin n → ℤ`, and every rational vector `xz : Fin n → ℚ`, if

1. in `ZMod q`,

$$
\sum_j f_j\cdot e_j = 1,
$$

2. for every integer vector `l : Fin n → ℤ`, if

$$
\sum_j f_j\cdot l_j = 0
$$

in `ZMod q`, then

$$
\sum_j xz_j\cdot l_j \in \operatorname{range}(\mathbb Z\to\mathbb Q),
$$

i.e. the rational number $\sum_j xz_j l_j$ is integer-valued,
3. there exists `z : ℤ` such that

$$
q\cdot \sum_j xz_j\cdot e_j = z
$$

as rational numbers, and `z` maps to `1` in `ZMod q`,

then

1. it is not true that every `xz_j` is integer-valued, and
2. for every index `j`, the rational number $q\cdot xz_j$ is integer-valued.
