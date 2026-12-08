---
module: "src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/IsOpenKerFinIdele.lean"
declarations: ["GlobalTheory.CuspRep.eq_one_of_pow_near", "GlobalTheory.CuspRep.isOpen_ker_finIdele", "GlobalTheory.CuspRep.expU", "GlobalTheory.CuspRep.expU_add", "GlobalTheory.CuspRep.expU_zero", "GlobalTheory.CuspRep.unit_ne_zero", "GlobalTheory.CuspRep.expU_log", "GlobalTheory.CuspRep.continuous_expU", "GlobalTheory.CuspRep.exists_bound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e1edd01fe228e0cf2d14984ff01965a142c54d5d9df0809d6df991079676c098", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 5, "verified": 9, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.CuspRep`. It uses the usual complex numbers `ℂ`, the unit group `ℂˣ`, the principal complex exponential and logarithm `Complex.exp` and `Complex.log`, and the complex modulus norm. It opens the number-field, Dedekind-domain, and topology namespaces, and uses the `ContDiff` notation.

The first theorem has no ambient type variables. The second theorem takes an explicit type `E : Type` with `[Field E] [NumberField E]`; here `𝓞 E` denotes the ring of integers of `E`, and `FiniteAdeleRing (𝓞 E) E` denotes the finite adele ring of `E`. The type `E` lies in `Type`, not in a higher universe.

From D3 onward a type `ι : Type` is in scope. For D3–D11 the declarations do not require a `Fintype ι` assumption: the source explicitly omits it for D4–D7 and D11, and it is not used in the statements of D3, D8–D10. For D12–D15 the type `ι` carries an implicit `[Fintype ι]` assumption, which is used and appears in the statements. The type `ι` lies in `Type`, not in a higher universe.

For a type `ι`, the type `ι → ℂ` is the pointwise ring of complex-valued functions; its unit group consists of functions with no zero coordinate. The norm on `ι → ℂ` in D15 is the finite supremum norm.

---

## D1. `GlobalTheory.CuspRep.eq_one_of_pow_near`

Let `z : ℂ` be an implicit parameter. The theorem has one explicit hypothesis:

$$
h : \forall n \in \mathbb N,\quad \|z^n - 1\| < \frac12.
$$

It concludes `z = 1`.

Proof description: Suppose `z ≠ 1`. Put `d = ‖z − 1‖ > 0` and choose a natural number `n` with `n > 1/d`. Let

$$
S = \sum_{k=0}^{n-1} z^k.
$$

Using the hypothesis for each `k < n`, one proves

$$
\|S - n\| \le \sum_{k=0}^{n-1} \|z^k - 1\| < \frac n2.
$$

The reverse triangle inequality then gives `n/2 ≤ ‖S‖`. On the other hand, the geometric-sum identity says `z^n − 1 = (z − 1) S`. Hence

$$
\|z^n - 1\| = \|z-1\|\,\|S\| \ge d\cdot \frac n2 > \frac12,
$$

because `n > 1/d`. This contradicts the hypothesis `h n`, which says `‖z^n − 1‖ < 1/2`.

---

## D2. `GlobalTheory.CuspRep.isOpen_ker_finIdele`

Let `E : Type` be an explicit type with `[Field E] [NumberField E]`. Let

$$
\psi : (\text{FiniteAdeleRing }(\mathfrak O_E,E))^\times \to \mathbb C^\times
$$

be an explicit group homomorphism, and let `hψ : Continuous ψ` be an explicit hypothesis. The theorem concludes that the set

$$
\{u \mid \psi(u)=1\}
$$

is open in the unit group of the finite adele ring.

Proof description: First consider

$$
V = \{u \mid \|\psi(u)-1\| < 1/2\},
$$

which is a neighborhood of `1` by continuity of `ψ`. Using the embedding of the unit group into the product of the finite adele ring and its opposite via `u ↦ (u,u⁻¹)`, one obtains neighborhoods `T₁` and `T₂` of `1` such that if `u ∈ T₁` and `u⁻¹ ∈ T₂`, then `u ∈ V`. Translating `T₁` and `T₂` to neighborhoods of `0` by `b ↦ 1+b` and `b ↦ op(1+b)`, one gets a neighborhood `U` of `0`.

Apply `GlobalTheory.AdLat.OpenLat.exists_nsmul_adele` to `U`. This gives a positive natural number `N` such that every integral finite adele `a` satisfies `N • a ∈ U`. Let

$$
P = \{c \mid \exists a \text{ integral},\ c = N • a\}.
$$

By `GlobalTheory.AdLat.OpenLat.nsmul_integral_mem_nhds`, `P` is a neighborhood of `0`. One checks that if `x−1 ∈ P` and `y−1 ∈ P`, then `xy−1 ∈ P`, using integrality under addition and multiplication. Define

$$
H = \{u \in (\text{FiniteAdeleRing }(\mathfrak O_E,E))^\times
      \mid u-1 \in P \text{ and } u^{-1}-1 \in P\}.
$$

Then `H` is a submonoid and a neighborhood of `1`. For any `u ∈ H`, every power `u^n` also lies in `H`. Thus `u^n−1 = N•a_n` and `(u^n)^{-1}−1 = N•b_n` for integral `a_n,b_n`. By the choice of `N`, the pair `(u^n,(u^n)^{-1})` lies in `T₁ × T₂`, so

$$
\|\psi(u^n)-1\| < 1/2.
$$

Since `ψ(u^n) = ψ(u)^n`, D1 applied to `z = ψ(u)` gives `ψ(u)=1`. Hence `H` is a neighborhood of `1` contained in the kernel. The kernel is therefore open, using the standard fact that a subgroup containing a neighborhood of the identity is open (`ψ.ker.isOpen_of_mem_nhds`).

---

## D3. `GlobalTheory.CuspRep.expU`

Let `ι : Type` be an implicit type parameter. The definition takes an explicit function `z : ι → ℂ` and returns a unit of the pointwise monoid `ι → ℂ`. Its underlying function is

$$
i \mapsto \exp(z_i).
$$

Its inverse is the unit whose underlying function is

$$
i \mapsto \exp(-z_i).
$$

The two unit axioms hold coordinatewise because `exp(a) exp(-a) = 1`. The definition is noncomputable.

---

## D4. `GlobalTheory.CuspRep.expU_add`

Let `ι : Type` be an implicit type parameter (no `Fintype` assumption). For explicit functions `z z' : ι → ℂ`, the theorem states

$$
\operatorname{expU}(z+z') = \operatorname{expU}(z)\operatorname{expU}(z')
$$

in the unit group of `ι → ℂ`.

Proof description: Apply `Units.ext` and function extensionality. At each coordinate `i`, the identity reduces to `Complex.exp_add : exp(z_i + z'_i) = exp(z_i) exp(z'_i)`.

---

## D5. `GlobalTheory.CuspRep.expU_zero`

Let `ι : Type` be an implicit type parameter (no `Fintype` assumption). The theorem states

$$
\operatorname{expU}(0) = 1
$$

in `(ι → ℂ)ˣ`, where `0` is the zero function and `1` is the identity unit.

Proof description: Apply `Units.ext` and function extensionality; each coordinate is `Complex.exp_zero`.

---

## D6. `GlobalTheory.CuspRep.unit_ne_zero`

Let `ι : Type` be an implicit type parameter (no `Fintype` assumption). For an explicit unit `u : (ι → ℂ)ˣ` and an explicit index `i : ι`, the theorem states

$$
(u : \iota \to \mathbb C)(i) \ne 0.
$$

Proof description: The unit identity gives `u * u⁻¹ = 1`. Evaluating at coordinate `i` yields

$$
(u_i)((u^{-1})_i) = 1.
$$

A product equal to `1` has both factors nonzero, so `u_i ≠ 0`.

---

## D7. `GlobalTheory.CuspRep.expU_log`

Let `ι : Type` be an implicit type parameter (no `Fintype` assumption). For an explicit unit `u : (ι → ℂ)ˣ`, the theorem states

$$
\operatorname{expU}\bigl(i \mapsto \operatorname{Log}(u_i)\bigr) = u,
$$

where `Log` is the principal complex logarithm `Complex.log`.

Proof description: Apply `Units.ext` and function extensionality. At each coordinate `i`, use D6 to know `u_i ≠ 0`, and then apply `Complex.exp_log`.

---

## D8. `GlobalTheory.CuspRep.continuous_expU`

Let `ι : Type` be an implicit type parameter. The theorem states that the function

$$
\operatorname{expU} : (\iota \to \mathbb C) \to (\iota \to \mathbb C)^\times
$$

is continuous, where the domain has the product topology and the codomain has the subspace topology from the unit group.

Proof description: Use `Units.continuous_iff`, which reduces continuity of a unit-valued map to continuity of its underlying function and of its inverse. The underlying function is the coordinatewise exponential, continuous by `continuous_pi` and continuity of `Complex.exp` composed with each projection. The inverse is the coordinatewise exponential of the negative, again continuous by the same argument.

---

## D9. `GlobalTheory.CuspRep.exists_lin`

Let `ι : Type` be an implicit type parameter. Let `ψ : (ι → ℂ)ˣ →* ℂˣ` be an explicit group homomorphism, and let `hψ : Continuous ψ` be an explicit hypothesis. The theorem states that there exists a continuous real-linear map

$$
L : (\iota \to \mathbb C) \to_L[\mathbb R] \mathbb C
$$

such that for every `z : ι → ℂ`,

$$
((\psi(\operatorname{expU}(z)) : \mathbb C^\times) : \mathbb C)
= \operatorname{Exp}(L(z)).
$$

Here `Exp` is the complex exponential.

Proof description: Define a continuous map

$$
f : (\iota \to \mathbb C) \to \{w \in \mathbb C \mid w \ne 0\},
\qquad
f(z) = \psi(\operatorname{expU}(z)).
$$

It is continuous by D8 and `hψ`, and `f(0)=1` by D5. Since `Complex.exp` is a covering map onto the punctured plane, use `Complex.isCoveringMap_exp.existsUnique_continuousMap_lifts` to obtain a continuous lift `F` with `F(0)=0` and

$$
\exp(F(z)) = \psi(\operatorname{expU}(z)).
$$

To prove additivity, fix `x`. The continuous function

$$
y \mapsto F(x+y)-F(y)
$$

has exponential equal to

$$
\psi(\operatorname{expU}(x+y))/\psi(\operatorname{expU}(y))
= \psi(\operatorname{expU}(x))
$$

using D4 and multiplicativity of `ψ`. By uniqueness of lifts (`Complex.isCoveringMap_exp.const_of_comp`), this difference is constant in `y`; evaluating at `y=0` gives `F(x+y)-F(y)=F(x)`. Thus `F` is additive. Since `F` is continuous, it gives a continuous real-linear map `L`, and the desired identity holds by construction.

---

## D10. `GlobalTheory.CuspRep.extZero`

Let `ι : Type` be an implicit type parameter. The definition takes an explicit group homomorphism `ψ : (ι → ℂ)ˣ →* ℂˣ` and an explicit function `x : ι → ℂ`, and returns a complex number. It is defined using classical choice as follows:

- If `x` is a unit of the pointwise ring `ι → ℂ` (equivalently, if every coordinate `x_i` is nonzero), then choose a unit `u` with underlying function `x`, and return the complex number underlying `ψ(u)`.
- If `x` is not a unit, return `0`.

Thus `extZero ψ` is the extension of `ψ` to all functions `ι → ℂ` by zero off the unit group. The definition is noncomputable.

---

## D11. `GlobalTheory.CuspRep.extZero_unit`

Let `ι : Type` be an implicit type parameter (no `Fintype` assumption). For an explicit group homomorphism `ψ : (ι → ℂ)ˣ →* ℂˣ` and an explicit unit `u : (ι → ℂ)ˣ`, the theorem states

$$
\operatorname{extZero}(\psi)(u : \iota \to \mathbb C)
= ((\psi(u) : \mathbb C^\times) : \mathbb C).
$$

Proof description: Unfold `extZero`. Since `u` is a unit, the defining `if` takes the unit branch. The chosen unit has underlying function `u`, so the value is exactly the complex number underlying `ψ(u)`.

---

## D12. `GlobalTheory.CuspRep.extZero_eventually`

Let `ι : Type` be an implicit type parameter with an implicit `[Fintype ι]` assumption. Let `ψ : (ι → ℂ)ˣ →* ℂˣ` and `L : (ι → ℂ) →_L[ℝ] ℂ` be implicit parameters. Let

$$
hL : \forall z,\quad ((\psi(\operatorname{expU}(z)) : \mathbb C^\times) : \mathbb C)
= \operatorname{Exp}(L(z))
$$

be an explicit hypothesis, and let `u : (ι → ℂ)ˣ` be explicit. The theorem states the eventual equality

$$
\operatorname{extZero}(\psi)
=_{\text{eventually near } (u : \iota \to \mathbb C)}
\left(x \mapsto ((\psi(u) : \mathbb C^\times) : \mathbb C)\,
\operatorname{Exp}\!\left(L\!\left(i \mapsto \operatorname{Log}\!\left(\frac{x_i}{u_i}\right)\right)\right)\right).
$$

The filter is the neighborhood filter of the underlying function `u` in the product topology on `ι → ℂ`.

Proof description: Since `ι` is finite and each `u_i` is nonzero by D6, the condition `∀ i, x_i ≠ 0` holds eventually near `u`. For such `x`, define

$$
w = u \cdot \operatorname{expU}\!\left(i \mapsto \operatorname{Log}\!\left(\frac{x_i}{u_i}\right)\right).
$$

Using `Complex.exp_log`, the underlying function of `w` is exactly `x`. Then D11 gives

$$
\operatorname{extZero}(\psi)(x) = \operatorname{extZero}(\psi)(w)
= ((\psi(w) : \mathbb C^\times) : \mathbb C).
$$

By multiplicativity of `ψ` and the hypothesis `hL`,

$$
\psi(w) = \psi(u)\,\psi\!\left(\operatorname{expU}\!\left(i \mapsto \operatorname{Log}\!\left(\frac{x_i}{u_i}\right)\right)\right)
= \psi(u)\,\operatorname{Exp}\!\left(L\!\left(i \mapsto \operatorname{Log}\!\left(\frac{x_i}{u_i}\right)\right)\right).
$$

This is precisely the claimed eventual formula.

---

## D13. `GlobalTheory.CuspRep.contDiffAt_extZero`

Let `ι : Type` be an implicit type parameter with an implicit `[Fintype ι]` assumption. Let `ψ : (ι → ℂ)ˣ →* ℂˣ` be explicit, let `hψ : Continuous ψ` be explicit, and let `u : (ι → ℂ)ˣ` be explicit. The theorem states

$$
\operatorname{ContDiffAt}_{\mathbb R}^{\infty}
(\operatorname{extZero}(\psi))\, u.
$$

Thus the zero-extension of `ψ` is real infinitely differentiable at the point underlying the unit `u`.

Proof description: Use D9 to choose `L` with the identity `hL`. By D12, near `u` the function `extZero ψ` agrees with

$$
x \mapsto ((\psi(u) : \mathbb C^\times) : \mathbb C)\,
\operatorname{Exp}\!\left(L\!\left(i \mapsto \operatorname{Log}\!\left(\frac{x_i}{u_i}\right)\right)\right).
$$

Each coordinate quotient `x_i / u_i` is smooth near `u` because `u_i ≠ 0`; the principal logarithm is smooth at `1` (the value of the quotient at `x=u`); the continuous real-linear map `L` is smooth; and the complex exponential is smooth. Hence the right-hand side is `C^∞` at `u`. Transfer this smoothness to `extZero ψ` using eventual equality (`ContDiffAt.congr_of_eventuallyEq`).

---

## D14. `GlobalTheory.CuspRep.fderiv_extZero`

Let `ι : Type` be an implicit type parameter with an implicit `[Fintype ι]` assumption. Let `ψ : (ι → ℂ)ˣ →* ℂˣ` and `L : (ι → ℂ) →_L[ℝ] ℂ` be implicit parameters. Let `hψ : Continuous ψ` and

$$
hL : \forall z,\quad ((\psi(\operatorname{expU}(z)) : \mathbb C^\times) : \mathbb C)
= \operatorname{Exp}(L(z))
$$

be explicit hypotheses. The theorem states

$$
\operatorname{fderiv}_{\mathbb R}(\operatorname{extZero}(\psi))(1) = L,
$$

where `1` denotes the constant function `1` (the identity unit), and the derivative is the real Fréchet derivative.

Proof description: By D13, `extZero ψ` is differentiable at `1`. Let

$$
E(z) = (i \mapsto \operatorname{Exp}(z_i)).
$$

At `z=0`, `E` has derivative the identity real-linear map. The composition `extZero ψ ∘ E` has derivative at `0` equal to `fderiv extZero ψ (1)` by the chain rule. On the other hand, D11 and `hL` show

$$
(\operatorname{extZero}(\psi) \circ E)(z) = \operatorname{Exp}(L(z)).
$$

The derivative of `z ↦ Exp(L(z))` at `0` is `L`, since the derivative of `Exp` at `0` is the identity and `L(0)=0`. Uniqueness of the Fréchet derivative gives `fderiv extZero ψ (1) = L`.

---

## D15. `GlobalTheory.CuspRep.exists_bound`

Let `ι : Type` be an implicit type parameter with an implicit `[Fintype ι]` assumption. Let `ψ : (ι → ℂ)ˣ →* ℂˣ` be explicit and let `hψ : Continuous ψ` be explicit. The theorem states that there exist a real constant `C` and a natural number `N` such that

$$
0 \le C
$$

and for every unit `u : (ι → ℂ)ˣ` and every real `B` with `1 ≤ B`, if

$$
\|(u : \iota \to \mathbb C)\| \le B
\quad\text{and}\quad
\|((u^{-1} : (\iota \to \mathbb C)^\times) : \iota \to \mathbb C)\| \le B,
$$

then

$$
\|((\psi(u) : \mathbb C^\times) : \mathbb C)\|
\le C \cdot B^N.
$$

Proof description: Use D9 to choose a continuous real-linear map `L` with

$$
\psi(\operatorname{expU}(z)) = \operatorname{Exp}(L(z)).
$$

Choose `N ∈ ℕ` with `N ≥ ‖L‖`, and set `C = exp(Nπ)`. For a unit `u` and `B ≥ 1` satisfying the two norm bounds, write

$$
z_i = \operatorname{Log}(u_i).
$$

By D7, `expU(z) = u`, so `ψ(u) = Exp(L(z))`. The two bounds on `u` and `u⁻¹` imply that each `|u_i|` lies between `1/B` and `B`, while the imaginary part of `Log(u_i)` has absolute value at most `π`. Hence

$$
\|z\| \le \pi + \log B.
$$

Therefore

$$
\operatorname{Re}(L(z))
\le |L(z)|
\le \|L\|\,\|z\|
\le N(\pi + \log B).
$$

Taking exponentials gives

$$
\|\psi(u)\|
= |\operatorname{Exp}(L(z))|
= \exp(\operatorname{Re}(L(z)))
\le \exp(N(\pi+\log B))
= \exp(N\pi)\,B^N
= C B^N.
$$

This is the claimed bound.
