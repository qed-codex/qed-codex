---
module: "src/Development/AbelianVarietyTheory/Definitions/Foundations/MatrixMeasurableSpace.lean"
declarations: ["GlobalTheory.SplitWeil.SB", "GlobalTheory.SplitWeil.IsSmoothRep", "GlobalTheory.SplitWeil.nabs", "GlobalTheory.SplitWeil.resCard", "GlobalTheory.SplitWeil.KO", "GlobalTheory.SplitWeil.KOne", "GlobalTheory.SplitWeil.HasConductor", "GlobalTheory.SplitWeil.IsTame", "GlobalTheory.SplitWeil.IsUnram", "GlobalTheory.SplitWeil.matrixMeasurableSpace", "GlobalTheory.SplitWeil.IsUnitVol", "GlobalTheory.SplitWeil.volM", "GlobalTheory.SplitWeil.ip"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cf2e3a6376831e262855a39cf027112ad1b3f7391e5f0c0e60dc60bce51cab86", "reformalizer": "gpt-6.2-sol", "total": 16, "undecided": 3, "verified": 13, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib, in a `noncomputable section`, namespace `GlobalTheory.SplitWeil`. Opened: `MeasureTheory`, `ValuativeRel`, `Matrix`, and the scoped notations of `NNReal` and `ENNReal`. Every `Type*` binder introduces its own universe variable. Notation: `GL n k` is Mathlib's general linear group `Matrix.GeneralLinearGroup n k` (units of the matrix ring), $\det$ on it is `Matrix.GeneralLinearGroup.det` (a unit of the base ring), and `g.val` is the underlying matrix. For a valued field $k$, `valuation k` is the valuation of the valuative relation (from `ValuativeRel`), `𝒪[k]` its valuation ring (a subring of $k$) and `𝓀[k]` its residue field. `distribHaarChar k`, a monoid homomorphism from $k^\times$ to $\mathbb{R}_{\ge 0}$, is the modulus character, the factor by which multiplication scales Haar measure. `Circle` is the unit circle in $\mathbb{C}$, and elements of it are coerced to $\mathbb{C}$.

Section variables, in order of appearance:

* from line "variable (k ...)" on: an **explicit** type $k$ (in some universe) with instances `[Field k]`, `[ValuativeRel k]`, `[TopologicalSpace k]`, `[IsNonarchimedeanLocalField k]`. After D6 the command `variable {k}` makes $k$ **implicit** for D7–D16.
* just before D12: further instances `[MeasurableSpace k]` and `[BorelSpace k]`.

A declaration that mentions $k$ takes $k$ followed by all of the instance variables in force at that point, in the order listed, before its own binders. D1, D2 and D11 do not mention $k$ and take no section variables.

## D1. `GlobalTheory.SplitWeil.SB`

Arguments: explicit type $X$, instance `[TopologicalSpace X]`. Value: the complex subspace (`Submodule ℂ` of the space of functions from $X$ to $\mathbb{C}$) of Schwartz–Bruhat functions, defined with carrier the set of $f$ that are locally constant (`IsLocallyConstant`) and have compact support (`HasCompactSupport`). The closure obligations are discharged directly. For addition: sums of locally constant functions are locally constant and sums of compactly supported functions are compactly supported. For zero: the constant $0$ is locally constant, and the zero function has compact support. For scalars: $c\cdot f$ is the product of the locally constant constant function $c$ with $f$, and keeps compact support by `HasCompactSupport.smul_left`.

## D2. `GlobalTheory.SplitWeil.IsSmoothRep`

Arguments: implicit types $G$ and $V$; instances `[Group G]`, `[TopologicalSpace G]`, `[AddCommGroup V]`, `[Module ℂ V]`; explicit complex representation $\rho$ of $G$ on $V$ (`Representation ℂ G V`). Value: for every vector $v\in V$, the stabilizer $\{g\in G \mid \rho(g)\,v = v\}$ is an open subset of $G$. (Smoothness of a representation.)

## D3. `GlobalTheory.SplitWeil.nabs`

Arguments: explicit $k$ with its four instances (`Field`, `ValuativeRel`, `TopologicalSpace`, `IsNonarchimedeanLocalField`), then explicit unit $x$ of $k$. Value: the real number obtained by applying `distribHaarChar k` to $x$ (a nonnegative real, i.e. in `ℝ≥0`) and coercing to $\mathbb{R}$. This is the normalized absolute value $|x|$.

## D4. `GlobalTheory.SplitWeil.resCard`

Arguments: explicit $k$ with its four instances. Value: the natural number `Nat.card` of the residue field `𝓀[k]`, i.e. the cardinality $q$ of the residue field.

## D5. `GlobalTheory.SplitWeil.KO`

Arguments: explicit $k$ with its four instances; explicit type $n$ with `[Fintype n]` and `[DecidableEq n]`. Value: the subgroup of `GL n k` which is the range (`MonoidHom.range`) of the group homomorphism `Matrix.GeneralLinearGroup.map` from `GL n 𝒪[k]` to `GL n k` induced by the ring map `algebraMap` from `𝒪[k]` to $k$; the index type of `map` is passed as the named argument $n$. This is the maximal compact subgroup $\mathrm{GL}_n(\mathcal{O})$.

## D6. `GlobalTheory.SplitWeil.KOne`

Arguments: as in D5 (explicit $k$, four instances, explicit $n$ with `Fintype` and `DecidableEq`). Value: the subgroup of `GL n k` obtained as follows. Take the kernel (`MonoidHom.ker`) of the homomorphism `Matrix.GeneralLinearGroup.map` (named argument $n$) from `GL n 𝒪[k]` to $\mathrm{GL}_n$ of the residue field, induced by the residue map `IsLocalRing.residue` of the local ring `𝒪[k]`. Push that kernel forward (`Subgroup.map`) along the homomorphism `Matrix.GeneralLinearGroup.map` (named $n$) induced by `algebraMap` from `𝒪[k]` to $k$. This is the principal congruence subgroup $K(1)$, the matrices in $\mathrm{GL}_n(\mathcal{O})$ congruent to the identity modulo the maximal ideal.

## D7. `GlobalTheory.SplitWeil.HasConductor`

Arguments: implicit $k$ with its four instances; explicit additive character $\psi$ of $k$ with values in `Circle` (`AddChar k Circle`); explicit unit $c$ of $k$. Value: for every $x\in k$, the statement "$\psi(y) = 1$ for every $y\in k$ with `valuation k y` $\le$ `valuation k x`" holds if and only if `valuation k x` $\le$ `valuation k` of $c$ coerced into $k$. In other words, $\psi$ is trivial on a ball exactly when the ball lies inside the ideal generated by $c$, so $c$ generates the conductor of $\psi$. (The universal quantifier over $x$ scopes over the whole biconditional.)

## D8. `GlobalTheory.SplitWeil.IsTame`

Arguments: implicit $k$ with its four instances; explicit group homomorphism $\mu$ from $k^\times$ to $\mathbb{C}^\times$ (`MonoidHom` between unit groups). Value: for every unit $x$ of $k$, if `valuation k` of ($x$ coerced into $k$ minus $1$) is $<1$, then $\mu(x) = 1$. That is, $\mu$ is trivial on the principal units $1+\mathfrak{p}$.

## D9. `GlobalTheory.SplitWeil.IsUnram`

Arguments: as in D8 (implicit $k$, instances, explicit $\mu$). Value: for every unit $x$ of $k$ whose image in $k$ has valuation equal to $1$, $\mu(x) = 1$. That is, $\mu$ is trivial on $\mathcal{O}^\times$.

## D10. `GlobalTheory.SplitWeil.om`

Arguments: implicit $k$ with its four instances; implicit types $a$, $b$ with instances `[Fintype a]`, `[DecidableEq a]`, `[Fintype b]`, `[DecidableEq b]`; explicit $\mu$ (homomorphism from $k^\times$ to $\mathbb{C}^\times$); explicit $g$ in `GL a k`; explicit $h$ in `GL b k`; explicit function $\Phi$ from the $b\times a$ matrices over $k$ (`Matrix b a k`) to $\mathbb{C}$. Value: the function on `Matrix b a k` sending $x$ to the product, associated to the left in this order, of

1. $\mu(\det g)$ coerced from $\mathbb{C}^\times$ to $\mathbb{C}$;
2. the inverse in $\mathbb{C}^\times$ of $\mu(\det h)$, coerced to $\mathbb{C}$;
3. the real number `nabs k` of $\det g$ raised (real power) to the exponent (cardinality of $b$ as a real) divided by $2$, coerced to $\mathbb{C}$;
4. the real number `nabs k` of $\det h$ raised to the exponent (minus the cardinality of $a$ as a real) divided by $2$, coerced to $\mathbb{C}$;
5. $\Phi$ evaluated at the matrix product $(h^{-1}\cdot x)\cdot g$, where $h^{-1}$ is the inverse in `GL b k` and both $h^{-1}$ and $g$ enter through their underlying matrices.

This is the Weil-type representation operator $\omega_\mu(g,h)\Phi(x) = \mu(\det g)\,\mu(\det h)^{-1}\,|\det g|^{|b|/2}\,|\det h|^{-|a|/2}\,\Phi(h^{-1}xg)$.

## D11. `GlobalTheory.SplitWeil.matrixMeasurableSpace`

An `instance`. Arguments: implicit types $m$, $n$, $\alpha$; instance `[MeasurableSpace α]`. Value: a measurable-space structure on `Matrix m n α`, defined as the product $\sigma$-algebra `MeasurableSpace.pi` on the iterated function type $m \to (n \to \alpha)$, the inner function type also carrying its product $\sigma$-algebra. The type ascription to the function type is what allows it to be used for matrices.

## D12. `GlobalTheory.SplitWeil.IsUnitVol`

Arguments: implicit $k$ with its four instances and also `[MeasurableSpace k]` and `[BorelSpace k]`; explicit measure $\nu$ on $k$. Value: $\nu$ is an additive Haar measure (`Measure.IsAddHaarMeasure`), and the measure of the valuation ring `𝒪[k]`, viewed as a subset of $k$, equals $1$.

## D13. `GlobalTheory.SplitWeil.IsSelfDual`

Arguments: implicit $k$ with all six instances (as in D12); explicit additive character $\psi$ (`AddChar k Circle`); explicit measure $\nu$ on $k$. Value: $\nu$ is an additive Haar measure, and the following Fourier-inversion identity holds. For every $f$ in the Schwartz–Bruhat space `SB k` of D1, the Bochner integral over $y$ with respect to $\nu$ of the inner integral (over $x$, with respect to $\nu$) of $f(x)$ times $\psi(x\cdot y)$ (coerced to $\mathbb{C}$) equals $f(0)$. In formulas $\int\!\bigl(\int f(x)\,\psi(xy)\,d\nu(x)\bigr)\,d\nu(y) = f(0)$.

## D14. `GlobalTheory.SplitWeil.volM`

Arguments: implicit $k$ with all six instances; explicit measure $\nu$ on $k$; explicit types $m$, $n$ with `[Fintype m]` and `[Fintype n]`. Value: a measure on `Matrix m n k`, the product measure `Measure.pi` over rows (indexed by $m$) of the product measure `Measure.pi` over columns (indexed by $n$) of $\nu$. It is written as a measure on the iterated function type and used as a measure on matrices, whose measurable structure is the one from D11.

## D15. `GlobalTheory.SplitWeil.volGL`

Arguments: implicit $k$ with all six instances; explicit measure $\nu$ on $k$; explicit type $n$ with `[Fintype n]` and `[DecidableEq n]`. Value: a measure on `GL n k`. Pull back the measure `volM ν n n` on square matrices along the map sending $g$ in `GL n k` to its underlying matrix (`Measure.comap`). Then multiply by a density (`Measure.withDensity`) given at $g$ by `ENNReal.ofReal` of (`nabs k` of $\det g$, raised to the real power minus the cardinality of $n$ as a real). This is the Haar measure $|\det g|^{-n}\,dg$.

## D16. `GlobalTheory.SplitWeil.ip`

Arguments: implicit $k$ with all six instances; explicit measure $\nu$ on $k$; implicit types $m$, $n$ with `[Fintype m]` and `[Fintype n]`; explicit functions $\Phi_1, \Phi_2$ from `Matrix m n k` to $\mathbb{C}$. Value: the complex number given by the integral over $x$, with respect to `volM ν m n`, of $\Phi_1(x)$ times the complex conjugate of $\Phi_2(x)$, the conjugate being taken with `starRingEnd ℂ`. This is the $L^2$ inner product.
