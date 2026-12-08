---
module: "src/Formalism/SharpRestriction/AdmissibleParameterJoins/SumLogPrimeFactorsLe.lean"
declarations: ["Formalism.MainNotions.J.rkK_pos", "Formalism.MainNotions.J.mu_smul_ideal", "Formalism.MainNotions.J.mu_frac", "Formalism.MainNotions.J.span_prime_isMaximal", "Formalism.MainNotions.J.liesOver_of_mem", "Formalism.MainNotions.J.mem_of_liesOver", "Formalism.MainNotions.J.sum_e_f", "Formalism.MainNotions.J.sum_lw_e", "Formalism.MainNotions.J.finite_places_over", "Formalism.MainNotions.J.lw_nonneg", "Formalism.MainNotions.J.resChar_mem", "Formalism.MainNotions.J.logWeight_nonneg", "Formalism.MainNotions.J.sum_lwP_le", "Formalism.MainNotions.J.sum_lwP_le_primes", "Formalism.MainNotions.J.sum_log_union_le", "Formalism.MainNotions.J.sum_log_primes_le", "Formalism.MainNotions.J.sum_log_primeFactors_le", "Formalism.MainNotions.J.Iu_ne_zero", "Formalism.MainNotions.J.log_absNorm_Iu", "Formalism.MainNotions.J.mu_diff", "Formalism.MainNotions.J.round_le", "Formalism.MainNotions.J.sg_eq_zero", "Formalism.MainNotions.J.nprimeMu_at", "Formalism.MainNotions.J.scale_rpow_le_self_of_le_one", "Formalism.MainNotions.J.Xpp_eq", "Formalism.MainNotions.J.one_le_Xp", "Formalism.MainNotions.J.n_pos", "Formalism.MainNotions.J.xn_le_Xpp", "Formalism.MainNotions.J.x_le_Xpp", "Formalism.MainNotions.J.th_bounds", "Formalism.MainNotions.J.log_g_le", "Formalism.MainNotions.J.log_d_le", "Formalism.MainNotions.J.log_T_le", "Formalism.MainNotions.J.fN_le", "Formalism.MainNotions.J.log_DGam_le", "Formalism.MainNotions.J.ne_bot_of_rank_pos", "Formalism.MainNotions.J.MuZero", "Formalism.MainNotions.J.MuFG", "Formalism.MainNotions.J.MuRank", "Formalism.MainNotions.J.MuTu", "Formalism.MainNotions.J.MuDGam", "Formalism.MainNotions.J.linkMu", "Formalism.MainNotions.J.muDGam_of_fact", "Formalism.MainNotions.J.muZero_of_linkDIV", "Formalism.MainNotions.J.linkMu_of_linkDIV"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bdaaa01eab23985c7865d0637541b04204b791548e51bc13bd09c97943cf0c00", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 47, "undecided": 1, "verified": 45, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.MainNotions.J`. It opens `Module`, `NumberField`, `IsDedekindDomain`, `Pointwise`, `Formalism.BasicNotions`, and `Formalism.HN`; names below are cited by their full names where useful. All declarations live in this namespace.

There are two ambient variable blocks.

1. For D1–D3, the ambient variables are $K,V,\iota$, all in `Type`, with assumptions: $K$ is a field, a number field, a star ring, and totally complex; $V$ is an additive commutative group with a $K$-module structure, an $\mathfrak O_K$-module structure, and the scalar tower $\mathfrak O_K \to K \to V$; and $\iota$ has a finite type and decidable equality. These ambient assumptions are implicit.

2. For D4–D10, the ambient variable is $K$ in `Type`, with assumptions that $K$ is a field and a number field. These assumptions are implicit; D4 does not actually depend on $K$.

From D11 onward, declarations quantify explicitly over objects such as $D:\texttt{Formalism.BasicNotions.D7}$ (a structure in `Type 1`), $L:\texttt{Formalism.BasicNotions.SizeData₂ }D$, a scale $s:\texttt{Formalism.BasicNotions.Scale}$, ranks $R:\texttt{Formalism.BasicNotions.Ranks}$, or families $\texttt{FamP }\varepsilon$ (also in `Type 1`). The symbol $\mathfrak O_K$ denotes the ring of integers of $K$, and `HeightOneSpectrum` denotes the height-one spectrum.

All declarations are in a noncomputable section. Some proofs use classical reasoning.

---

## D1. `Formalism.MainNotions.J.rkK_pos`

Under the ambient assumptions of the first block, let $b$ be a $K$-basis of $V$ indexed by $\iota$, let $M\le V$ be an $\mathfrak O_K$-submodule, and assume $M\ne \bot$. Then

$$
0 < \texttt{Formalism.HN.rkK } M.
$$

Here `rkK M` is the $K$-dimension of the $K$-span of $M$.

Proof: from the basis $b$, infer that $V$ is finite-dimensional over $K$. Suppose the $K$-span of $M$ has dimension $0$. Then the span is $\bot$, so every element of $M$ lies in the zero submodule. Hence $M=\bot$, contradiction. This proves positivity.

---

## D2. `Formalism.MainNotions.J.mu_smul_ideal`

Under the ambient assumptions of the first block, let $b$ be a $K$-basis of $V$, let $X$ assign a complex matrix at every infinite place of $K$, and assume every $X(v)$ has unit determinant. Let $M\le V$ be an $\mathfrak O_K$-submodule with $M$ finitely generated and $M\ne\bot$. Let $\mathfrak b$ be a nonzero ideal of $\mathfrak O_K$. Then

$$
\texttt{Formalism.HN.muDef } b X(\mathfrak b\cdot M)
=
\texttt{Formalism.HN.muDef } b X M
-
2\,\frac{\log(\operatorname{N}(\mathfrak b))}{\operatorname{finrank}_{\mathbb Q}K},
$$

where $\operatorname{N}(\mathfrak b)$ is the absolute norm of $\mathfrak b$, regarded as a real number.

Proof: use the place-lattice structure to know the relevant submodules are lattices, and use `DualPolygon.twist_span_smul` to show that twisting by $\mathfrak b$ does not change the $K$-rank. The image lattice of $\mathfrak b\cdot M$ is contained in that of $M$, and the covolume relation `RankSupermodularCovolume.covol_eq_relIndex_mul_covol` converts the covolume change into a relative index. The relative index is computed by `DualPolygon.twist_index` and identified with the index of $\mathfrak b\cdot M$ in $M$ using injectivity of realization. Since `muDef` is built from twice the slope plus a fixed discriminant term, the logarithmic covolume change gives the stated additive shift by $2\log \operatorname{N}(\mathfrak b)/\operatorname{finrank}_{\mathbb Q}K$.

---

## D3. `Formalism.MainNotions.J.mu_frac`

Under the ambient assumptions of the first block, let $b$ be a $K$-basis of $V$, let $X$ assign matrices at infinite places with unit determinants. Let $I$ be a nonzero fractional ideal of $\mathfrak O_K$. Let $M,N\le V$ be $\mathfrak O_K$-submodules, and assume

$$
N=\operatorname{span}_{\mathfrak O_K}\{x\mid \exists a\in I,\ \exists y\in M,\ x=a\cdot y\}.
$$

Assume $N$ is finitely generated and $N\ne\bot$. Then

$$
\texttt{Formalism.HN.muDef } b X N
=
\texttt{Formalism.HN.muDef } b X M
-
2\,\frac{\log\bigl((\texttt{FractionalIdeal.absNorm } I)_{\mathbb R}\bigr)}
{\operatorname{finrank}_{\mathbb Q}K},
$$

where the absolute norm of $I$ is first computed as a rational number and then regarded as real.

Proof: first derive $M\ne\bot$ and that $M$ is finitely generated. Choose a nonzero element $a\in I$. Multiplication by $a$, restricted to $\mathfrak O_K$-scalars, is injective on $V$; its image of $M$ lies in $N$, so finite generation of $N$ descends to $M$. Write the denominator of $I$ as $d\in\mathfrak O_K$, nonzero, and its numerator as the ideal $J$. Use `FractionalIdeal.den_mul_self_eq_num` to obtain

$$
(\operatorname{span}\{d\})\cdot N=J\cdot M.
$$

Apply D2 to $N$ with the principal ideal $(\operatorname{span}\{d\})$ and to $M$ with $J$. Finally use

$$
\operatorname{absNorm}(I)
=
\frac{\operatorname{absNorm}(J)}{\operatorname{absNorm}(\operatorname{span}\{d\})}
$$

and the logarithmic quotient identity to obtain the stated formula.

---

## D4. `Formalism.MainNotions.J.span_prime_isMaximal`

Let $p$ be a natural number and assume $p$ is prime. Then the ideal

$$
\operatorname{span}_{\mathbb Z}\{(p:\mathbb Z)\}
$$

of $\mathbb Z$ is maximal.

Proof: introduce the fact that $p$ is prime and apply `Int.ideal_span_isMaximal_of_prime`.

---

## D5. `Formalism.MainNotions.J.liesOver_of_mem`

Let $p$ be a prime natural number, let $w$ be a height-one spectrum of $\mathfrak O_K$, and assume

$$
(p:\mathfrak O_K)\in w.\mathrm{asIdeal}.
$$

Then

$$
w.\mathrm{asIdeal}\text{ lies over }\operatorname{span}_{\mathbb Z}\{(p:\mathbb Z)\}.
$$

Equivalently, the contraction of $w.\mathrm{asIdeal}$ to $\mathbb Z$ is $\operatorname{span}_{\mathbb Z}\{(p:\mathbb Z)\}$.

Proof: $w.\mathrm{asIdeal}$ is prime, so its contraction is prime and not the whole ring. The assumption that $p$ lies in $w.\mathrm{asIdeal}$ gives

$$
\operatorname{span}_{\mathbb Z}\{(p:\mathbb Z)\}\le
\operatorname{comap}_{\mathbb Z\to \mathfrak O_K}(w.\mathrm{asIdeal}).
$$

The left ideal is maximal by D4, and the right ideal is not top, so the two ideals are equal.

---

## D6. `Formalism.MainNotions.J.mem_of_liesOver`

Let $p$ be a natural number, let $q$ be an ideal of $\mathfrak O_K$, and assume $q$ lies over $\operatorname{span}_{\mathbb Z}\{(p:\mathbb Z)\}$. Then

$$
(p:\mathfrak O_K)\in q.
$$

There is no primality hypothesis on $p$.

Proof: the lying-over assumption gives equality between $\operatorname{span}_{\mathbb Z}\{(p:\mathbb Z)\}$ and the contraction of $q$. Since the generator $(p:\mathbb Z)$ belongs to its span, its image in $\mathfrak O_K$, namely $(p:\mathfrak O_K)$, belongs to $q$.

---

## D7. `Formalism.MainNotions.J.sum_e_f`

Let $p$ be prime and let $S$ be a finite set of height-one spectra of $\mathfrak O_K$. Assume

$$
w\in S \iff (p:\mathfrak O_K)\in w.\mathrm{asIdeal}
$$

for every $w$. Then, with the sum taken in $\mathbb N$,

$$
\sum_{w\in S} \operatorname{eWL}(K,w)\cdot
w.\mathrm{asIdeal}.\mathrm{inertiaDeg}(\mathbb Z)
=
\operatorname{finrank}_{\mathbb Q}K.
$$

Here `eWL K w` is the ramification index and `inertiaDeg` is the inertia degree.

Proof: the prime ideal $\operatorname{span}_{\mathbb Z}\{(p:\mathbb Z)\}$ is maximal and nonzero. Apply the standard identity
`Ideal.sum_ramification_inertia_eq_finrank` for this prime in $\mathfrak O_K$. Identify the primes over $(p)$ with the elements of $S$: the map sends $w$ to $w.\mathrm{asIdeal}$, using D5 to show lying over; the inverse sends a prime $q$ lying over $(p)$ to the corresponding height-one spectrum, using D6 to show $(p:\mathfrak O_K)\in q$. The resulting bijection preserves the summands, giving the formula.

---

## D8. `Formalism.MainNotions.J.sum_lw_e`

Let $p$ be prime and let $S$ be a finite set of height-one spectra of $\mathfrak O_K$ with

$$
w\in S \iff (p:\mathfrak O_K)\in w.\mathrm{asIdeal}.
$$

Then

$$
\sum_{w\in S} \texttt{lw}(K,w)\cdot(\operatorname{eWL}(K,w):\mathbb R)
=
\log(p:\mathbb R).
$$

Proof: for $w\in S$, D5 gives that $w$ lies over $(p)$. Use `Ideal.pow_inertiaDeg p w.asIdeal` to relate the absolute norm of $w$ to $p$ and the inertia degree. Since

$$
\texttt{lw}(K,w)=\frac{\log(\operatorname{absNorm}(w.\mathrm{asIdeal}))}{\operatorname{finrank}_{\mathbb Q}K},
$$

each summand is rewritten as

$$
\frac{\log p}{\operatorname{finrank}_{\mathbb Q}K}
\cdot
\bigl(\operatorname{eWL}(K,w)\cdot w.\mathrm{asIdeal}.\mathrm{inertiaDeg}(\mathbb Z)\bigr).
$$

Summing and applying D7 gives $\log p$.

---

## D9. `Formalism.MainNotions.J.finite_places_over`

Let $p$ be prime. There exists a finite set $S$ of height-one spectra of $\mathfrak O_K$ such that, for every $w$,

$$
w\in S \iff (p:\mathfrak O_K)\in w.\mathrm{asIdeal}.
$$

Proof: the principal ideal $\operatorname{span}\{(p:\mathfrak O_K)\}$ is nonzero because $p\ne0$. The set of prime ideals dividing it is finite. Taking this finite set gives the required $S$, since $w.\mathrm{asIdeal}$ divides the principal ideal exactly when it contains $(p:\mathfrak O_K)$.

---

## D10. `Formalism.MainNotions.J.lw_nonneg`

For every height-one spectrum $w$ of $\mathfrak O_K$,

$$
0\le \texttt{lw}(K,w).
$$

Proof: `lw` is $\log(\operatorname{absNorm}(w.\mathrm{asIdeal}))/\operatorname{finrank}_{\mathbb Q}K$. The absolute norm is a natural number, so its logarithm is nonnegative; the denominator is nonnegative.

---

## D11. `Formalism.MainNotions.J.resChar_mem`

Let $D$ be a `D7` and let $w$ be a place in $D.\mathrm{what₂}.\mathrm{places}$. Then

$$
\bigl(D.\mathrm{what₂}.\mathrm{places}.\mathrm{resChar}(w):\mathfrak O_{D.\mathrm{what₂}.LL}\bigr)
\in
(D.\mathrm{plEq}(w)).\mathrm{asIdeal}.
$$

Proof: `val_resChar` gives that the valuation of the residue characteristic at $w$ is the ramification index. Using `val_eq`, convert this to the equality

$$
\operatorname{vAdd}(D.\mathrm{plEq}(w),\mathrm{resChar}(w))
=
\mathrm{ramIdx}(w).
$$

Since the ramification index is positive, the valuation of the algebraic integer $\mathrm{resChar}(w)$ is less than $1$. Therefore the valuation criterion for membership in the prime ideal gives the conclusion.

---

## D12. `Formalism.MainNotions.J.logWeight_nonneg`

For a `D7` $D$ and a place $w$,

$$
0\le \texttt{SizeData₂.lwP } w.
$$

Here $D$ is implicit.

Proof: unfold `SizeData₂.lwP`; it is `lw` for the number field $D.\mathrm{what₂}.LL$ at the height-one spectrum corresponding to $w$. Apply D10.

---

## D13. `Formalism.MainNotions.J.sum_lwP_le`

Let $D$ be a `D7`, $p$ a prime, and $S$ a finite set of places of $D.\mathrm{what₂}.LL$. Assume

$$
D.\mathrm{what₂}.\mathrm{places}.\mathrm{resChar}(w)=p
$$

for every $w\in S$. Then

$$
\sum_{w\in S}\texttt{SizeData₂.lwP } w
\le
\log(p:\mathbb R).
$$

Proof: use D9 to choose the finite set $T$ of height-one spectra over $p$. Map $S$ into $T$ by $D.\mathrm{plEq}$. The assumption on residue characteristics and D11 show that every image lies in $T$. Therefore the sum over $S$ is bounded by the sum over $T$ of `lw`, using D10 for nonnegativity. Since every ramification index is at least $1$, each `lw` term is at most the product of `lw` and the ramification index. Finally apply D8 to the sum over $T$.

---

## D14. `Formalism.MainNotions.J.sum_lwP_le_primes`

Let $D$ be a `D7`, $S$ a finite set of places, and $P$ a finite set of natural numbers. Assume

$$
w\in S \implies D.\mathrm{what₂}.\mathrm{places}.\mathrm{resChar}(w)\in P.
$$

Then

$$
\sum_{w\in S}\texttt{SizeData₂.lwP } w
\le
\sum_{p\in P}\log(p:\mathbb R).
$$

Proof: partition $S$ according to the residue characteristic $p$, using the fiberwise sum formula. For a fixed $p\in P$, if $p$ is prime, apply D13. If $p$ is not prime, the corresponding fiber is empty because every residue characteristic is prime, so the sum is $0$, which is at most $\log p$ by nonnegativity of logarithms of natural numbers.

---

## D15. `Formalism.MainNotions.J.sum_log_union_le`

For finite sets $A,B\subseteq\mathbb N$,

$$
\sum_{p\in A\cup B}\log(p:\mathbb R)
\le
\sum_{p\in A}\log(p:\mathbb R)
+
\sum_{p\in B}\log(p:\mathbb R).
$$

Proof: use the identity

$$
\sum_{A\cup B}+\sum_{A\cap B}
=
\sum_A+\sum_B
$$

for finite sets. Since every logarithm of a natural number is nonnegative, the intersection sum is nonnegative; subtract it to obtain the inequality.

---

## D16. `Formalism.MainNotions.J.sum_log_primes_le`

For every natural number $N$,

$$
\sum_{\substack{p\in\{0,\ldots,N\}\\p\text{ prime}}}\log(p:\mathbb R)
\le
N\log 4.
$$

Proof: the primorial of $N$ is the product of primes at most $N$. Its logarithm equals the left-hand sum. The primorial is positive and bounded by $4^N$. Taking logarithms and using monotonicity gives the stated inequality.

---

## D17. `Formalism.MainNotions.J.sum_log_primeFactors_le`

For $n\in\mathbb N$ with $0<n$,

$$
\sum_{p\in n.\mathrm{primeFactors}}\log(p:\mathbb R)
\le
\log(n:\mathbb R).
$$

Proof: the product of the prime factors of $n$ is positive and divides $n$, hence is at most $n$. Its logarithm is the sum of the logarithms of the prime factors. Apply monotonicity of logarithm.

---

## D18. `Formalism.MainNotions.J.Iu_ne_zero`

Let $D$ be a `D7`, $L$ a `SizeData₂ D`, and $u$ a word. Then

$$
\texttt{Formalism.BasicNotions.DV.Iu } D L u \ne 0.
$$

Recall that `Iu` is the product over $w\in L.\mathrm{supp}$ of the fractional ideal associated to $D.\mathrm{plEq}(w)$, raised to the integer power $-\lfloor \texttt{DV.ur } D w (L.\mathrm{sg } u w)\rfloor$.

Proof: rewrite the product as a finite product of nonzero factors. Each factor is a nonzero integer power of the fractional ideal associated to a nonzero prime ideal `(D.plEq w).asIdeal`; the associated fractional ideal is nonzero because the height-one spectrum is not bottom. Hence the product is nonzero.

---

## D19. `Formalism.MainNotions.J.log_absNorm_Iu`

Let $D$ be a `D7`, $L$ a `SizeData₂ D`, and $u$ a word. Then

$$
\log\bigl((\texttt{FractionalIdeal.absNorm }(\texttt{DV.Iu } D L u))_{\mathbb R}\bigr)
=
-
\sum_{w\in L.\mathrm{supp}}
\left\lfloor \texttt{DV.ur } D w (L.\mathrm{sg } u w)\right\rfloor_{\mathbb R}
\cdot
\log\bigl(\operatorname{absNorm}((D.\mathrm{plEq}(w)).\mathrm{asIdeal})_{\mathbb R}\bigr).
$$

The floor is an integer and is cast to $\mathbb R$.

Proof: unfold `DV.Iu`, apply multiplicativity of the absolute norm over the finite product, then apply the logarithm product formula. For each factor, use the absolute norm of an integer power and `Real.log_zpow`. The signs and integer casts produce the stated negative sum.

---

## D20. `Formalism.MainNotions.J.mu_diff`

Let $D$ be a `D7`, $L$ a `SizeData₂ D`, assume `DV.NprimeDef D L`, let $u$ be a word, assume every matrix $(D.\mathrm{div}.\mathrm{Nu }u).X(v)$ has unit determinant, assume $(D.\mathrm{div}.\mathrm{Nu }u).L$ is finitely generated and nonzero. Then

$$
(D.\mathrm{div}.\mathrm{Nu }u).\mathrm{mu}-(L.\mathrm{NuH }u).\mathrm{mu}
=
\sum_{w\in L.\mathrm{supp}}
2\,\texttt{SizeData₂.lwP } w\,
\left\lfloor \texttt{DV.ur } D w (L.\mathrm{sg } u w)\right\rfloor_{\mathbb R}.
$$

Here $L.\mathrm{NuH }u$ is the `HLat` obtained from $D.\mathrm{div}.\mathrm{Nu }u$ by replacing its lattice with $L.\mathrm{NuLat }u$.

Proof: apply D3 with fractional ideal $I=\texttt{DV.Iu } D L u$, $M=L.\mathrm{NuLat }u$, and $N=(D.\mathrm{div}.\mathrm{Nu }u).L$. The equality required by D3 is exactly the hypothesis `NprimeDef`. The fractional ideal is nonzero by D18, and the other hypotheses are given. This gives

$$
(D.\mathrm{div}.\mathrm{Nu }u).\mathrm{mu}
=
(L.\mathrm{NuH }u).\mathrm{mu}
-
2\log(\operatorname{absNorm}(I))/\operatorname{finrank}_{\mathbb Q}D.\mathrm{what₂}.LL.
$$

Substitute D19 for the logarithm and rewrite each summand using the definition of `SizeData₂.lwP`.

---

## D21. `Formalism.MainNotions.J.round_le`

With the same hypotheses as D20, one has

$$
\left|
(D.\mathrm{div}.\mathrm{Nu }u).\mathrm{mu}
-
(L.\mathrm{NuH }u).\mathrm{mu}
-
\sum_{w\in L.\mathrm{supp}}
\texttt{SizeData₂.sz } w (L.\mathrm{sg } u w)
\right|
\le
2
\sum_{\substack{w\in L.\mathrm{supp}\\L.\mathrm{sg }u w\ne0}}
\texttt{SizeData₂.lwP } w.
$$

Proof: rewrite the left-hand side using D20 and subtract the `sz` sum term by term. For each $w$, `SizeData₂.sz w y` is $2\,\texttt{lwP}(w)\cdot(\mathrm{ramIdx}(w)y)$. The difference between the floor term and the real number is bounded in absolute value by $1$ when $y=L.\mathrm{sg }u w$ is nonzero; when $y=0$, it is zero. Use nonnegativity of `lwP` from D12 and bound the sum of absolute values by the sum of the corresponding weights.

---

## D22. `Formalism.MainNotions.J.sg_eq_zero`

Let $D$ be a `D7`, $L$ a `SizeData₂ D`, and assume $L.\mathrm{ZeroAbove}$. Let $u$ be a word and $w$ a place. Assume

$$
L.\mathrm{sc}.X''(D.R.n)<(\mathrm{resChar}(w):\mathbb R),
$$

$$
\mathrm{resChar}(w)\ne (D.\mathrm{mem }u).A.T,
$$

$$
\mathrm{resChar}(w)\notin\{D.\mathrm{host}.g(0),D.\mathrm{host}.g(1)\},
$$

$$
\mathrm{resChar}(w)\ne D.\mathrm{host}.d,
$$

and

$$
\neg\,\mathrm{resChar}(w)\mid (D.\mathrm{mem }u).C.\mathrm{DGam}.
$$

Then

$$
L.\mathrm{sg }u w=0.
$$

Proof: unfold `SizeData₂.ZeroAbove`. For each $j$ in the range of lifts, the hypothesis gives `gain j w = 0` and `E u j w = 0`. The field `F_above` of `SizeData₂` gives `F j w = 0` under the first three inequalities. Therefore `gainD j w=0`, and every summand in the definition of `sg` is zero.

---

## D23. `Formalism.MainNotions.J.nprimeMu_at`

Let $D$ be a `D7`, $L$ a `SizeData₂ D`, assume `DV.NprimeDef D L` and $L.\mathrm{ZeroAbove}$. Assume

$$
0\le L.\mathrm{sc}.X''(D.R.n).
$$

Let $u$ be a word, assume every $(D.\mathrm{div}.\mathrm{Nu }u).X(v)$ has unit determinant, and assume $(D.\mathrm{div}.\mathrm{Nu }u).L$ is finitely generated and nonzero. Then

$$
\begin{aligned}
&\left|
(D.\mathrm{div}.\mathrm{Nu }u).\mathrm{mu}
-
(L.\mathrm{NuH }u).\mathrm{mu}
-
\sum_{w\in L.\mathrm{supp}}\texttt{SizeData₂.sz } w (L.\mathrm{sg }u w)
\right|\\
&\le
2\Bigl(
L.\mathrm{sc}.X''(D.R.n)\log 4
+
\bigl(
\log((D.\mathrm{mem }u).A.T)
+
(\log(D.\mathrm{host}.g(0))
+
(\log(D.\mathrm{host}.g(1))
+
(\log(D.\mathrm{host}.d)
+
\log((D.\mathrm{mem }u).C.\mathrm{DGam}))))\bigr)
\Bigr),
\end{aligned}
$$

where all arguments of logarithms are regarded as real numbers.

Proof: start from D21. Set $N=\lfloor L.\mathrm{sc}.X''(D.R.n)\rfloor_{\mathbb N}$. Let $P$ be the union of the primes up to $N$, the singleton $\{(D.\mathrm{mem }u).A.T\}$, the two primes $D.\mathrm{host}.g(0),D.\mathrm{host}.g(1)$, the prime $D.\mathrm{host}.d$, and the prime factors of $(D.\mathrm{mem }u).C.\mathrm{DGam}$. If a summand in the filtered support has $L.\mathrm{sg }u w\ne0$, then D22 and the failure of the membership in $P$ would give a contradiction. Thus all such residue characteristics lie in $P$. Apply D14 to bound the filtered `lwP` sum by the sum of logs over $P$. Bound that union by D15 repeatedly, use D16 for the primes up to $N$, and use D17 for the prime factors of `DGam`. Finally use $N\le L.\mathrm{sc}.X''(D.R.n)$.

---

## D24. `Formalism.MainNotions.J.scale_rpow_le_self_of_le_one`

Let $s$ be a scale and let $c\in\mathbb R$ be implicit. Assume $c\le1$. Then

$$
s.x^c\le s.x.
$$

Here $s.x>1$.

Proof: monotonicity of real powers in the exponent for base $s.x>1$, followed by $s.x^1=s.x$.

---

## D25. `Formalism.MainNotions.J.Xpp_eq`

Let $s$ be a scale and $n$ a positive natural number. Then

$$
s.X''(n)=s.X'\cdot s.x\cdot(n:\mathbb R).
$$

Proof: unfold $X''$, $w''$, and $b'$. The quantities $s.a$, $s.X'$, $s.x$, and $n$ are positive, so clearing denominators is valid; then simplify algebraically.

---

## D26. `Formalism.MainNotions.J.one_le_Xp`

For every scale $s$,

$$
1\le s.X'.
$$

Here $s.X'=\exp(s.x^{s.\varepsilon/3})$.

Proof: the exponent is nonnegative because $s.x>1$, so its exponential is at least $\exp(0)=1$.

---

## D27. `Formalism.MainNotions.J.n_pos`

For every rank object $R$,

$$
0<R.n.
$$

Recall $R.n=R.\mathrm{ord}$.

Proof: the rank structure gives $2\le R.m$ and $R.m\le 2R.\mathrm{ord}=R.f$. Hence $R.\mathrm{ord}>0$.

---

## D28. `Formalism.MainNotions.J.xn_le_Xpp`

For every scale $s$ and rank object $R$,

$$
s.x\cdot(R.n:\mathbb R)\le s.X''(R.n).
$$

Proof: use D27 to write $X''(R.n)=X'\cdot s.x\cdot R.n$ by D25. Since $1\le X'$ by D26 and $s.x\cdot R.n\ge0$, the inequality follows.

---

## D29. `Formalism.MainNotions.J.x_le_Xpp`

For every scale $s$ and rank object $R$,

$$
s.x\le s.X''(R.n).
$$

Proof: D27 gives $(R.n:\mathbb R)\ge1$. Combine with D28 and $s.x>0$.

---

## D30. `Formalism.MainNotions.J.th_bounds`

Let $D$ be implicit and let $L$ be a `SizeData₂ D`. Then the following conjunction holds:

$$
0<\texttt{szTh}(L),
$$

$$
\texttt{szTh}(L)+L.\mathrm{sc}.\varepsilon\le1,
$$

$$
L.\mathrm{sc}.\varepsilon/5+\texttt{szTh}(L)\le1,
$$

$$
2+8L.\mathrm{sc}.\varepsilon+\texttt{szTh}(L)\le3,
$$

$$
L.\mathrm{sc}.\varepsilon/4\le1,
$$

and

$$
L.\mathrm{sc}.\varepsilon/4\le L.\mathrm{sc}.\varepsilon/3.
$$

Here $\texttt{szTh}(L)$ is the scale threshold associated to $L$.

Proof: unfold `szTh` and use $0<\varepsilon$ and $\varepsilon<1/52$; all inequalities are linear.

---

## D31. `Formalism.MainNotions.J.log_g_le`

Let $D$ be implicit, let $L$ be a `SizeData₂ D`, assume `SizeG L`, and let $i:\mathrm{Fin}\,2$. Then

$$
\log(D.\mathrm{host}.g(i):\mathbb R)\le L.\mathrm{sc}.X''(D.R.n).
$$

Proof: `SizeG L` gives

$$
\log(D.\mathrm{host}.g(i))\le L.\mathrm{sc}.x^{\texttt{szTh}(L)}\cdot L.\mathrm{sc}.L.
$$

Since $L.\mathrm{sc}.L=x^\varepsilon$, this product is $x^{\texttt{szTh}(L)+\varepsilon}$. D30 gives $\texttt{szTh}(L)+\varepsilon\le1$, so D24 gives $x^{\texttt{szTh}(L)+\varepsilon}\le x$. Finally D29 gives $x\le X''(D.R.n)$.

---

## D32. `Formalism.MainNotions.J.log_d_le`

Let $D$ be implicit, let $L$ be a `SizeData₂ D`, and assume `SizeQD L`. Then

$$
\log(D.\mathrm{host}.d:\mathbb R)\le L.\mathrm{sc}.X''(D.R.n).
$$

Proof: `SizeQD L` gives $\log d\le x^{\varepsilon/5+\texttt{szTh}(L)}$. D30 gives $\varepsilon/5+\texttt{szTh}(L)\le1$, so D24 bounds this by $x$. Then use D29.

---

## D33. `Formalism.MainNotions.J.log_T_le`

Let $D$ be implicit, let $L$ be a `SizeData₂ D`, assume `SizeTu L`, and let $u$ be a word. Then

$$
\log((D.\mathrm{mem }u).A.T:\mathbb R)\le
2L.\mathrm{sc}.X''(D.R.n).
$$

Proof: `SizeTu L` gives

$$
\log(T_u)\le x^{\texttt{szTh}(L)}\cdot R.m\cdot L.
$$

Rewrite $x^{\texttt{szTh}(L)}L=x^{\texttt{szTh}(L)+\varepsilon}$. D30 gives this exponent at most $1$, so this factor is at most $x$. Also $R.m\le2R.n$ from `Ranks.m_le_f`. Hence the right side is at most $2R.n\cdot x$. D28 gives $R.n\cdot x\le X''(R.n)$, so the result follows.

---

## D34. `Formalism.MainNotions.J.fN_le`

Let $D$ be implicit, let $L$ be a `SizeData₂ D`, and assume `SizeN L`, `SizeEta L`, `SizeNodes L`. Then

$$
(D.R.f:\mathbb R)\cdot(D.R.N(D.R.m):\mathbb R)\cdot
\log\bigl((D.R.f:\mathbb R)\cdot(D.R.N(D.R.m):\mathbb R)\bigr)
\le
10L.\mathrm{sc}.X''(D.R.n),
$$

and the same product without the inequality is nonnegative:

$$
0\le
(D.R.f:\mathbb R)\cdot(D.R.N(D.R.m):\mathbb R)\cdot
\log\bigl((D.R.f:\mathbb R)\cdot(D.R.N(D.R.m):\mathbb R)\bigr).
$$

Proof: use `SizeN` to bound $\log(D.R.n)$, `SizeEta` and `SizeNodes` to show $D.R.N(D.R.m)\le L.\mathrm{sc}.X'$, and $D.R.f=2D.R.n$. The product is positive, so its logarithm is nonnegative. Bound

$$
\log\bigl(2(D.R.n)(D.R.N(D.R.m))\bigr)
$$

by $4L.\mathrm{sc}.x$, and bound

$$
2(D.R.n)(D.R.N(D.R.m))
$$

by $2(D.R.n)L.\mathrm{sc}.X'$. Multiplying gives at most $8X'x(D.R.n)$, which is $8X''(D.R.n)$, hence at most $10X''(D.R.n)$. The nonnegativity follows from positivity of the factors and of the logarithm.

---

## D35. `Formalism.MainNotions.J.log_DGam_le`

Let $D$ be implicit, let $L$ be a `SizeData₂ D`, assume `SizeN L`, `SizeEta L`, `SizeNodes L`, let $C\in\mathbb R$, assume `FactDGam D C`, and let $u$ be a word. Then

$$
\log((D.\mathrm{mem }u).C.\mathrm{DGam}:\mathbb R)
\le
|C|\cdot10\cdot L.\mathrm{sc}.X''(D.R.n).
$$

Proof: `FactDGam D C` gives

$$
\log(\mathrm{DGam}_u)\le
C\cdot D.R.f\cdot D.R.N(D.R.m)\cdot
\log(D.R.f\cdot D.R.N(D.R.m)).
$$

Use D34 to bound the product of $f$, $N$, and the logarithm by $10X''$, and use nonnegativity of that product. Replace $C$ by $|C|$ using $C\le |C|$. The result follows.

---

## D36. `Formalism.MainNotions.J.ne_bot_of_rank_pos`

Let $K$ be a field, a number field, and a star ring. Let $A$ be an `HLat K`, and assume

$$
0<A.\mathrm{rank}.
$$

Then

$$
A.L\ne\bot.
$$

Proof: if $A.L=\bot$, then its $K$-span is $\bot$, so the $K$-dimension of that span is $0$, contradicting $0<A.\mathrm{rank}$.

---

## D37. `Formalism.MainNotions.J.nprimeMuR_at`

Let $D$ be implicit, let $L$ be a `SizeData₂ D`. Assume `SizeQD L`, `SizeG L`, `DV.NprimeDef D L`, and $L.\mathrm{ZeroAbove}$. Assume that for every word $u$,

$$
(D.\mathrm{div}.\mathrm{Nu }u).L \text{ is finitely generated and }0<(D.\mathrm{div}.\mathrm{Nu }u).\mathrm{rank}.
$$

Let $CT,CG\in\mathbb R$, assume

$$
\forall u,\quad
\log((D.\mathrm{mem }u).A.T:\mathbb R)
\le
CT\cdot L.\mathrm{sc}.X''(D.R.n),
$$

and

$$
\forall u,\quad
\log((D.\mathrm{mem }u).C.\mathrm{DGam}:\mathbb R)
\le
CG\cdot L.\mathrm{sc}.X''(D.R.n).
$$

Then for every word $u$,

$$
\begin{aligned}
&\left|
(D.\mathrm{div}.\mathrm{Nu }u).\mathrm{mu}
-
(L.\mathrm{NuH }u).\mathrm{mu}
-
\sum_{w\in L.\mathrm{supp}}\texttt{SizeData₂.sz } w (L.\mathrm{sg }u w)
\right|\\
&\le
2\bigl(\log4+3+CT+CG\bigr)L.\mathrm{sc}.X''(D.R.n).
\end{aligned}
$$

Proof: from $s.x>1$ and D29, get $0\le L.\mathrm{sc}.X''(D.R.n)$. The determinant condition for `Nu` comes from `D.div_good`. The finite generation and nonzero hypotheses for `Nu` follow from the assumed finite generation and positivity of rank, using D36 to convert positive rank into nonzero lattice. Apply D23. Bound $\log T$ by the first assumed inequality, bound $\log g(0)$ and $\log g(1)$ by D31, bound $\log d$ by D32, and bound $\log \mathrm{DGam}$ by the second assumed inequality. Combining the estimates gives the stated coefficient.

---

## D38. `Formalism.MainNotions.J.MuZero`

For a real parameter $\varepsilon$ (implicit) and a family $Fm:\texttt{FamP }\varepsilon$ (explicit), the proposition `MuZero Fm` is defined by

$$
\exists x_0\in\mathbb R,\quad
\forall x\ge x_0,\quad
\forall i:Fm.Ix(x),\quad
(Fm.L(x,i)).\mathrm{ZeroAbove}.
$$

That is, eventually at all sufficiently large $x$, every size datum in the family satisfies `SizeData₂.ZeroAbove`.

---

## D39. `Formalism.MainNotions.J.MuFG`

For $\varepsilon$ implicit and $Fm:\texttt{FamP }\varepsilon$ explicit, `MuFG Fm` is defined by

$$
\exists x_0\in\mathbb R,\quad
\forall x\ge x_0,\quad
\forall i:Fm.Ix(x),\quad
\forall u,\quad
((Fm.D(x,i)).\mathrm{div}.\mathrm{Nu }u).L \text{ is finitely generated}.
$$

The quantifier over $u$ is over the word type of the corresponding `D7`.

---

## D40. `Formalism.MainNotions.J.MuRank`

For $\varepsilon$ implicit and $Fm:\texttt{FamP }\varepsilon$ explicit, `MuRank Fm` is defined by

$$
\exists x_0\in\mathbb R,\quad
\forall x\ge x_0,\quad
\forall i:Fm.Ix(x),\quad
\forall u,\quad
0<((Fm.D(x,i)).\mathrm{div}.\mathrm{Nu }u).\mathrm{rank}.
$$

---

## D41. `Formalism.MainNotions.J.MuTu`

For $\varepsilon$ implicit and $Fm:\texttt{FamP }\varepsilon$ explicit, `MuTu Fm` is defined by

$$
\exists C,x_0\in\mathbb R,\quad
\forall x\ge x_0,\quad
\forall i:Fm.Ix(x),\quad
\forall u,\quad
\log(((Fm.D(x,i)).\mathrm{mem }u).A.T:\mathbb R)
\le
C\cdot (Fm.L(x,i)).\mathrm{sc}.X''((Fm.D(x,i)).R.n).
$$

---

## D42. `Formalism.MainNotions.J.MuDGam`

For $\varepsilon$ implicit and $Fm:\texttt{FamP }\varepsilon$ explicit, `MuDGam Fm` is defined by

$$
\exists C,x_0\in\mathbb R,\quad
\forall x\ge x_0,\quad
\forall i:Fm.Ix(x),\quad
\forall u,\quad
\log(((Fm.D(x,i)).\mathrm{mem }u).C.\mathrm{DGam}:\mathbb R)
\le
C\cdot (Fm.L(x,i)).\mathrm{sc}.X''((Fm.D(x,i)).R.n).
$$

---

## D43. `Formalism.MainNotions.J.linkMu`

Let $\varepsilon$ be implicit, let $Fm:\texttt{FamP }\varepsilon$, and assume

$$
\texttt{MuZero }Fm,\quad
\texttt{MuFG }Fm,\quad
\texttt{MuRank }Fm,\quad
\texttt{MuTu }Fm,\quad
\texttt{MuDGam }Fm.
$$

Then

$$
\texttt{Formalism.MainNotions.LinkMu }Fm.
$$

Proof: unpack the witnesses from the five hypotheses. Let $CT$ be the constant from `MuTu` and $CG$ the constant from `MuDGam`. Choose

$$
C=2(\log4+3+CT+CG)
$$

and choose $x_0$ to be the maximum of $Fm.x_1+1$ and the five witness thresholds. For $x\ge x_0$, $i:Fm.Ix(x)$, and a word $u$, the size data $Fm.L(x,i)$ satisfies all `SizesAt` conditions; in particular it satisfies `SizeQD` and `SizeG`. Apply D37 to $D=Fm.D(x,i)$, $L=Fm.L(x,i)$, using the zero-above, finite-generation, positive-rank, `MuTu`, and `MuDGam` witnesses. This proves the required form of `LinkMu`.

---

## D44. `Formalism.MainNotions.J.muTu_of_sizeTu`

Let $\varepsilon$ be implicit and $Fm:\texttt{FamP }\varepsilon$. Assume there exists $x_0$ such that for all $x\ge x_0$ and all $i:Fm.Ix(x)$, the size datum $Fm.L(x,i)$ satisfies `SizeTu`. Then

$$
\texttt{MuTu }Fm.
$$

Proof: choose the constant $C=2$ and the same threshold $x_0$. For each $x,i,u$, apply D33 to `SizeTu` for $Fm.L(x,i)$.

---

## D45. `Formalism.MainNotions.J.muDGam_of_fact`

Let $\varepsilon$ be implicit and $Fm:\texttt{FamP }\varepsilon$. Assume there exist $C,x_0\in\mathbb R$ such that for all $x\ge x_0$ and all $i:Fm.Ix(x)$, the `D7` $Fm.D(x,i)$ satisfies `FactDGam (Fm.D(x,i)) C`. Then

$$
\texttt{MuDGam }Fm.
$$

Proof: choose the new constant $|C|\cdot10$ and threshold $\max(x_0,Fm.x_1+1)$. For $x$ beyond this threshold, the family size datum satisfies `SizeN`, `SizeEta`, and `SizeNodes`. Apply D35 to the `FactDGam` hypothesis.

---

## D46. `Formalism.MainNotions.J.muZero_of_linkDIV`

Let $\varepsilon$ be implicit, let $Fm:\texttt{FamP }\varepsilon$, let $C_{\mathrm{abs}},C_H\in\mathbb R$ be implicit, and assume

$$
\texttt{Formalism.MainNotions.LinkDIV }Fm\,C_{\mathrm{abs}}\,C_H.
$$

Then

$$
\texttt{MuZero }Fm.
$$

Proof: unfold `LinkDIV` and obtain its eventual constant and threshold. For every sufficiently large $x$ and every index $i$, the corresponding `LinkDIV_at` statement contains $L.\mathrm{ZeroAbove}$ as one of its conjuncts. This gives the defining condition of `MuZero`.

---

## D47. `Formalism.MainNotions.J.linkMu_of_linkDIV`

Let $\varepsilon$ be implicit, let $Fm:\texttt{FamP }\varepsilon$, let $C_{\mathrm{abs}},C_H\in\mathbb R$ be implicit. Assume

$$
\texttt{LinkDIV }Fm\,C_{\mathrm{abs}}\,C_H,
\quad
\texttt{NuFullF }Fm,
\quad
\texttt{MuRank }Fm,
\quad
\texttt{MuTu }Fm,
\quad
\texttt{MuDGam }Fm.
$$

Then

$$
\texttt{LinkMu }Fm.
$$

Proof: first derive `MuFG Fm` from `NuFullF Fm`. Indeed, `NuFullF` eventually gives `D.NuFull` for the `D7` in the family, and `NuFull` says that each $(D.\mathrm{div}.\mathrm{Nu }u).L$ is finitely generated. Thus `MuFG Fm` holds. Use D46 to obtain `MuZero Fm` from `LinkDIV`. Finally apply D43 with `MuZero`, `MuFG`, `MuRank`, `MuTu`, and `MuDGam`.
