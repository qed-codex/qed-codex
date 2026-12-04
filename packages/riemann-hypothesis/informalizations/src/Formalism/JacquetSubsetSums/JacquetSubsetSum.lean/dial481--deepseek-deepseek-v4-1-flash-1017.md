---
module: "src/Formalism/JacquetSubsetSums/JacquetSubsetSum.lean"
declarations: ["Formalism.PacketSums.numK", "Formalism.PacketSums.SignEven"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9f9dd86772b09e0de490902a42a9cc6b9f9b1d9eea291de614fe56d367b3a2c6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 3, "verified": 2, "wrong": 5}
---

# Setting

The module is in the namespace `Formalism.PacketSums`, inside a `noncomputable` section, and it opens the `Module` namespace. The symbols `ℂ`, `ℤ`, and `ℕ` denote the complex numbers, integers, and natural numbers. For a natural number `n`, `Fin n` denotes the finite type with elements `0, …, n-1`, ordered naturally. All quantified types below are Lean universe-polymorphic `Type`s; none is restricted to `Type 0`, except that the coefficient field is specifically `ℂ`.

Declarations D1–D4 and D7–D10 are definitions of propositions. D5 and D6 are definitions of complex-valued functions.

## D1. `Formalism.PacketSums.NoFixedSum`

This is a proposition. It states that for every group `G` and every finite-dimensional complex vector space `V`, for every complex representation `τ` of `G` on `V` and every finite subgroup `N` of `G`, if the only vector fixed by every element of `N` is zero, then for all `x, y ∈ G`,

$$
\sum_{n\in N} \operatorname{tr}_V(\tau(x n y)) = 0.
$$

The parameters in order are: types `G` and `V`; a group structure on `G`; additive commutative group, complex module, and finite-dimensional complex vector space structures on `V`; a representation `τ : Representation ℂ G V`; a subgroup `N` of `G`; and a `Fintype` instance for `N`. The hypothesis is that any `v ∈ V` satisfying `τ n v = v` for all `n ∈ N` must be `0`. The conclusion is the displayed finite sum over `n : N`.

## D2. `Formalism.PacketSums.GoodImpliesH`

This is a proposition. It states: for every natural number `r`, every type `S`, every family `c : S → Type` such that each `c v` is finite, and every function `d` assigning a natural number `d v i` to each `v : S` and `i : c v`, assume:

1. For every `v : S`, $\sum_{i\in c v} d(v,i)=r$.
2. For every natural number `a` with $1 \le a$ and $2a \le r$, there exists `v : S` such that no finite subset `J` of `c v` satisfies $\sum_{i\in J} d(v,i)=a$.

Then for every natural number `a` with $0<a$ and $a<r$, there exists `v : S` such that no finite subset `J` of `c v` satisfies $\sum_{i\in J} d(v,i)=a$.

The parameters are `r : ℕ`, `S : Type`, `c : S → Type`, a pointwise `Fintype` instance on `c`, and `d : ∀ v, c v → ℕ`. The two displayed assumptions occur in this order, followed by the conclusion.

## D3. `Formalism.PacketSums.JacquetSubsetSum`

This is a proposition. Let `k` be a field, let `r, s : ℕ`, and let `b : Fin r → Fin s` be monotone. Let `Y` be a complex vector space, and let

$$
\rho : GL(\mathrm{Fin}\,r,k) \to \operatorname{End}_{\mathbb C}(Y)
$$

be a function from the general linear group to complex-linear endomorphisms of `Y`.

Assume the following vanishing condition: for every finite subset `S` of `Fin r`, if there exist `i, j` with `b i = b j`, `i ∈ S`, and `j ∉ S`, then every `y : Y` with the property that

$$
\rho(u)y = y
$$

for every `u ∈ GL(Fin r,k)` whose matrix differs from the identity matrix only at entries `(i,j)` satisfying

$$
b i = b j,\quad i\in S,\quad j\notin S
$$

must be zero.

Then for every natural number `a` with `a ≤ r`, and every function `φ : GL(Fin r,k) → Y`, assume:

1. For all `q, x ∈ GL(Fin r,k)`, if the matrix of `q` has `q_{ij}=0` whenever `b j < b i`, then
   

$$
\phi(q x) = \rho(q)(\phi(x)).
$$

2. For all `x, n ∈ GL(Fin r,k)`, if the matrix of `n` differs from the identity matrix only at entries `(i,j)` satisfying
   

$$
(i : \mathbb N) < a \quad\text{and}\quad a \le (j : \mathbb N),
$$

   then
   

$$
\phi(x n) = \phi(x).
$$

Under these assumptions, if `φ` is not the zero function, then there exists a finite subset `J` of `Fin s` such that

$$
a = \sum_{c\in J} \#\{ i : \mathrm{Fin}\,r \mid b i = c \}.
$$

That is, `a` is a sum of cardinalities of some of the fibers of `b`.

## D4. `Formalism.PacketSums.IwahoriNewton`

This is a proposition. Let `O` be a commutative local ring, let `ϖ ∈ O` lie in the maximal ideal of `O`, let `r : ℕ`, and let `a : Fin r → ℕ` be strictly decreasing: if `i < j`, then `a i > a j`. Let `i₁` and `i₂` be two `r × r` matrices over `O`. Assume:

