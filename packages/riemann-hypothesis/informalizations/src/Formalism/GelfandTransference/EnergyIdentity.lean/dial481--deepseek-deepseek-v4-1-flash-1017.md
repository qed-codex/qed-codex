---
module: "src/Formalism/GelfandTransference/EnergyIdentity.lean"
declarations: ["Formalism.HadamardInequality.grass", "Formalism.HadamardInequality.GrassBound", "Formalism.HadamardInequality.energy", "Formalism.HadamardInequality.EnergyIdentity", "Formalism.HadamardInequality.EnergyPos", "Formalism.HadamardInequality.ChainExponent", "Formalism.HadamardInequality.succMin", "Formalism.HadamardInequality.zdual", "Formalism.HadamardInequality.Transference"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ae9963f6cdff10f6b6cae377d767f58d117d7bdc097f397dae6794e893ad640c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 3, "verified": 9, "wrong": 2}
---

# Setting

The module is in the namespace `Formalism.HadamardInequality`, opens `Finset`, and is a noncomputable section. No ambient variables are declared once for all; each declaration quantifies its own parameters. Whenever a type parameter is explicitly written as a type in the source, it lies in `Type` (universe 0), not in an arbitrary universe. The declarations D2, D3, D5, D6, D7, D9, D10, D11, and D14 are definitions whose value is a proposition; they are not theorems and carry no proof.

## D1. `Formalism.HadamardInequality.grass`

For explicit types `F` and `V` in `Type`, with implicit assumptions that `F` is a field, `V` is an additive commutative group, and `V` is a module over `F`, and for an explicit natural number `u`, the definition is the type of all `F`-submodules `U` of `V` whose `F`-dimension `Module.finrank F U` is exactly `u`. The result is a type in `Type`.

## D2. `Formalism.HadamardInequality.GrassFormula`

This defines a proposition. It states: for all explicit types `F` and `V` in `Type`, with implicit assumptions that `F` is a field, `F` is finite, `V` is an additive commutative group, `V` is an `F`-module, and `V` is finite-dimensional over `F`, and for every explicit natural number `u`, if `u ≤ Module.finrank F V`, then

$$
\#\{U\le V:\dim_F U=u\}\cdot
\prod_{i=0}^{u-1}\bigl(|F|^u-|F|^i\bigr)
=
\prod_{i=0}^{u-1}\bigl(|F|^{\dim_F V}-|F|^i\bigr),
$$

where the cardinality is `Nat.card (grass F V u)`, the products are over `i` in `Finset.range u`, and all arithmetic in the displayed identity is natural-number arithmetic, including truncated subtraction.

## D3. `Formalism.HadamardInequality.GrassBound`

This defines a proposition. With the same explicit types `F`, `V` and the same implicit field, finiteness, additive-group, module, and finite-dimensional assumptions as in D2, and for every explicit `u : ℕ`, if `u ≤ Module.finrank F V`, then

