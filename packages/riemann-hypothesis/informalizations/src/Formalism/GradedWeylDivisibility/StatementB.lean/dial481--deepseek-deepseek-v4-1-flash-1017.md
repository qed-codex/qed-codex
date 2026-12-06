---
module: "src/Formalism/GradedWeylDivisibility/StatementB.lean"
declarations: ["Formalism.GradedWeylDivisibility.RowDivClosed", "Formalism.GradedWeylDivisibility.fockQ", "Formalism.GradedWeylDivisibility.bidetSpan", "Formalism.GradedWeylDivisibility.HWLine", "Formalism.GradedWeylDivisibility.HWLineTall", "Formalism.GradedWeylDivisibility.FockQPos", "Formalism.GradedWeylDivisibility.FockQBilin", "Formalism.GradedWeylDivisibility.FockQRowDivAdj", "Formalism.GradedWeylDivisibility.RowDivClosedGraded", "Formalism.GradedWeylDivisibility.HWInClosed", "Formalism.GradedWeylDivisibility.NablaTallZero", "Formalism.GradedWeylDivisibility.ClosedEqNabla", "Formalism.GradedWeylDivisibility.WeylEqNablaQ", "Formalism.GradedWeylDivisibility.BideterminantSpanClosed", "Formalism.GradedWeylDivisibility.HighestWeightVectorMemBideterminantSpan", "Formalism.GradedWeylDivisibility.DualWeylModuleEqBideterminantSpanRat", "Formalism.GradedWeylDivisibility.WeylRationalOf"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "381cc6ec1e7c949e4c55528851effd8c2681f37d68c1f23e9abad1b4156d1c87", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 0, "verified": 17, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility`. It opens the `MvPolynomial` namespace and is a `noncomputable` section. All declarations listed are definitions; none is a theorem or instance. There are no module-wide ambient variables: parameters are introduced separately in each declaration. Names such as `rowDiv`, `dualWeyl`, `hw`, `weyl`, `bideterminant`, `shapeDeg`, `rowW`, `rowNu`, `weightedHomogeneousComponent`, and `WeylRational` are used as named in the reference material.

Universe notes: in D1 and D3, `R` is universe-polymorphic (`Type*`). In D2, `σ` is universe-polymorphic (`Type*`). In D4 and D5, `K` is specifically in `Type` (Type 0), not an arbitrary universe. In D6 and D7, `σ` is specifically in `Type` (Type 0). In D14 and D15, `R` is specifically in `Type` (Type 0). Other declarations quantify only over natural numbers or functions into `ℕ` or `ℚ`.

## D1. `Formalism.GradedWeylDivisibility.RowDivClosed`

This defines a predicate on a submodule of multivariate polynomials. The outer parameters are: an implicit universe-polymorphic type `R` with a commutative ring structure, implicit natural numbers `r` and `n`, and an explicit submodule
`M` of `MvPolynomial (Fin r × Fin n) R` over `R`.

The proposition `RowDivClosed M` says: for every pair of row indices `a b : Fin r`, every natural number `k`, and every polynomial `f` belonging to `M`, the polynomial `rowDiv R a b k f` also belongs to `M`.

## D2. `Formalism.GradedWeylDivisibility.fockQ`

This defines a rational-valued pairing on multivariate polynomials over `ℚ`. The type parameter `σ` is implicit and universe-polymorphic; the two polynomials `f` and `g` in `MvPolynomial σ ℚ` are explicit.

For such `f` and `g`, `fockQ f g` is the rational number

$$
\sum_{m\in \operatorname{supp}(f)}
  f_m\, g_m \prod_{k\in \operatorname{supp}(m)} (m_k)!,
$$

where `f_m` and `g_m` are the coefficients of the monomial `m` in `f` and `g`, `m_k` is the exponent of the variable `k` in `m`, and the factorial product is first computed in `ℕ` and then cast to `ℚ`. There is no conjugation.

## D3. `Formalism.GradedWeylDivisibility.bidetSpan`

This defines a submodule of `MvPolynomial (Fin r × Fin n) R` over `R`. The parameters are: an explicit universe-polymorphic type `R` with a commutative ring structure, explicit natural numbers `r` and `n`, and an explicit function `ν : Fin n → ℕ`.

The submodule `bidetSpan R r n ν` is the `R`-span of the set of polynomials `f` for which there exist a natural number `K`, a shape function `sz : Fin K → ℕ`, a proof `hsz` that `sz k ≤ n` for every `k : Fin K`, and row choices `I : ∀ k : Fin K, Fin (sz k) → Fin r`, such that `shapeDeg sz = ν` and `f = bideterminant R sz hsz I`.

## D4. `Formalism.GradedWeylDivisibility.HWLine`

This is a parameterless proposition. It states: for every type `K` in `Type` with a field structure and an infinite instance, for all natural numbers `r` and `n`, every proof `hn : n ≤ r`, every `ν : Fin n → ℕ`, if `ν` is antitone, then for every polynomial `f` over `K` in the variables `Fin r × Fin n`, if `f` belongs to `dualWeyl K r n ν` and for all `a b : Fin r` with `a < b` and all natural numbers `k ≥ 1` one has

$$
rowDiv_K(a,b,k)(f)=0,
$$

then there exists a scalar `c : K` such that

$$
f = c \cdot hw_K(hn,\nu).
$$

## D5. `Formalism.GradedWeylDivisibility.HWLineTall`

This is a parameterless proposition. It states: for every type `K` in `Type` with a field structure and an infinite instance, for all natural numbers `r` and `n`, and every `ν : Fin n → ℕ`, assume there exists `s : Fin n` such that

$$
r \le s.val \quad\text{and}\quad 0 < \nu(s).
$$

Then for every polynomial `f` over `K` in the variables `Fin r × Fin n`, if `f` belongs to `dualWeyl K r n ν` and for all `a b : Fin r` with `a < b` and all natural numbers `k ≥ 1` one has

$$
rowDiv_K(a,b,k)(f)=0,
$$

then `f = 0`.

## D6. `Formalism.GradedWeylDivisibility.FockQPos`

This is a parameterless proposition. It states: for every type `σ` in `Type` and every pair of polynomials `f,g : MvPolynomial σ ℚ`, one has both

$$
fockQ(f,g)=fockQ(g,f)
$$

and

$$
f \ne 0 \implies 0 < fockQ(f,f).
$$

## D7. `Formalism.GradedWeylDivisibility.FockQBilin`

This is a parameterless proposition. It states: for every type `σ` in `Type`, all polynomials `f,f',g : MvPolynomial σ ℚ`, and every scalar `c : ℚ`, one has both

$$
fockQ(f+f',g)=fockQ(f,g)+fockQ(f',g)
$$

and

$$
fockQ(c\cdot f,g)=c\, fockQ(f,g).
$$

Only additivity and homogeneity in the first argument are asserted.

## D8. `Formalism.GradedWeylDivisibility.FockQRowDivAdj`

This is a parameterless proposition. It states: for all natural numbers `r` and `n`, all `a b : Fin r`, all `k : ℕ`, and all polynomials `f,g` over `ℚ` in the variables `Fin r × Fin n`, one has

$$
fockQ\bigl(rowDiv_{\mathbb Q}(a,b,k)(f),\,g\bigr)
=
fockQ\bigl(f,\,rowDiv_{\mathbb Q}(b,a,k)(g)\bigr).
$$

Thus the row-division operators in opposite directions are adjoint for `fockQ`.

## D9. `Formalism.GradedWeylDivisibility.RowDivClosedGraded`

This is a parameterless proposition. It states: for all natural numbers `r` and `n`, and every `ℚ`-submodule `M` of `MvPolynomial (Fin r × Fin n) ℚ`, if `M` is row-division closed, then for every `f ∈ M` and every multi-degree `μ : Fin r → ℕ`, the weighted homogeneous component

$$
weightedHomogeneousComponent(rowW(r,n),\,\mu,\,f)
$$

also belongs to `M`.

## D10. `Formalism.GradedWeylDivisibility.HWInClosed`

This is a parameterless proposition. It states: for all natural numbers `r` and `n`, every proof `hn : n ≤ r`, every `ν : Fin n → ℕ`, if `ν` is antitone, then for every `ℚ`-submodule `M` of `MvPolynomial (Fin r × Fin n) ℚ`, if

$$
M \le dualWeyl(\mathbb Q,r,n,\nu),
$$

if `M` is row-division closed, and if `M` is not the zero submodule, then

$$
hw_{\mathbb Q}(hn,\nu)\in M.
$$

## D11. `Formalism.GradedWeylDivisibility.NablaTallZero`

This is a parameterless proposition. It states: for all natural numbers `r` and `n`, and every `ν : Fin n → ℕ`, if there exists `s : Fin n` such that

$$
r \le s.val \quad\text{and}\quad 0 < \nu(s),
$$

then

$$
dualWeyl(\mathbb Q,r,n,\nu)=\bot.
$$

## D12. `Formalism.GradedWeylDivisibility.ClosedEqNabla`

This is a parameterless proposition. It states: for all natural numbers `r` and `n`, every proof `hn : n ≤ r`, and every `ν : Fin n → ℕ`, if `ν` is antitone, then for every `ℚ`-submodule `M` of `MvPolynomial (Fin r × Fin n) ℚ`, if

$$
M \le dualWeyl(\mathbb Q,r,n,\nu),
$$

if `M` is row-division closed, and if

$$
hw_{\mathbb Q}(hn,\nu)\in M,
$$

then

$$
M = dualWeyl(\mathbb Q,r,n,\nu).
$$

## D13. `Formalism.GradedWeylDivisibility.WeylEqNablaQ`

This is a parameterless proposition. It states: for all natural numbers `r` and `n`, every proof `hn : n ≤ r`, and every `ν : Fin n → ℕ`, if `ν` is antitone, then

$$
weyl(\mathbb Q,r,n,hn,\nu)=dualWeyl(\mathbb Q,r,n,\nu).
$$

## D14. `Formalism.GradedWeylDivisibility.BideterminantSpanClosed`

This is a parameterless proposition. It states: for every type `R` in `Type` with a commutative ring structure, and all natural numbers `r` and `n`, and every `ν : Fin n → ℕ`, the submodule

$$
bidetSpan(R,r,n,\nu)
$$

is row-division closed.

## D15. `Formalism.GradedWeylDivisibility.HighestWeightVectorMemBideterminantSpan`

This is a parameterless proposition. It states: for every type `R` in `Type` with a commutative ring structure, all natural numbers `r` and `n`, every proof `hn : n ≤ r`, and every `ν : Fin n → ℕ`, if `ν` is antitone, then

$$
hw_R(hn,\nu)\in bidetSpan(R,r,n,\nu).
$$

## D16. `Formalism.GradedWeylDivisibility.DualWeylModuleEqBideterminantSpanRat`

This is a parameterless proposition. It states: for all natural numbers `r` and `n`, and every `ν : Fin n → ℕ`, if `ν` is antitone, then

$$
dualWeyl(\mathbb Q,r,n,\nu)=bidetSpan(\mathbb Q,r,n,\nu).
$$

## D17. `Formalism.GradedWeylDivisibility.WeylRationalOf`

This defines the proposition

$$
WeylEqNablaQ \longrightarrow WeylRational.
$$

Here `WeylEqNablaQ` is the proposition defined in D13, and `WeylRational` is the reference proposition of that name. Thus `WeylRationalOf` is exactly the assertion that `WeylRational` follows from `WeylEqNablaQ`.
