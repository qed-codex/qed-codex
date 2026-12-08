---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Tjcosets.lean"
declarations: ["Formalism.UG.P.tjcosets_isLocalRing", "Formalism.UG.P.tjcosets_finite", "Formalism.UG.P.tjcosets_lt_one_iff", "Formalism.UG.P.tjcosets_mem_max", "Formalism.UG.P.tjcosets_ne_zero", "Formalism.UG.P.tjcosets_hmax", "Formalism.UG.P.tjcosets_card_residue", "Formalism.UG.P.tjcosets_tj_ne_zero", "Formalism.UG.P.Tj_double_coset_decomposition"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "de07651c76134de4fbb9b265216816d157892ee55e4e7e991bc3f793945eea6e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 0, "verified": 9, "wrong": 3}
---

# Setting

The module is a noncomputable section. It opens the namespaces `NumberField`, `IsDedekindDomain`, and `Matrix`, opens the scoped notation `WithZero`, works inside the namespace `Formalism.UG.P`, and opens `Formalism.UG`. The notation `ℤᵐ⁰` denotes `WithZero (Multiplicative ℤ)`.

There is a section `Adic` with an implicit variable `F : Type` carrying `[Field F]` and `[NumberField F]`, and an explicit variable `v : HeightOneSpectrum (𝓞 F)`. Here `𝓞 F` is the ring of integers of `F`. Inside this section, `Ov F v` is the subring of the adic completion consisting of the adic completion integers, and `qV F v` is the absolute norm of the ideal `v.asIdeal`. The types `F` and, later, `L` are required to lie in `Type` (Type 0), not in an arbitrary universe, because the source writes `Type`.

The declarations D1–D3 are outside the `Adic` section. D4–D10 are inside the `Adic` section. D6 is located inside that section but its statement does not mention `F` or `v`; its only parameter is `x`. D11 is independent of the `Adic` section. D12 has no explicit parameters.

---

## D1. `Formalism.UG.P.tjcosets_prod_shift`

For `q : ℤ` and `j m : ℕ`, the theorem states

$$
\left(\prod_{i\in \operatorname{range} j}(q^{i+1}-1)\right)
\left(\prod_{i\in \operatorname{range} m}(q^{j+m-i}-1)\right)
=
\prod_{i\in \operatorname{range} (j+m)}(q^{i+1}-1),
$$

where all exponents are natural numbers and the subtractions are in `ℤ`.

Proof: induction on `m`. The zero case is immediate by simplification. In the successor case, the proof uses standard range-product recursion lemmas to peel off the final factor, applies the inductive hypothesis, rearranges associativity, and then uses `omega` to identify the remaining exponents under the product.

---

## D2. `Formalism.UG.P.tjcosets_cast_gl`

For `q N m : ℕ`, with hypotheses `hq : 1 ≤ q` and `hm : m ≤ N`, the theorem states

$$
\left(\prod_{i\in \operatorname{Fin} m}(q^N-q^i)\right)_{\mathbb{Z}}
=
(q:\mathbb{Z})^{\sum_{i\in \operatorname{range} m} i}
\prod_{i\in \operatorname{range} m}\bigl((q:\mathbb{Z})^{N-i}-1\bigr).
$$

On the left, the product is first computed in `ℕ` and then cast to `ℤ`; on the right, powers and subtractions are in `ℤ`. The exponent `N-i` is natural subtraction.

Proof: the proof rewrites the cast of the natural product as the product of casts, converts the product over `Fin m` to a product over `range m`, factors out the common power $(q:\mathbb{Z})^{\sum i}$, and then proves the resulting factorwise identity. For each `i < m`, the hypothesis `hm` gives `i ≤ N`; together with `hq`, this justifies casting the natural subtraction `q^N - q^i` and rewriting it using power and subtraction identities.

---

## D3. `Formalism.UG.P.tjcosets_arith`

For `q n j C : ℕ`, with hypotheses `hq : 2 ≤ q`, `hj : j ≤ n`, and

$$
C\prod_{i\in \operatorname{Fin}(n-j)}(q^{n-j}-q^i)
=
\prod_{i\in \operatorname{Fin}(n-j)}(q^n-q^i),
$$

the theorem concludes

$$
(C:\mathbb{Z})\prod_{i\in \operatorname{range} j}\bigl((q:\mathbb{Z})^{i+1}-1\bigr)
=
\prod_{i\in \operatorname{range} j}\bigl((q:\mathbb{Z})^{n-i}-1\bigr).
$$

The products in the hypothesis are natural-number products; the conclusion is an identity in `ℤ`.

Proof: write `n = j + m` with `m = n - j`, rewrite the hypothesis, and cast it to `ℤ`. Apply D2 twice, with parameters `(q,m,m)` and `(q,j+m,m)`, to convert both sides to the form with a factor $q^{\sum_{i<m}i}$. Cancel this nonzero factor to obtain

$$
(C:\mathbb{Z})\prod_{i<m}(q^{i+1}-1)=\prod_{i<m}(q^{j+m-i}-1).
$$

Then use D1 with parameters `(q,0,m)` to rewrite the `m`-product, and use D1 with parameters `(q,j,m)` and `(q,m,j)` to combine the two products. Since `q ≥ 2`, the product $\prod_{i<m}(q^{i+1}-1)$ is nonzero; cancel it and rearrange to obtain the stated identity.

---

## D4. `Formalism.UG.P.tjcosets_isLocalRing`

For `F : Type` with `[Field F]` and `[NumberField F]`, and for `v : HeightOneSpectrum (𝓞 F)`, this is an instance:

$$
\operatorname{IsLocalRing}(Ov\,F\,v).
$$

The parameters are `F` implicit with its typeclass assumptions, and `v` explicit.

Proof: the instance is obtained by `inferInstanceAs` from the local ring structure on the adic completion integers `v.adicCompletionIntegers F`, since `Ov F v` is its underlying subring.

---

## D5. `Formalism.UG.P.tjcosets_finite`

For `F` as above and explicit `v`, the theorem states

$$
\operatorname{Finite}\bigl(\operatorname{IsLocalRing.ResidueField}(Ov\,F\,v)\bigr).
$$

That is, the residue field of `Ov F v` is finite.

Proof: the proof is exactly the reference result `Formalism.UG.P.glint_finite_residueField v`, transported across the identification of `Ov F v` with the underlying subring of the adic completion integers. The local ring structure is provided by D4.

---

## D6. `Formalism.UG.P.tjcosets_lt_one_iff`

Although this declaration sits inside the `Adic` section in the source, its type does not mention `F` or `v`. Its only parameter is `x : ℤᵐ⁰`, i.e. `x : WithZero (Multiplicative ℤ)`. It states

$$
x < 1
\iff
x \le \bigl(\operatorname{ofAdd}(-1)\bigr),
$$

where the element on the right is the coercion into `WithZero (Multiplicative ℤ)` of the multiplicative element corresponding to `-1 : ℤ`.

Proof: induction on `x` using the zero-or-coe case split for `WithZero`. The zero case is discharged by simplification. In the nonzero coefficient case, the inequality reduces to

$$
\operatorname{toAdd}(a) < 0
\iff
\operatorname{toAdd}(a) \le -1
$$

for `a : Multiplicative ℤ`, and `omega` proves this integer equivalence.

---

## D7. `Formalism.UG.P.tjcosets_mem_max`

For `F` as above, explicit `v`, and `x : Ov F v`, the theorem states

$$
\operatorname{IsLocalRing.residue}(Ov\,F\,v)(x)=0
\iff
\operatorname{Valued.v}\bigl((x : v.\mathrm{adicCompletion}\,F)\bigr) < 1.
$$

Here `Valued.v` is the valuation on the adic completion, and `x` is coerced from `Ov F v` to that completion.

Proof: first rewrite `residue x = 0` as membership of `x` in the maximal ideal using `IsLocalRing.residue_eq_zero_iff`. Then use `ValuationSubring.valuation_lt_one_iff` for the adic completion integers to relate maximal-ideal membership to the valuation-subring valuation being `< 1`. Finally, use `Valuation.isEquiv_valuation_valuationSubring` for `Valued.v` to replace that valuation by `Valued.v`, comparing the two valuations at `x` and at `1`.

---

## D8. `Formalism.UG.P.tjcosets_ne_zero`

For `F` as above, explicit `v`, `ϖ : v.adicCompletion F`, and hypothesis `hϖ : IsUnifV F v ϖ`, the theorem states

$$
\varpi \ne 0.
$$

Proof: suppose `ϖ = 0`. The defining equation of `IsUnifV` says that `Valued.v ϖ` is the element corresponding to `-1` in the value group. But `Valued.v 0 = 0` by `map_zero`, contradicting that a `WithZero` coercion is not zero.

---

## D9. `Formalism.UG.P.tjcosets_hmax`

For `F` as above, explicit `v`, `ϖ : v.adicCompletion F`, hypothesis `hϖ : IsUnifV F v ϖ`, and `x : Ov F v`, the theorem states

$$
\varpi^{-1}\,(x : v.\mathrm{adicCompletion}\,F) \in Ov\,F\,v
\iff
\operatorname{IsLocalRing.residue}(Ov\,F\,v)(x)=0.
$$

The inverse and product are in the adic completion, and membership is in the subring `Ov F v`.

Proof: rewrite the right side using D7 to `Valued.v(x) < 1`, then using D6 to `Valued.v(x) ≤ c`, where `c` is the value of the uniformizer `ϖ`. Rewrite the left side using the characterization of membership in the adic completion integers and multiplicativity of the valuation, giving `c^{-1} Valued.v(x) ≤ 1`. The two inequalities are equivalent by multiplying by `c` or by `c^{-1}` and cancelling `c ≠ 0`.

---

## D10. `Formalism.UG.P.tjcosets_card_residue`

For `F` as above and explicit `v`, the theorem states

$$
\operatorname{Nat.card}\bigl(\operatorname{IsLocalRing.ResidueField}(v.\mathrm{adicCompletionIntegers}\,F)\bigr)
=
qV\,F\,v.
$$

Here the residue field is that of the adic completion integers, and `qV F v` is the absolute norm of `v.asIdeal`.

Proof: define a ring homomorphism

$$
\varphi : \mathfrak O_F \to \operatorname{ResidueField}(v.\mathrm{adicCompletionIntegers}\,F)
$$

as residue after the natural map from the ring of integers into the adic completion integers. Show that the ideal `v.asIdeal` is contained in the kernel of `φ`, using the description of the valuation on algebraic integers and `HeightOneSpectrum.intValuation_lt_one_iff_mem`. Show that `φ` is surjective: given an element of the residue field, lift it to an adic integer `x`; use `glint_exists_approx v x` to approximate `x` by an algebraic integer `r` with valuation of the difference `< 1`; then `φ r` is the desired residue. The induced map

$$
\psi : \mathfrak O_F / v.asIdeal \to \operatorname{ResidueField}(v.\mathrm{adicCompletionIntegers}\,F)
$$

is surjective. Since `v.asIdeal` is maximal, the quotient is a field, so `ψ` is also injective. Thus `ψ` is a bijection. Finally, `qV F v` unfolds to the absolute norm of `v.asIdeal`, and the standard identities for the cardinality of the quotient by an ideal identify the cardinality of the quotient with that absolute norm.

---

## D11. `Formalism.UG.P.tjcosets_tj_ne_zero`

Let `L : Type` with `[Field L]`, let `O : Subring L`, let `n j : ℕ`, let `ϖ : L`, let `hϖ : ϖ ≠ 0`, and let `g : GL (Fin n) L`. The theorem states

$$
Tj\,\mathbb Z\,n\,O\,\varpi\,j\,g \ne 0
\iff
\exists a\in \operatorname{GLint}(\operatorname{Fin} n,O),\ 
\exists b\in \operatorname{GLint}(\operatorname{Fin} n,O),\ 
g = a * tjcosets\_dG\,n\,j\,\varpi\,h\varpi * b.
$$

The function `Tj` is the integer-valued indicator of the double coset condition involving `diagJ`; the unit `tjcosets_dG n j ϖ hϖ` is the unit whose underlying matrix is `diagJ n ϖ j`.

Proof: unfold `Tj` as a set indicator. The condition that the indicator value at `g` is nonzero is equivalent to membership in the indicated set. The indicated set says that the underlying matrix of `g` equals the product of the underlying matrices of some `a,b` in `GLint` with `diagJ`. Use `Formalism.UG.P.tjcosets_dG_val` to identify `diagJ n ϖ j` with the underlying matrix of the unit `tjcosets_dG n j ϖ hϖ`. In the forward direction, obtain the matrix equality and use `Units.ext` to turn it into an equality of units. In the backward direction, apply the underlying-matrix map and rewrite with `tjcosets_dG_val`.

---

## D12. `Formalism.UG.P.Tj_double_coset_decomposition`

This theorem has no explicit parameters. Its conclusion is the proposition

$$
Formalism.UG.TjCosets.
$$

Unfolding that proposition, it says: for every `F : Type` with `[Field F]` and `[NumberField F]`, every `v : HeightOneSpectrum (𝓞 F)`, every `n : ℕ`, every `ϖ : v.adicCompletion F` with `ϖ ∈ Ov F v` and `IsUnifV F v ϖ`, and every `j : ℕ` with `j ≤ n`, one has

$$
\left(
\operatorname{Nat.card}
\left\{
x : GL(\operatorname{Fin} n, v.\mathrm{adicCompletion}\,F)
\big/ GLint(\operatorname{Fin} n, Ov\,F\,v)
\ \middle|\ 
Tj\,\mathbb Z\,n\,(Ov\,F\,v)\,\varpi\,j\,x.\mathrm{out} \ne 0
\right\}
\right)_{\mathbb Z}
\prod_{i\in \operatorname{range} j}\bigl((qV\,F\,v:\mathbb Z)^{i+1}-1\bigr)
$$

$$
=
\prod_{i\in \operatorname{range} j}\bigl((qV\,F\,v:\mathbb Z)^{n-i}-1\bigr).
$$

Here `x.out` denotes a chosen representative of the coset `x`.

Proof: introduce the data `F, v, n, ϖ, hϖO, hϖ, j, hj`. First use D8 to obtain `ϖ ≠ 0`. Use D5 to obtain finiteness of the residue field of `Ov F v`. Use D9 to obtain the characterization

$$
\varpi^{-1} y \in Ov\,F\,v \iff \operatorname{residue}(y)=0
$$

for `y : Ov F v`.

Next use D11 to identify the set of cosets whose `Tj`-value is nonzero with the set

$$
\left\{
x \ \middle|\ 
\exists a\in \operatorname{GLint}(\operatorname{Fin} n, Ov\,F\,v),\ 
\exists b\in \operatorname{GLint}(\operatorname{Fin} n, Ov\,F\,v),\ 
x.\mathrm{out} = a * tjcosets\_dG\,n\,j\,\varpi\,h\varpi_0 * b
\right\},
$$

where `hϖ₀` is the nonzero proof from D8.

The reference result `Formalism.UG.P.tjcosets_index` then shows that the cardinality of this set equals the index of the parabolic subgroup `tjcosets_par n j` inside `GL(Fin n, ResidueField(Ov F v))`. Thus

$$
\operatorname{Nat.card}(\text{nonzero }Tj\text{-cosets})
=
(tjcosets\_par\,n\,j).\mathrm{index}.
$$

Let `Fintype` be installed on the residue field from its finiteness. Apply the reference result `Formalism.UG.P.tjcosets_ff_count` to `n,j,hj`, obtaining

$$
(tjcosets\_par\,n\,j).\mathrm{index}
\prod_{i\in \operatorname{Fin}(n-j)}
\bigl(|k|^{n-j}-|k|^i\bigr)
=
\prod_{i\in \operatorname{Fin}(n-j)}
\bigl(|k|^n-|k|^i\bigr),
$$

where `k` is the residue field.

Use D10, together with the identification of `Ov F v` with the underlying subring of `v.adicCompletionIntegers F`, to rewrite `|k| = qV F v`. Since the residue field has at least two elements, obtain `2 ≤ qV F v`. Rewrite the cardinality of the nonzero `Tj`-cosets by the parabolic index, rewrite `|k|` by `qV F v`, and apply D3 with

$$
q = qV F v,\quad C = (tjcosets\_par\,n\,j).\mathrm{index}.
$$

The arithmetic hypothesis of D3 is exactly the rewritten counting identity. This yields the desired product identity and proves `Formalism.UG.TjCosets`.
