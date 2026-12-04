---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/UnfoldCoeff.lean"
declarations: ["Formalism.H.unfoldCoeff_main", "Formalism.H.unfolding_fourier_coefficient"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a6720b2e5960531cd772d6d29a09c0cfa634f4509d269d820c0edbefa6788c4c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.H` and in a `noncomputable` section. It opens `MeasureTheory`, `Filter`, `Asymptotics`, and `Complex`, and uses the scoped notations `FourierTransform`, `RealInnerProductSpace`, and `SchwartzMap`.

The ambient type `V` is universe-polymorphic (`Type*`, not restricted to `Type`). It is equipped with the following structures, in this order: a normed additive commutative group structure, a real inner product space structure, a finite-dimensional real vector space structure, a measurable space structure, and a Borel space structure. These are implicit section variables.

The notation `⟪·,·⟫` denotes the real inner product. The notation `𝓕` denotes the Fourier transform. The measure `volume` is the canonical volume measure on the finite-dimensional real inner product space `V`. The notation `∑'` denotes an infinite sum (`tsum`), and `∫ y in D, ...` denotes the Lebesgue integral over the set `D`.

For a ℤ-submodule `Λ` of `V`, the notation `dual Λ` refers to `Formalism.H.dual Λ` from the reference material.

## D1. `Formalism.H.unfoldCoeff_char_periodic` (theorem)

Let `V` be a normed additive commutative group and a real inner product space. The ambient finite-dimensionality and measurable/Borel assumptions are not used in this declaration. Let `Λ` be a ℤ-submodule of `V`. Let `μ : V` be an implicit parameter, and let `hμ` be an explicit proof that `μ ∈ dual Λ`. Let `l : Λ` and `y : V` be explicit parameters. Then

$$
\exp\!\left(-2\pi i\,\langle \mu, (l:V)+y\rangle\right)
=
\exp\!\left(-2\pi i\,\langle \mu, y\rangle\right),
$$

where the inner product is the real inner product on `V`, and the exponential is the complex exponential.

In the proof, the hypothesis `hμ` is used to extract, for each `l : Λ`, an integer `k` such that $\langle \mu, l\rangle = k$. The inner product is expanded using linearity in the second argument:

$$
\langle \mu, l+y\rangle
=
\langle \mu,l\rangle + \langle \mu,y\rangle
=
k + \langle \mu,y\rangle.
$$

The complex exponential is then split using the addition formula. The integer term contributes $\exp(-k\cdot 2\pi i)=1$, by the standard identity for the complex exponential on integer multiples of $2\pi i$. Hence the two exponentials are equal.

## D2. `Formalism.H.unfoldCoeff_main` (theorem)

Let `V` be as in the Setting, with all five ambient structures. Let `Λ` be a ℤ-submodule of `V`, assumed to have the discrete topology and to be a real ℤ-lattice in `V` (`IsZLattice ℝ Λ`). Let `f : V → ℂ` be an explicit function, and let `hf` be an explicit proof that `f` is integrable with respect to the canonical volume measure. Let `D : Set V` be an explicit set, and let `hD` be an explicit proof that `D` is an additive fundamental domain for `Λ` with respect to volume. Let `μ : V` be an explicit vector, and let `hμ` be an explicit proof that `μ ∈ dual Λ`. Then

$$
\int_{y\in D}
\left(\sum'_{l:\Lambda} f((l:V)+y)\right)
\exp\!\left(-2\pi i\,\langle \mu,y\rangle\right)
\,d\mathrm{vol}(y)
=
(\mathcal{F}f)(\mu).
$$

Here the integral is the complex-valued Lebesgue integral over `D`, the sum is over the lattice `Λ` with each `l` coerced to `V`, the inner product is the real inner product on `V`, and `𝓕 f` is the Fourier transform of `f`, evaluated at `μ`.

The explicit parameters are `Λ`, `f`, `hf`, `D`, `hD`, `μ`, and `hμ`. The typeclass assumptions for `V`, the discreteness of `Λ`, and `IsZLattice ℝ Λ` are implicit instance arguments. The type `V` itself is an implicit universe-polymorphic parameter.

In the proof, the following steps are taken.

1. Define
   

$$
e(x)=\exp(-2\pi i\,\langle \mu,x\rangle).
$$

   By D1, `e` is periodic under the action of `Λ`: for every `l : Λ` and `y : V`, one has $e(l+y)=e(y)$.

2. The function `e` is continuous, and $\|e(x)\|=1$ for every $x$.

3. Define
   

$$
g(x)=f(x)e(x).
$$

   Since `f` is integrable, `e` is continuous and bounded by $1$, and $\|g(x)\|=\|f(x)\|$, the function `g` is integrable. This is proved using `Integrable.mono'` with the norm of `f` as a dominating function.

4. For each `y`, the periodicity of `e` gives
   

$$
\left(\sum'_{l:\Lambda} f(l+y)\right)e(y)
   =
   \sum'_{l:\Lambda} g(l+y).
$$

   This uses `tsum_mul_right` to pull `e(y)` out of the sum and `tsum_congr` together with the periodicity identity.

5. The left-hand integral is therefore rewritten as
   

$$
\int_{y\in D} \sum'_{l:\Lambda} g(l+y)\,d\mathrm{vol}(y).
$$

6. The additive fundamental domain lower-integral identity
   

$$
\sum'_{l:\Lambda}\int^-_{y\in D}\|g(l+y)\|\,d\mathrm{vol}(y)
   =
   \int_V \|g(x)\|\,d\mathrm{vol}(x)
$$

   is applied. Since `g` is integrable, the right-hand side is finite, so the sum of lower integrals is finite. This is the hypothesis needed to apply `integral_tsum`.

7. The integral and the sum are interchanged using `integral_tsum`:
   

$$
\int_{y\in D}\sum'_{l:\Lambda}g(l+y)\,d\mathrm{vol}(y)
   =
   \sum'_{l:\Lambda}\int_{y\in D}g(l+y)\,d\mathrm{vol}(y).
$$

8. The additive fundamental domain integral identity
   

$$
\sum'_{l:\Lambda}\int_{y\in D}g(l+y)\,d\mathrm{vol}(y)
   =
   \int_V g(x)\,d\mathrm{vol}(x)
$$

   is applied.

9. The integral of `g` is rewritten as the Fourier transform using `Real.fourier_eq'`. The final step is an almost-everywhere integral congruence. Pointwise, one uses $g(x)=f(x)e(x)$, commutes the multiplication, and uses the symmetry of the real inner product (`real_inner_comm`) to match the exponential appearing in the Fourier transform. The complex coercion of the real inner product is adjusted by `push_cast` and `ring`.

This proves the claimed equality.

## D3. `Formalism.H.unfolding_fourier_coefficient` (theorem)

Let `V` be an explicit universe-polymorphic type. Assume `V` is a normed additive commutative group, a real inner product space, a finite-dimensional real vector space, a measurable space, and a Borel space, in that order. Then the property

$$
\texttt{Formalism.H.UnfoldCoeff}(V)
$$

holds. This is the property `Formalism.H.UnfoldCoeff V` from the reference material. The theorem has no further explicit parameters beyond `V`; all typeclass assumptions are implicit.

The proof is immediate from D2. One introduces arbitrary `Λ : Submodule ℤ V`, the discreteness assumption on `Λ`, the assumption `IsZLattice ℝ Λ`, an integrable function `f : V → ℂ`, an additive fundamental domain `D` for `Λ` with respect to volume, a vector `μ : V`, and a proof `μ ∈ dual Λ`. These are exactly the arguments required by `Formalism.H.unfoldCoeff_main`, which then gives the desired equality. Hence `UnfoldCoeff V` holds.
