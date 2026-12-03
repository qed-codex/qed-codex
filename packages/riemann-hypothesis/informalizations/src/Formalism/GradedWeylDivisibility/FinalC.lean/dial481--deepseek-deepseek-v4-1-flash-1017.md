---
module: "src/Formalism/GradedWeylDivisibility/FinalC.lean"
declarations: ["Formalism.GradedWeylDivisibility.minorExpLt", "Formalism.GradedWeylDivisibility.colLexInitMinor", "Formalism.GradedWeylDivisibility.column_lex_bideterminant", "Formalism.GradedWeylDivisibility.colSums", "Formalism.GradedWeylDivisibility.sSYTPeel", "Formalism.GradedWeylDivisibility.sSYTExists", "Formalism.GradedWeylDivisibility.compDeg", "Formalism.GradedWeylDivisibility.leadComp", "Formalism.GradedWeylDivisibility.peelDecomp", "Formalism.GradedWeylDivisibility.peelHomog", "Formalism.GradedWeylDivisibility.peelLead", "Formalism.GradedWeylDivisibility.evalDeg", "Formalism.GradedWeylDivisibility.peelDegBound", "Formalism.GradedWeylDivisibility.twoColumn", "Formalism.GradedWeylDivisibility.leadInterlaced", "Formalism.GradedWeylDivisibility.standardMonomialSpanDomain", "Formalism.GradedWeylDivisibility.standardMonomialSpan"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7a88497ef41e41c98f6141c954d23270c1bbb8a98b46ea1c42ffe5a84194ad97", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 1, "verified": 17, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility`. It declares no ambient variables and no module-wide assumptions. All listed declarations are theorems; none is marked noncomputable. The types occurring in the listed statements are concrete: natural numbers, finite types `Fin n`, functions into `ℕ`, and polynomials `MvPolynomial (Fin r × Fin n) ℤ`; there are no universe-polymorphic parameters in the listed declarations.

We write `support f` for the set of exponent vectors whose coefficient in `f` is nonzero. The expression `∑ a : Fin r with a.val < k, ...` denotes summation over those `a : Fin r` whose underlying natural number is less than `k`. For an exponent vector `m : Fin r × Fin n →₀ ℕ`, `rowDeg m a` is the sum of the coefficients of `m` in row `a`, i.e. the sum over all columns `s : Fin n` of `m (a,s)`. For `ν : Fin n → ℕ` and `a : Fin r`, `rowNu ν a` is `ν a` when `a.val < n`, and is `0` otherwise. The submodule `dualWeyl ℤ r n ν` is a ℤ-submodule of `MvPolynomial (Fin r × Fin n) ℤ`.

---

## D1. `Formalism.GradedWeylDivisibility.minorExpLt`

This theorem has no explicit parameters. It asserts the proposition `MinorExpLt`.

The proof is exactly the reference theorem `minorExponentLt`, which has conclusion `MinorExpLt`.

---

## D2. `Formalism.GradedWeylDivisibility.colLexInitMinor`

This theorem has no explicit parameters. It asserts the proposition `ColLexInitMinor`.

The proof applies the reference theorem `colLexInitMinor_of` to D1 `minorExpLt`. Thus it uses `MinorExpLt → ColLexInitMinor` together with D1.

---

## D3. `Formalism.GradedWeylDivisibility.column_lex_bideterminant`

This theorem has no explicit parameters. It asserts the proposition `ColumnLexBideterminant`.

The proof applies the reference theorem `columnLexBideterminant_of_initialMinor` to D2 `colLexInitMinor`. Thus it uses `ColLexInitMinor → ColumnLexBideterminant` together with D2.

---

## D4. `Formalism.GradedWeylDivisibility.colSums`

This theorem has no explicit parameters. It asserts the proposition `ColSums`.

The proof is exactly the reference theorem `columnSums_holds`, which has conclusion `ColSums`.

---

## D5. `Formalism.GradedWeylDivisibility.sSYTPeel`

This theorem has no explicit parameters. It asserts the proposition `SSYTPeel`.

The proof is exactly the reference theorem `semistandardPeel`, which has conclusion `SSYTPeel`.

---

## D6. `Formalism.GradedWeylDivisibility.sSYTExists`

This theorem has no explicit parameters. It asserts the proposition `SSYTExists`.

The proof applies the reference theorem `sSYTExists_of` to D5 `sSYTPeel`. Thus it uses `SSYTPeel → SSYTExists` together with D5.

---

## D7. `Formalism.GradedWeylDivisibility.compDeg`

This theorem has no explicit parameters. It asserts the proposition `CompDeg`.

The proof is exactly the reference theorem `componentDegree`, which has conclusion `CompDeg`.

---

## D8. `Formalism.GradedWeylDivisibility.leadComp`

This theorem has no explicit parameters. It asserts the proposition `LeadComp`.

The proof is exactly the reference theorem `leadingComponent`, which has conclusion `LeadComp`.

---

## D9. `Formalism.GradedWeylDivisibility.peelDecomp`

This theorem has no explicit parameters. It asserts the proposition `PeelDecomp`.

The proof is exactly the reference theorem `peelDecomposition`, which has conclusion `PeelDecomp`.

---

## D10. `Formalism.GradedWeylDivisibility.peelHomog`

This theorem has no explicit parameters. It asserts the proposition `PeelHomog`.

The proof is exactly the reference theorem `sliceHomogeneous`, which has conclusion `PeelHomog`.

---

## D11. `Formalism.GradedWeylDivisibility.peelLead`

This theorem has no explicit parameters. It asserts the proposition `PeelLead`.

The proof is exactly the reference theorem `sliceLeading`, which has conclusion `PeelLead`.

---

## D12. `Formalism.GradedWeylDivisibility.evalDeg`

This theorem has no explicit parameters. It asserts the proposition `EvalDeg`.

The proof is exactly the reference theorem `evalDegree`, which has conclusion `EvalDeg`.

---

## D13. `Formalism.GradedWeylDivisibility.peelDegBound`

This theorem has no explicit parameters. It asserts the proposition `PeelDegBound`.

The proof applies the reference theorem `peelDegBound_of` to D12 `evalDeg`. Thus it uses `EvalDeg → PeelDegBound` together with D12.

---

## D14. `Formalism.GradedWeylDivisibility.twoColumn`

This theorem has no explicit parameters. It asserts the proposition `TwoColumn`.

The proof applies the reference theorem `twoColumn_of` to D9 `peelDecomp`, D10 `peelHomog`, D11 `peelLead`, and D13 `peelDegBound`, in that order. The theorem `twoColumn_of` has the form

$$
\text{PeelDecomp} \to \text{PeelHomog} \to \text{PeelLead} \to \text{PeelDegBound} \to \text{TwoColumn}.
$$

---

## D15. `Formalism.GradedWeylDivisibility.leadInterlaced`

This theorem has no explicit parameters. It asserts the proposition `LeadInterlaced`.

The proof applies the reference theorem `leadInterlaced_of` to D7 `compDeg`, D8 `leadComp`, and D14 `twoColumn`, in that order. The theorem `leadInterlaced_of` has the form

$$
\text{CompDeg} \to \text{LeadComp} \to \text{TwoColumn} \to \text{LeadInterlaced}.
$$

---

## D16. `Formalism.GradedWeylDivisibility.standardMonomialSpanDomain`

This theorem has no explicit parameters. It asserts the proposition `StandardMonomialSpanDomain`.

The proof applies the reference theorem `semistandard_module_assembly` to D3 `column_lex_bideterminant`, D4 `colSums`, D6 `sSYTExists`, and D15 `leadInterlaced`, in that order. The theorem `semistandard_module_assembly` has the form

$$
\text{ColumnLexBideterminant} \to \text{ColSums} \to \text{SSYTExists} \to \text{LeadInterlaced} \to \text{StandardMonomialSpanDomain}.
$$

---

## D17. `Formalism.GradedWeylDivisibility.standardMonomialSpan`

This theorem has no explicit parameters. It asserts the proposition `StandardMonomialSpan`.

The proof applies the reference theorem `standardMonomialSpanOf` to D16 `standardMonomialSpanDomain`. Thus it uses `StandardMonomialSpanDomain → StandardMonomialSpan` together with D16.

---

## D18. `Formalism.GradedWeylDivisibility.dualWeylDominanceZ`

This theorem states the following. For all natural numbers `r` and `n`, and every function `ν : Fin n → ℕ`, if `n ≤ r` and `ν` is antitone with respect to the order on `Fin n`, then for every polynomial

$$
f \in \operatorname{dualWeyl}(\mathbb Z, r, n, \nu)
$$

and every exponent vector $m$ in the support of $f$, the following two statements hold:

1. For every natural number $k$,

$$
\sum_{\substack{a : \operatorname{Fin} r \\ a.\mathrm{val} < k}}
\operatorname{rowDeg}(m,a)
\;\le\;
\sum_{\substack{a : \operatorname{Fin} r \\ a.\mathrm{val} < k}}
\operatorname{rowNu}(\nu,a).
$$

2.

$$
\sum_{a : \operatorname{Fin} r} \operatorname{rowDeg}(m,a)
=
\sum_{a : \operatorname{Fin} r} \operatorname{rowNu}(\nu,a).
$$

Here $\operatorname{rowDeg}(m,a)=\sum_{s : \operatorname{Fin} n} m(a,s)$, and

$$
\operatorname{rowNu}(\nu,a)=
\begin{cases}
\nu(a), & a.\mathrm{val} < n,\\
0, & a.\mathrm{val} \ge n.
\end{cases}
$$

The proof proceeds as follows.

First apply D4 `colSums` to $\mathbb Z$, $r$, $n$, $\nu$, $f$, the membership $f \in \operatorname{dualWeyl}\mathbb Z\,r\,n\,\nu$, $m$, and the membership of $m$ in the support of $f$. This gives, for every column $t : \operatorname{Fin} n$,

$$
\sum_{a : \operatorname{Fin} r} m(a,t) = \nu(t).
$$

For the first inequality, rewrite the hypothesis $f \in \operatorname{dualWeyl}\mathbb Z\,r\,n\,\nu$ using D17 `standardMonomialSpan` and the assumption that $\nu$ is antitone. Thus $f$ is expressed as an element of the ℤ-span of standard bideterminants. Prove by induction on this submodule-span expression that every exponent vector in the support of any span element satisfies the desired row-part inequality. The base case is a bideterminant. The proof uses two private auxiliary lemmas.

The first private lemma says: for a shape `sz : Fin K → ℕ`, bounds `hsz : ∀ j, sz j ≤ n`, row maps `I : ∀ j, Fin (sz j) → Fin r`, a natural number $k$, a finite set $s$ of indices in `Fin K`, and an exponent vector $m$, if $m$ lies in the support of

$$
\prod_{j \in s} \operatorname{initMinor}_{\mathbb Z}(I_j, hsz_j),
$$

then

$$
\operatorname{rowPart}_k(m) \le \sum_{j \in s} \min(k, sz_j),
$$

where $\operatorname{rowPart}_k(m)=\sum_{a : \operatorname{Fin} r,\ a.\mathrm{val}<k} \operatorname{rowDeg}(m,a)$. This is proved by induction on the finite set $s$. For the empty product, the support consists only of $0$, and both sides vanish. For an insertion $j$, the product splits as the initial minor for $j$ times the previous product; an exponent in the support of the product is a sum $m_1+m_2$ with $m_1$ in the support of the initial minor and $m_2$ in the support of the previous product. The reference theorem `initMinor_support` gives $\operatorname{rowPart}_k(m_1) \le \min(k,sz_j)$, and the induction hypothesis gives the bound for $m_2$. Additivity of `rowPart` under addition then gives the claim.

The second private lemma says: if `sz : Fin K → ℕ`, `hsz : ∀ j, sz j ≤ n`, and `n ≤ r`, then for every natural number $k$,

$$
\sum_{j : \operatorname{Fin} K} \min(k,sz_j)
\le
\sum_{\substack{a : \operatorname{Fin} r \\ a.\mathrm{val}<k}}
\operatorname{rowNu}(\operatorname{shapeDeg}(sz),a).
$$

The proof rewrites both sides as double sums of indicator functions: for each $a$, `rowNu (shapeDeg sz) a` is the number of $j$ with $a.\mathrm{val} < sz_j$, and for each $j$, $\min(k,sz_j)$ is the number of $a : \operatorname{Fin} r$ with $a.\mathrm{val}<k$ and $a.\mathrm{val}<sz_j$. The two expressions agree after swapping the order of summation.

Returning to the base case of the span induction, the bideterminant is the product of all initial minors for the shape. The first private lemma bounds the row part by $\sum_j \min(k,sz_j)$. The second private lemma bounds this by the desired `rowNu` sum, using that the shape has degree $\nu$. The induction steps handle zero, addition, and scalar multiplication: the support of a sum is contained in the union of the supports, and the support of a scalar multiple is contained in the original support. This proves the first inequality for every $k$.

For the second equality, use $n \le r$ to write $r = n + d$ for some natural number $d$. Then

$$
\sum_{a : \operatorname{Fin} r} \operatorname{rowDeg}(m,a)
=
\sum_{a : \operatorname{Fin} r}\sum_{t : \operatorname{Fin} n} m(a,t)
=
\sum_{t : \operatorname{Fin} n}\sum_{a : \operatorname{Fin} r} m(a,t)
=
\sum_{t : \operatorname{Fin} n} \nu(t),
$$

where the last equality is the column-sum identity obtained from D4. On the other hand, split the sum over $a : \operatorname{Fin}(n+d)$ into the first $n$ coordinates and the remaining $d$ coordinates. For the first $n$ coordinates, `rowNu ν a = ν(a)`; for the remaining coordinates, `rowNu ν a = 0`. Hence

$$
\sum_{a : \operatorname{Fin} r} \operatorname{rowNu}(\nu,a)
=
\sum_{t : \operatorname{Fin} n} \nu(t).
$$

The two sides are equal, completing the proof.
