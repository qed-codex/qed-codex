---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Nabladual.lean"
declarations: ["Formalism.UG.P.degree_eq_one_iff"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2f05faf04fea53ae3c13e29d8462046e8427d514433901df8d425b21069521be", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 4, "verified": 1, "wrong": 2}
---

# Setting

The module lives in the namespace `Formalism.UG.P`. It has `open MvPolynomial`, so unqualified names such as `monomial`, `basisMonomials`, `homogeneousSubmodule`, and `restrictSupport` refer to the corresponding `MvPolynomial` notions.

The ambient variables are:

- `O : Type` with an implicit instance assumption `[CommRing O]`;
- `n : Type` with implicit instance assumptions `[Fintype n]` and `[DecidableEq n]`.

Both `O` and `n` are required to lie in Lean’s `Type` (i.e. `Type 0`), not in an arbitrary universe. The parameters `O`, `n`, and the later natural number `k` are explicit; the ring and finiteness/decidability assumptions are implicit instance arguments. In the second section, only `n` and its two instance assumptions are ambient.

The definitions `monFam`, `nablaBasis`, `idx1`, and `nablaDualEquiv` are marked noncomputable. The two theorems are ordinary theorems.

Here `d.degree`, for `d : n →₀ ℕ`, means the total degree of the finitely supported ℕ-valued function `d`, i.e. the sum of its values.

---

## D1. `Formalism.UG.P.monFam`

For explicit parameters `O`, `n`, and `k : ℕ`, with `O : Type`, `[CommRing O]`, `n : Type`, `[Fintype n]`, and `[DecidableEq n]`, the definition is a noncomputable function

$$
\operatorname{monFam}_{O,n,k}
  : \{d : n \to_{\mathrm{fs}} \mathbb N \mid d.\mathrm{degree}=k\}
    \longrightarrow \operatorname{MvPolynomial}(n,O).
$$

Its domain is the subtype of finitely supported functions `n → ℕ` whose total degree is exactly `k`. Its codomain is the ring of multivariate polynomials in the variables indexed by `n` with coefficients in `O`.

For an element `d` of the domain, the value `monFam O n k d` is the monomial whose exponent vector is the underlying finitely supported function `d` and whose coefficient is `1` in `O`. The proof field witnessing `d.degree = k` is ignored in the value.

---

## D2. `Formalism.UG.P.monFam_linearIndependent`

For explicit parameters `O`, `n`, and `k : ℕ`, with the same assumptions as in D1, the theorem states:

$$
\operatorname{LinearIndependent}_O(\operatorname{monFam}_{O,n,k}).
$$

Equivalently, the family of monomials indexed by all exponent vectors of total degree `k`, with coefficient `1`, is linearly independent over `O` inside `MvPolynomial n O`.

The proof proceeds as follows. Let `basisMonomials n O` be the monomial basis of `MvPolynomial n O`, indexed by all finitely supported exponent vectors `n →₀ ℕ`. Compose this basis with the injective subtype inclusion

$$
\{d : n \to_{\mathrm{fs}} \mathbb N \mid d.\mathrm{degree}=k\}
  \hookrightarrow (n \to_{\mathrm{fs}} \mathbb N).
$$

The linear independence of the monomial basis implies, by restriction along an injective map, the linear independence of the restricted family. The proof then shows, by function extensionality and the coefficient description of `basisMonomials`, that `monFam O n k` is exactly this restricted monomial-basis family. Rewriting the target with that equality gives the result.

---

## D3. `Formalism.UG.P.span_monFam`

For explicit parameters `O`, `n`, and `k : ℕ`, with the same assumptions as in D1, the theorem states:

$$
\operatorname{Submodule.span}_O\bigl(\operatorname{Set.range}(\operatorname{monFam}_{O,n,k})\bigr)
  = \texttt{Formalism.UG.nabla}(O,n,k).
$$

Thus the `O`-linear span of the monomials with exponent vectors of total degree `k` and coefficient `1` is exactly the submodule `Formalism.UG.nabla O n k` of `MvPolynomial n O`.

The proof unfolds `Formalism.UG.nabla` and uses the theorem that the homogeneous submodule of degree `k` is the support-restricted submodule corresponding to exponent vectors of total degree `k`. It then rewrites this support-restricted submodule as the span of the corresponding monomials. Finally it identifies the resulting image/range of monomials with the range of `monFam O n k`; the remaining equality is definitional.

---

## D4. `Formalism.UG.P.nablaBasis`

For explicit parameters `O`, `n`, and `k : ℕ`, with the same assumptions as in D1, the definition is a noncomputable basis

$$
\operatorname{nablaBasis}_{O,n,k}
  : \operatorname{Module.Basis}
      \bigl(\{d : n \to_{\mathrm{fs}} \mathbb N \mid d.\mathrm{degree}=k\}\bigr)
      \, O \,
      \bigl(\texttt{Formalism.UG.nabla}(O,n,k)\bigr).
$$

So it is an `O`-module basis of the submodule `Formalism.UG.nabla O n k`, indexed by the exponent vectors of total degree `k`.

The construction is: first use D2 together with the basis construction from a linearly independent family, obtaining a basis of the span of the range of `monFam O n k`; then use D3, which identifies that span with `Formalism.UG.nabla O n k`, as a linear equivalence of submodules; finally map the basis across this equality. Consequently, the basis vector indexed by `d` corresponds to the monomial with exponent vector `d` and coefficient `1`, regarded as an element of `Formalism.UG.nabla O n k`.

---

## D5. `Formalism.UG.P.degree_eq_one_iff`

For explicit parameter `n`, with `[Fintype n]` and `[DecidableEq n]`, and for an explicit `d : n →₀ ℕ`, the theorem states:

$$
d.\mathrm{degree} = 1
\quad\longleftrightarrow\quad
\exists i : n,\ d = \operatorname{Finsupp.single}(i,1).
$$

Here `Finsupp.single i 1` is the finitely supported function taking value `1` at `i` and value `0` elsewhere.

Proof of the forward direction: assume `d.degree = 1`. First `d` is nonzero, because the zero finitely supported function has degree `0`. Hence there is some index `i` with `d i ≠ 0`. Since the value at any index is at most the total degree, `d i ≤ 1`; together with `d i ≠ 0`, this gives `d i = 1`. The inequality `single i 1 ≤ d` follows from `Finsupp.single_le_iff`. Using this inequality, write

$$
d = \operatorname{single}(i,1) + \bigl(d - \operatorname{single}(i,1)\bigr).
$$

Applying degree to both sides and using additivity of degree and `degree(single i 1) = 1`, the remainder has degree `0`. A finitely supported ℕ-valued function has degree `0` iff it is zero, so the remainder is zero. Hence `d = single i 1`.

Proof of the reverse direction: if `d = single i 1`, then the degree is immediately computed to be `1`.

---

## D6. `Formalism.UG.P.idx1`

For explicit parameter `n`, with `[Fintype n]` and `[DecidableEq n]`, the definition is a noncomputable equivalence

$$
\operatorname{idx1}_n
  : n \;\simeq\;
    \{d : n \to_{\mathrm{fs}} \mathbb N \mid d.\mathrm{degree}=1\}.
$$

It sends an index `i : n` to the subtype element whose underlying finitely supported function is `Finsupp.single i 1`, together with the proof that its degree is `1`.

The equivalence is constructed from a bijectivity proof as follows.

- Injectivity: if `single i 1 = single j 1`, then applying `Finsupp.single_left_inj` with `1 ≠ 0` gives `i = j`.
- Surjectivity: given `d` with `d.degree = 1`, apply D5 to obtain some `i` with `d = single i 1`. Then `i` maps to the given subtype element.

Thus `idx1 n` is the canonical bijection between indices and degree-one exponent vectors.

---

## D7. `Formalism.UG.P.nablaDualEquiv`

For explicit parameters `O` and `n`, with `O : Type`, `[CommRing O]`, `n : Type`, `[Fintype n]`, and `[DecidableEq n]`, the definition is a noncomputable `O`-linear equivalence

$$
\operatorname{nablaDualEquiv}_{O,n}
  : \texttt{Formalism.UG.nabla}(O,n,1)
    \;\simeq_{\ell[O]}\;
    \operatorname{Module.Dual}_O(n \to O).
$$

The right-hand side is the `O`-linear dual of the function module `n → O`, i.e. the module of `O`-linear maps `(n → O) →ₗ[O] O`.

The construction uses:

1. D4 with `k = 1`, giving the basis `nablaBasis O n 1` of `Formalism.UG.nabla O n 1`, indexed by the subtype of degree-one exponent vectors;
2. the standard basis `Pi.basisFun O n` of the function module `n → O`, indexed by `n`;
3. its dual basis of `Module.Dual O (n → O)`, also indexed by `n`;
4. D6, the equivalence `idx1 n : n ≃ {d // d.degree = 1}`, used in the reverse direction to identify each degree-one exponent vector index with the unique index `i : n` for which the exponent vector is `single i 1`.

The result is the linear equivalence determined by matching the basis vector of `Formalism.UG.nabla O n 1` indexed by `d` with the dual-basis vector indexed by the unique `i` satisfying `d = Finsupp.single i 1`.