$$
\bigl(\#\{U\le V:\dim_F U=u\}\bigr)_{\mathbb R}
\le
4\cdot |F|_{\mathbb R}^{\,u(\dim_F V-u)},
$$

where the cardinality is again `Nat.card (grass F V u)`, both sides are real numbers, and the exponent uses natural-number subtraction.

## D4. `Formalism.HadamardInequality.energy`

For an implicit natural number `m` and an explicit function `u : Fin m → ℕ`, the definition is the integer

$$
\sum_{j\in \mathrm{Fin}(m)} (u_j)^2
-
\sum_{j\in \mathrm{Fin}(m)}\sum_{i\in \mathrm{Fin}(m)}
\begin{cases}
u_i u_j, & \text{if } i+1=j,\\
0, & \text{otherwise},
\end{cases}
$$

where each `u_i` is cast to an integer, the condition compares the natural value of `i` plus one with the natural value of `j`, and both sums are finite sums over `Fin m`. The result lies in `ℤ`.

## D5. `Formalism.HadamardInequality.EnergyIdentity`

This defines a proposition. For every natural number `m` and every explicit function `u : Fin (m+1) → ℕ`, the following identity holds in `ℤ`:

$$
2\,\mathrm{energy}(u)
=
(u_0)^2
+
\sum_{j\in \mathrm{Fin}(m+1)}\sum_{i\in \mathrm{Fin}(m+1)}
\begin{cases}
(u_j-u_i)^2, & \text{if } i+1=j,\\
0, & \text{otherwise},
\end{cases}
+
(u_m)^2,
$$

where `u_0` is the entry at the first index `0 : Fin (m+1)`, `u_m` is the entry at `Fin.last m`, and all differences and squares are taken in `ℤ`.

## D6. `Formalism.HadamardInequality.EnergyPos`

This defines a proposition. For every natural number `m` and every function `u : Fin m → ℕ`, if `u` is not the zero function, then

$$
1 \le \mathrm{energy}(u)
$$

in `ℤ`.

## D7. `Formalism.HadamardInequality.ChainExponent`

This defines a proposition. For every natural number `m`, every function `u : Fin m → ℕ`, every function `cs : Fin m → ℝ`, and every real number `c`, if `c ≤ cs_j` for every `j`, and if `u` is not the zero function, then

$$
1+c\sum_{j\in \mathrm{Fin}(m)} u_j
\le
\sum_{j\in \mathrm{Fin}(m)} cs_j\,u_j
+
\mathrm{energy}(u),
$$

where all quantities are interpreted in `ℝ`, with `u_j` and `energy(u)` cast from `ℕ` and `ℤ` respectively.

## D8. `Formalism.HadamardInequality.qbinom`

For an explicit natural number `q`, this defines a function `ℕ → ℕ → ℕ`, written `qbinom q n k`, recursively by

$$
\mathrm{qbinom}_q(n,0)=1,
$$

$$
\mathrm{qbinom}_q(0,k+1)=0,
$$

$$
\mathrm{qbinom}_q(n+1,k+1)
=
\mathrm{qbinom}_q(n,k)
+
q^{k+1}\,\mathrm{qbinom}_q(n,k+1).
$$

The parameter `q` is explicit, and the two natural-number arguments `n` and `k` are explicit.

## D9. `Formalism.HadamardInequality.QBinomialIdentity`

This defines a proposition. For all natural numbers `q` and `k`,

$$
\sum_{i=0}^{k}
(-1)^i\,q^{\binom{i}{2}}\,\mathrm{qbinom}_q(k,i)
=
\begin{cases}
1, & \text{if } k=0,\\
0, & \text{otherwise},
\end{cases}
$$

where the sum is over `i ∈ Finset.range (k+1)`, the expression `Nat.choose i 2` is the binomial coefficient `i` choose `2`, and the equality is in `ℤ`.

## D10. `Formalism.HadamardInequality.SubspaceCount`

This defines a proposition. For all explicit types `F` and `V` in `Type`, with implicit assumptions that `F` is a field, `F` is finite, `V` is an additive commutative group, `V` is an `F`-module, and `V` is finite-dimensional over `F`, and for every explicit natural number `i`, one has

$$
\#\{U\le V:\dim_F U=i\}
=
\mathrm{qbinom}_{|F|}(\dim_F V,i),
$$

where the left side is `Nat.card (grass F V i)`. There is no hypothesis that `i ≤ Module.finrank F V`.

## D11. `Formalism.HadamardInequality.MoebiusSub`

This defines a proposition. For all explicit types `F` and `V` in `Type`, with implicit assumptions that `F` is a field, `F` is finite, `V` is an additive commutative group, `V` is an `F`-module, `V` is finite-dimensional over `F`, and `V` is finite as a type, and for every explicit submodule `X : Submodule F V`, the finite sum over all submodules `U` of `V` with `X ≤ U`,

$$
\sum_{\substack{U\le V\\ X\le U}}
(-1)^{\dim_F V-\dim_F U}
\,|F|^{\binom{\dim_F V-\dim_F U}{2}},
$$

taken in `ℤ`, is equal to

$$
\begin{cases}
1, & \text{if } X=V,\\
0, & \text{if } X\ne V.
\end{cases}
$$

Here `X = ⊤` means `X` is the whole space `V`; the exponents use natural-number subtraction, and the sum is the finite sum (`finsum`) over the subtype of submodules containing `X`.

## D12. `Formalism.HadamardInequality.succMin`

For an implicit type `E` in `Type`, with implicit assumptions that `E` is a normed additive commutative group and a real inner product space, for an explicit `ℤ`-submodule `M : Submodule ℤ E` and an explicit natural number `i`, the definition is the real number

$$
\inf\Bigl\{
r\in\mathbb R :
0\le r,\ 
\exists (v_j)_{j\in \mathrm{Fin}(i)},\ 
(\forall j,\ v_j\in M),\ 
\text{the family }(v_j)\text{ is linearly independent over }\mathbb R,\ 
\forall j,\ \|v_j\|\le r
\Bigr\}.
$$

The infimum is taken with `sInf` in `ℝ`.

## D13. `Formalism.HadamardInequality.zdual`

For an implicit type `E` in `Type`, with implicit assumptions that `E` is a normed additive commutative group and a real inner product space, and for an explicit `ℤ`-submodule `M : Submodule ℤ E`, the definition is a new `ℤ`-submodule of `E`, denoted `zdual M`. Its carrier is

$$
\{ y\in E : \forall x\in M,\ \exists z\in\mathbb Z,\ \langle x,y\rangle = z \},
$$

where `⟨x,y⟩` is the real inner product `inner ℝ x y`.

The required submodule fields are, in order:

- `carrier`: the set above.
- `add_mem'`: if `a` and `b` satisfy the carrier condition, then `a+b` does too; the witnesses for the inner products add.
- `zero_mem'`: `0` satisfies the carrier condition, with witness `0`.
- `smul_mem'`: if `a` satisfies the carrier condition and `c : ℤ`, then `c • a` satisfies it; if `⟨x,a⟩ = z`, then `⟨x,c•a⟩ = c z`.

## D14. `Formalism.HadamardInequality.Transference`

This defines a proposition. For every explicit type `E` in `Type`, with implicit assumptions that `E` is a normed additive commutative group, a real inner product space, and finite-dimensional over `ℝ`, and for every explicit `ℤ`-submodule `M : Submodule ℤ E`, if `M` carries the discrete topology and the real-linear span of the underlying set of `M` is all of `E`, then for every natural number `i` with `1 ≤ i` and `i ≤ Module.finrank ℝ E`, one has

$$
\operatorname{succMin}(M^*, i)\cdot
\operatorname{succMin}(M,\dim_{\mathbb R} E+1-i)
\le
(\dim_{\mathbb R} E)^2,
$$

where `M^* = zdual M`, both `succMin` values are real numbers, the product and inequality are in `ℝ`, and the index `dim_{\mathbb R} E+1-i` uses natural-number subtraction.
