---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/NPWDivision.lean"
declarations: ["Formalism.FN.WDiv.term_eq", "Formalism.FN.WDiv.series_bound", "Formalism.FN.WDiv.cN", "Formalism.FN.WDiv.QR", "Formalism.FN.WDiv.Dq", "Formalism.FN.WDiv.DR", "Formalism.FN.WDiv.iterF", "Formalism.FN.WDiv.exists_eps"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "571080963e2c38c64a28a5543ef73fe5690103e44827a0ba42466f3f0c51a22b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 8, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.FN.WDiv`, inside a `noncomputable section`, and it opens `Filter`, `Topology`, and `Polynomial`. Throughout, `K` is a type in `Type` (universe 0), not a universe-polymorphic type variable. The typeclass assumptions on `K` are implicit.

For D1–D4, `K` has `NontriviallyNormedField K` and `IsUltrametricDist K`, and no completeness assumption. For D5–D7, `K` additionally has `CompleteSpace K`. For D8, `CompleteSpace K` is explicitly omitted, so D8 assumes only `NontriviallyNormedField K` and `IsUltrametricDist K`.

The notation `K[X]` means the polynomial ring over `K`; `C` denotes the constant polynomial, `X` the polynomial indeterminate, and `1` the polynomial one. The notation `∑'` denotes an infinite sum. The operation `Formalism.FN.cmul` is used as in the reference material. All definitions in the module are noncomputable.

---

## D1. `Formalism.FN.WDiv.term_eq`

Let `K` be a type in `Type` with `NontriviallyNormedField K` and `IsUltrametricDist K`. The theorem has explicit parameters
- `a : ℕ → K`,
- `b : ℕ → K`,
- `r : ℝ`,

and implicit natural numbers `n i : ℕ`, with an explicit hypothesis
- `hi : i ≤ n`.

It states:

$$
\|a(i)\,b(n-i)\|\,r^n
=
\bigl(\|a(i)\|\,r^i\bigr)
\bigl(\|b(n-i)\|\,r^{n-i}\bigr).
$$

Here `K`, the two typeclass assumptions, and `n,i` are implicit; `a,b,r,hi` are explicit. No positivity assumption on `r` and no completeness assumption are used.

The proof rewrites the norm of a product as the product of norms, uses the identity

$$
r^n = r^i r^{n-i}
$$

which follows from `i ≤ n`, and then rearranges the resulting real expression by ring operations.

---

## D2. `Formalism.FN.WDiv.series_bound`

Let `K` be as in D1. The theorem has explicit parameters
- `u : ℕ → ℕ → K`,
- `hr : 0 < r` for an implicit real `r : ℝ`,
- `j : ℕ`,
- `hC : 0 ≤ C` for an implicit real `C : ℝ`,
- `h : ∀ i : ℕ, ‖u(i,j)‖ r^j ≤ C`.

It concludes:

$$
\left\|\sum'_i u(i,j)\right\| r^j \le C.
$$

The parameters `K`, the typeclass assumptions, `r`, and `C` are implicit; `u`, `hr`, `j`, `hC`, and `h` are explicit. No completeness assumption is used.

The proof divides by the positive quantity `r^j`. The hypothesis then says that every term `u(i,j)` has norm at most `C / r^j`. Applying the ultrametric estimate for infinite sums, namely that a uniformly bounded family has its infinite sum bounded by the same nonnegative bound, gives

$$
\left\|\sum'_i u(i,j)\right\| \le \frac{C}{r^j}.
$$

Multiplying by the positive number `r^j` gives the stated inequality.

---

## D3. `Formalism.FN.WDiv.cN`

Let `K` be a type in `Type` with `NontriviallyNormedField K` and `IsUltrametricDist K`. The definition has explicit parameters
- `G : K[X]`,
- `N : ℕ`,
- `P : K[X]`.

It defines

$$
\operatorname{cN}(G,N,P)
=
\frac{\operatorname{coeff}_N(P)}{\operatorname{coeff}_N(G)},
$$

where `coeff_N` means the coefficient of `X^N`. The parameter `K` and the typeclass assumptions are implicit. There is no assumption that `coeff_N(G)` is nonzero. The definition is noncomputable.

---

## D4. `Formalism.FN.WDiv.QR`

Let `K` be as in D3. The definition has explicit parameters
- `G : K[X]`,
- `N : ℕ`.

It returns a sequence

$$
m \mapsto (A_m,B_m)
$$

of pairs of polynomials over `K`, recursively defined as follows. Let `C` denote the constant polynomial.

For `m = 0`,

$$
A_0 = C\bigl(\operatorname{cN}(G,N,1)\bigr),
\qquad
B_0 = 1 - C\bigl(\operatorname{cN}(G,N,1)\bigr)\,G.
$$

Here `1` is the polynomial one.

For the recursive step, suppose `(A_m,B_m)` has been defined. Put

$$
c_m = \operatorname{cN}\bigl(G,N,X\,B_m\bigr),
$$

where `X` is the polynomial indeterminate. Then

$$
A_{m+1} = X A_m + C(c_m),
\qquad
B_{m+1} = X B_m - C(c_m)\,G.
$$

The parameters `G` and `N` are explicit; `K` and the typeclass assumptions are implicit. There are no additional hypotheses on `G` or `N`. The definition is noncomputable.

---

## D5. `Formalism.FN.WDiv.Dq`

Let `K` be a type in `Type` with `NontriviallyNormedField K`, `IsUltrametricDist K`, and `CompleteSpace K`. The definition has explicit parameters
- `G : K[X]`,
- `N : ℕ`,
- `f : ℕ → K`,
- `j : ℕ`.

Let `(A_m,B_m) = QR(G,N,m)`. Then

$$
\operatorname{Dq}(G,N,f,j)
=
\sum'_m f(m)\cdot \operatorname{coeff}_j(A_m).
$$

The parameter `K` and the typeclass assumptions are implicit. The definition is noncomputable.

---

## D6. `Formalism.FN.WDiv.DR`

Let `K` be as in D5. The definition has explicit parameters
- `G : K[X]`,
- `N : ℕ`,
- `f : ℕ → K`,
- `j : ℕ`.

With `(A_m,B_m) = QR(G,N,m)`, it defines

$$
\operatorname{DR}(G,N,f,j)
=
\sum'_m f(m)\cdot \operatorname{coeff}_j(B_m).
$$

The parameter `K` and the typeclass assumptions are implicit. The definition is noncomputable.

---

## D7. `Formalism.FN.WDiv.iterF`

Let `K` be as in D5. The definition has explicit parameters
- `G : K[X]`,
- `N : ℕ`,
- `H : ℕ → K`,
- `f : ℕ → K`.

It defines a function of two natural arguments, written here as `iterF(G,N,H,f)(i,n)`, recursively on `i`.

For `i = 0`,

$$
\operatorname{iterF}(G,N,H,f)(0,n) = f(n)
$$

for every `n : ℕ`.

For the recursive step,

$$
\operatorname{iterF}(G,N,H,f)(i+1,n)
=
-\Bigl(\operatorname{cmul}\bigl(\operatorname{Dq}(G,N,\operatorname{iterF}(G,N,H,f)(i)),H\bigr)\Bigr)(n),
$$

where `cmul` is the convolution operation from the reference material. The parameter `K` and the typeclass assumptions are implicit. The definition is noncomputable.

---

## D8. `Formalism.FN.WDiv.exists_eps`

Let `K` be a type in `Type` with `NontriviallyNormedField K` and `IsUltrametricDist K`; the completeness assumption is explicitly omitted. The theorem has explicit parameters
- `g : ℕ → K`,
- `r : ℝ`,
- `hr : 0 < r`,
- `hg : ConvOn g r`,
- `hne : g ≠ 0`.

It states that there exists a real number `ε` such that

$$
0 \le \varepsilon,\qquad
\varepsilon < 1,
$$

and for every natural number `k`,

$$
\operatorname{wdeg}(g,r) < k
\quad\Longrightarrow\quad
\|g(k)\|\,r^k \le \varepsilon\,\operatorname{gNorm}(g,r).
$$

The parameter `K` and the typeclass assumptions are implicit; `g`, `r`, `hr`, `hg`, and `hne` are explicit.

The proof proceeds as follows. Let

$$
w = \operatorname{wdeg}(g,r),
\qquad
M = \operatorname{gNorm}(g,r).
$$

Using `Formalism.FN.wdeg_spec`, one obtains `M > 0` and the fact that the term at index `w` attains the value `M`.

Using `Formalism.FN.gNorm_bdd_of_conv`, the sequence of terms

$$
k \mapsto \|g(k)\|\,r^k
$$

is bounded above, and since `M` is its supremum, every term is at most `M`.

The hypothesis `ConvOn g r` says that these terms tend to `0`. Hence there is some `K₀` such that for all `k ≥ K₀`,

$$
\|g(k)\|\,r^k \le \frac{M}{2}.
$$

Therefore any index `k` for which `\|g(k)\| r^k = M` must satisfy `k < K₀`. In particular, the set of indices attaining the value `M` is bounded above by `K₀`. Since `w` is the supremum of that set, if `k > w` then the term at `k` cannot equal `M`. Together with the upper bound `≤ M`, this gives

$$
\|g(k)\|\,r^k < M
\qquad\text{for all } k > w.
$$

Next, choose an index `k₁` in the finite interval

$$
[w+1,\ \max(K₀,w+1)]
$$

at which the term `\|g(k)\| r^k` is maximal. Since `k₁ > w`, one has

$$
\|g(k₁)\|\,r^{k₁} < M.
$$

Define

$$
\varepsilon
=
\max\left(
\frac{\|g(k₁)\|\,r^{k₁}}{M},
\frac12
\right).
$$

Then `0 ≤ ε` and `ε < 1`.

Finally, let `k > w`. If `k ≤ max(K₀,w+1)`, then maximality of `k₁` gives

$$
\|g(k)\|\,r^k \le \|g(k₁)\|\,r^{k₁}
\le \varepsilon M.
$$

If instead `k > max(K₀,w+1)`, then `k ≥ K₀`, so

$$
\|g(k)\|\,r^k \le \frac{M}{2}
\le \varepsilon M.
$$

Thus the required inequality holds for every `k > w`.