1. Every diagonal entry of `i₁` is a unit.
2. Every diagonal entry of `i₂` is a unit.
3. Every below-diagonal entry of `i₁` is divisible by `ϖ`: for all `i,j`, if `j < i`, then `ϖ ∣ (i₁) i j`.
4. Every below-diagonal entry of `i₂` is divisible by `ϖ`: for all `i,j`, if `j < i`, then `ϖ ∣ (i₂) i j`.

Then for every natural number `k` with `k ≤ r`, there exists a unit `u ∈ O^×` such that

$$
\operatorname{coeff}_{r-k}\!\left(\operatorname{charpoly}\!\left(i₁ \cdot \operatorname{diag}(\varpi^{a_0},\dots,\varpi^{a_{r-1}}) \cdot i₂\right)\right)
=
u \cdot \varpi^{\sum_{j\in \mathrm{Fin}\,r,\; r-k\le j} a_j}.
$$

The exponent is the sum of `a j` over all indices `j : Fin r` whose natural value satisfies `r-k ≤ j`. The unit `u` may depend on `k`.

## D5. `Formalism.PacketSums.numK`

This defines a complex-valued function. The natural number `r` is implicit. The explicit parameters are a subgroup `WK` of the permutation group of `Fin r`, with a `Fintype` instance on `WK`; a function `μ : Fin r → ℤ`; and a function `β : Fin r → ℂ`. The definition is

$$
\operatorname{numK}_{r,WK}(\mu,\beta)
=
\sum_{w\in WK}
\operatorname{sgn}(w)
\prod_{i\in \mathrm{Fin}\,r}
\beta_i^{\,\mu_{w^{-1}(i)}}.
$$

Here `sgn(w)` is the sign of the underlying permutation of `Fin r`, regarded as an integer and then coerced to `ℂ`.

## D6. `Formalism.PacketSums.vdm`

This defines a complex-valued function. The natural number `r` is implicit, and the explicit parameter is `β : Fin r → ℂ`. The definition is

$$
\operatorname{vdm}(\beta)
=
\prod_{i\in \mathrm{Fin}\,r}
\prod_{\substack{j\in \mathrm{Fin}\,r\\ i<j}}
(\beta_i-\beta_j).
$$

The inner product is over those `j` with `i < j` in the natural order on `Fin r`.

## D7. `Formalism.PacketSums.PacketSum`

This is a proposition. Let `r : ℕ`, let `WK` be a finite subgroup of the permutation group of `Fin r`, and let `T` be a finite set of permutations of `Fin r`. Assume the map

$$
WK \times T \to \operatorname{Equiv.Perm}(\mathrm{Fin}\,r),
\qquad
(w,t)\mapsto t^{-1}w
$$

is bijective onto all permutations of `Fin r`.

Then for every `μ : Fin r → ℤ` and every `α : Fin r → ℂ`, if every `α_i` is nonzero and `α` is injective, then

$$
\sum_{y\in T}
\frac{\operatorname{numK}_{WK}(\mu,\, y^{-1}\alpha)}
     {\operatorname{vdm}(y^{-1}\alpha)}
=
\frac{
\sum_{w\in \operatorname{Equiv.Perm}(\mathrm{Fin}\,r)}
\operatorname{sgn}(w)\prod_{i\in \mathrm{Fin}\,r}
\alpha_i^{\,\mu_{w^{-1}(i)}}}
{\operatorname{vdm}(\alpha)}.
$$

Here $y^{-1}\alpha$ denotes the function $i\mapsto \alpha_{y^{-1}(i)}$, and the sum on the left is over the elements of the finite set `T`.

## D8. `Formalism.PacketSums.SignEven`

This is a proposition. It states: for all natural numbers `p` and `q`, if `p + q` is odd, then

$$
(-1)^{p q}=1
$$

as an integer.

## D9. `Formalism.PacketSums.ConeCharIndep`

This is a proposition. Let `r : ℕ`, and let

$$
c : \operatorname{Hom}_{\mathrm{monoid}}\bigl(\operatorname{Multiplicative}(\mathrm{Fin}\,r\to\mathbb Z),\,\mathbb C\bigr) \to_0 \mathbb C
$$

be a finitely supported complex-valued function on the character monoid of the additive group of integer vectors `Fin r → ℤ`. Assume that for every strictly antitone vector `a : Fin r → ℤ`—meaning if `i < j` then `a i > a j`—the finite sum

$$
\sum_{\chi} c(\chi)\,\chi(a)
$$

is zero, where `χ(a)` means `χ(Multiplicative.ofAdd a)`. Then `c = 0` as a finitely supported function.

## D10. `Formalism.PacketSums.SimpleCharIndep`

This is a proposition. Let `A` be a ring with a complex algebra structure. Let `ι` be a finite type, and let `W : ι → Type` be a family of `A`-modules such that each `W i` is an additive commutative group, a complex module, an `A`-module, satisfies the scalar tower compatibility between `ℂ` and `A`, and is finite-dimensional over `ℂ`.

Assume:

1. For every `i : ι`, `W i` is a simple `A`-module.
2. For all `i, j : ι`, if there exists an `A`-linear equivalence `W i ≃ₗ[A] W j`, then `i = j`.

Then the family of functions

$$
\Phi_i : A \to \mathbb C,
\qquad
\Phi_i(h)
=
\operatorname{tr}_{\mathbb C,\,W i}\bigl(w \mapsto h\cdot w\bigr)
$$

is linearly independent over `ℂ`. Here the trace is that of the complex-linear endomorphism of `W i` given by left multiplication by `h`.
