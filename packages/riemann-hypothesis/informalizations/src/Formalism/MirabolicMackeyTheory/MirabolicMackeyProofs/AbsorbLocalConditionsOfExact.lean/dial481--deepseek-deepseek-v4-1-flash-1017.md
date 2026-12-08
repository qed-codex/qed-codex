---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/AbsorbLocalConditionsOfExact.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.primeBoundsExact", "Formalism.EigenvalueLevelCeiling.error_sum_good_places_exact", "Formalism.EigenvalueLevelCeiling.onSumExact_of", "Formalism.EigenvalueLevelCeiling.local_sum_exact", "Formalism.EigenvalueLevelCeiling.absorb_local_conditions_exact"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9d614cb50ac58b35b80113652419af198740ee675f3145adebf8a48af825e768", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.EigenvalueLevelCeiling`. It opens `Module`, `NumberField`, `IsDedekindDomain`, and `Formalism.DivisionValues`.

The five listed declarations are all theorems; the module introduces no new definitions, structures, classes, or instances among the listed declarations. The notions used from the reference material include `plc`, `ramw`, `lw`, `conjPl`, `vw`, `errGood`, `DepthSums`, `ErrSumGoodExact`, `OnSumExact`, `PlaceSum`, `RamBasic`, `AbsorbOnExact`, and `LeadExact`. When a reference proposition quantifies a field `K`, that field is a Lean `Type` (i.e. `Type 0`), not a universe-polymorphic type. In particular this applies to the field quantifier inside `PlaceSum`, `RamBasic`, and `OnSumExact`.

Throughout, $\log$ means the real natural logarithm, sums are finite sums over the indicated finite sets, and a natural number $p$ occurring as a real argument is coerced to $\mathbb R$.

## D1. `Formalism.EigenvalueLevelCeiling.primeBoundsExact`

Let $Y$ and $X_2$ be real numbers with $1<Y$ and $0<X_2$. The theorem states that all three of the following assertions hold.

1. For every finite set $Q\subseteq \mathbb N$ such that every $p\in Q$ is prime and $p\le Y$,
   

$$
\sum_{p\in Q}\frac{\log p}{p}\le \log Y.
$$

2. For every finite set $Q\subseteq \mathbb N$ such that every $p\in Q$ is prime and $p\le Y$,
   

$$
\sum_{p\in Q}\log p\le (\log 4)\,Y.
$$

3. For every finite set $Q\subseteq \mathbb N$ such that every $p\in Q$ is prime and $X_2<p$,
   

$$
\sum_{p\in Q}\frac{\log p}{p^2}\le \frac{2.04}{X_2}.
$$

The proof is the conjunction of three earlier results. The first component is obtained from `sum_log_p_over_p` applied to $Y$ and $1<Y$. The second is obtained from `Formalism.EigenvalueLevelCeiling.chebyshev_theta_log_four`, applied to $Y$ and the inequality $1\le Y$ derived from $1<Y$. The third is obtained from `prime_log_over_sq_tail` applied to $X_2$ and $0<X_2$. These three bounds are then put together as the required triple conjunction.

## D2. `Formalism.EigenvalueLevelCeiling.error_sum_good_places_exact`

The theorem has no explicit hypotheses and concludes the proposition `ErrSumGoodExact` from the reference material.

In the proof, one introduces exactly the data appearing in `ErrSumGoodExact`: a finite set `PI` of natural primes, real parameters $Y,X_2,A_1,A_2,k_w,T,C_{\mathrm{th}},C_{\mathrm{add}}$, functions $\mathrm{th},\mathrm{add}:\mathbb N\to\mathbb R$, the inequalities $1<Y$, $0<X_2$, $0\le A_1$, $0\le A_2$, $0\le k_w$, $0\le T$, pointwise nonnegativity of $\mathrm{th}$ and $\mathrm{add}$, and the hypothesis `DepthSums T Cth Cadd th add`.

The proof first splits the `DepthSums` hypothesis into its two components: the $\mathrm{th}$-sum bound and the $T$-scaled $\mathrm{add}$-sum bound. It then applies D1 `primeBoundsExact` to $Y$ and $X_2$, obtaining the three prime-sum bounds. Let

$$
Q=\{p\in \mathrm{PI}: p\le Y\},\qquad
R=\{p\in Q: X_2<p\}.
$$

The first two prime-sum bounds are applied to $Q$, the third to $R$, and the two `DepthSums` components are applied to $Q$ with only the prime condition retained. After rewriting the filtered sums, the proof expands `errGood` and uses the identity

$$
\begin{aligned}
\sum_{p\in \mathrm{PI}}\log p\,\operatorname{errGood}(Y,X_2,A_1,A_2,k_w,T,\mathrm{th},\mathrm{add})(p)
={}&2A_1\sum_{\substack{p\in \mathrm{PI}\\p\le Y}}\frac{\log p}{p}
+2k_w\sum_{\substack{p\in \mathrm{PI}\\p\le Y}}\mathrm{th}(p)\log p\\
&+2T\sum_{\substack{p\in \mathrm{PI}\\p\le Y}}\mathrm{add}(p)\log p
+2A_2\sum_{\substack{p\in \mathrm{PI}\\p\le Y\\X_2<p}}\frac{\log p}{p^2}\\
&+2\sum_{\substack{p\in \mathrm{PI}\\p\le Y}}\log p.
\end{aligned}
$$

The five bounds are then multiplied by the appropriate nonnegative factors and combined. The factor manipulation includes rewriting $A_2(2.04/X_2)$ as $2.04A_2/X_2$. This yields the required inequality

$$
\sum_{p\in \mathrm{PI}}\log p\,\operatorname{errGood}(\dots)(p)
\le 2\left(A_1\log Y+k_wC_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04A_2}{X_2}+(\log 4)Y\right).
$$

## D3. `Formalism.EigenvalueLevelCeiling.onSumExact_of`

The theorem takes three explicit arguments:

$$
h_P:\texttt{PlaceSum},\qquad h_R:\texttt{RamBasic},\qquad h_E:\texttt{ErrSumGoodExact},
$$

and concludes

$$
\texttt{OnSumExact}.
$$

The proof assumes the three propositions $h_P,h_R,h_E$ and proves `OnSumExact`. Thus one introduces a field $K$ of Lean type `Type` with `Field`, `NumberField`, and `StarRing` instances, a finite set $S$ of height-one spectra of the ring of integers, a finite set `Bad` of natural numbers, a function $e_b:\mathbb N\to\mathbb R$ with $0\le e_b(p)$ for all $p$, all real parameters $Y,X_2,A_1,A_2,k_w,T,C_{\mathrm{th}},C_{\mathrm{add}}$, functions $\mathrm{th},\mathrm{add}:\mathbb N\to\mathbb R$, the usual positivity/nonnegativity hypotheses, the hypothesis `DepthSums`, a function $\mathrm{errl}$, and the pointwise bound

$$
\mathrm{errl}(w)\le
\begin{cases}
e_b(\mathrm{plc}(w)),& \mathrm{plc}(w)\in \mathrm{Bad},\\
\operatorname{errGood}(\dots)(\mathrm{plc}(w)),& \mathrm{plc}(w)\notin \mathrm{Bad}.
\end{cases}
$$

First the proof shows that $\operatorname{errGood}(\dots)(p)\ge 0$ for every natural $p$. If $p\le Y$, this follows from nonnegativity of $A_1,A_2,k_w,T,\mathrm{th},\mathrm{add}$ and the extra $+2$; otherwise it is zero. Hence the auxiliary function

$$
g(p)=
\begin{cases}
e_b(p),&p\in \mathrm{Bad},\\
\operatorname{errGood}(\dots)(p),&p\notin \mathrm{Bad}
\end{cases}
$$

is nonnegative for every $p$.

Using `RamBasic`, one has in particular that $1\le \mathrm{ramw}(w)$ for every $w$, hence $\mathrm{ramw}(w)\ge 0$. Also $\mathrm{lw}(w)\ge 0$. Therefore the pointwise bound on $\mathrm{errl}$ gives

$$
\sum_{w\in S}\mathrm{lw}(w)\bigl(\mathrm{ramw}(w)\mathrm{errl}(w)\bigr)
\le
\sum_{w\in S}\mathrm{lw}(w)\bigl(\mathrm{ramw}(w)g(\mathrm{plc}(w))\bigr).
$$

Applying `PlaceSum` to the finite set $S$ and the nonnegative function $g$ gives

$$
\sum_{w\in S}\mathrm{lw}(w)\bigl(\mathrm{ramw}(w)g(\mathrm{plc}(w))\bigr)
\le
\sum_{p\in S.\mathrm{image}\,\mathrm{plc}}\log p\,g(p).
$$

The image sum is then split according to whether $p\in \mathrm{Bad}$. The bad part satisfies

$$
\sum_{\substack{p\in S.\mathrm{image}\,\mathrm{plc}\\p\in \mathrm{Bad}}}\log p\,e_b(p)
\le
\sum_{p\in \mathrm{Bad}}\log p\,e_b(p),
$$

because the filtered image is a subset of `Bad` and each term is nonnegative. The good part is bounded by applying $h_E=\texttt{ErrSumGoodExact}$ to the finite set

$$
(S.\mathrm{image}\,\mathrm{plc})\cap\{p:p\notin \mathrm{Bad}\}.
$$

This set consists of primes, since `RamBasic` implies $\mathrm{plc}(w)$ is prime for each $w$. The hypotheses of `ErrSumGoodExact` are precisely the nonnegativity assumptions and the `DepthSums` hypothesis already available. The resulting good-part bound is

$$
2\left(A_1\log Y+k_wC_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04A_2}{X_2}+(\log 4)Y\right).
$$

Combining the bad and good bounds with the preceding inequalities yields the desired `OnSumExact` inequality.

## D4. `Formalism.EigenvalueLevelCeiling.local_sum_exact`

The theorem has no explicit hypotheses and concludes

$$
\texttt{OnSumExact}.
$$

The proof is an immediate application of D3 `onSumExact_of` with the three inputs:
- `place_sum`, which establishes `PlaceSum`;
- `ramified_basic_bound`, which establishes `RamBasic`;
- D2 `error_sum_good_places_exact`, which establishes `ErrSumGoodExact`.

Thus `onSumExact_of place_sum ramified_basic_bound error_sum_good_places_exact` proves `OnSumExact`.

## D5. `Formalism.EigenvalueLevelCeiling.absorb_local_conditions_exact`

The theorem has no explicit hypotheses and concludes the proposition

$$
\texttt{AbsorbOnExact}
$$

from the reference material.

The proof introduces all real variables and hypotheses appearing in `AbsorbOnExact`. It first invokes the private auxiliary theorem `lead_exact`, whose statement is `LeadExact`. Applied to the relevant variables $C,L,f,m,b,k,w_s,S_e,Y,X_2$, `lead_exact` gives

$$
\begin{aligned}
&2\Bigl(C(\log k\cdot m\cdot w_s+f k S_e)\log Y
+C k w_s(C/k)+C(mb)\\
&\qquad+\frac{2.04(C k w_s)}{X_2}+(\log 4)Y\Bigr)\\
&\le 4C L\log k\cdot m\cdot w_s+(4C^2+17C)(fmb).
\end{aligned}
$$

The private proof of `lead_exact` uses the numerical bound $\log 4<1.3863$, obtained from `Real.log_two_lt_d9` and $\log 4=2\log 2$, together with elementary monotonicity estimates.

After applying `lead_exact`, the proof records the nonnegativities $C\ge0$, $L\ge0$, $f\ge0$, $m\ge0$, $fmb\ge0$, and derives $x_e\ge1$ and $x_eL\ge1$ from $1\le L\le x_e$. The remaining terms are bounded by elementary inequalities:

$$
\log k\,(CL(mw_s))\le L\,(CL(mw_s)),
$$

$$
CL^2(mw_s)\le CL^2(m(2fb)),
$$

$$
C(fmb)L^2\le C(fmb)(x_eL),
$$

$$
(4C^2+17C)(fmb)\le (4C^2+17C)(fmb)(x_eL),
$$

and, using the hypothesis $\mathrm{bad}\le C_b(fmbL)$,

$$
\mathrm{bad}\le C_b(fmbL)\le C_b(fmbL)x_e,
$$

as well as

$$
12(fmb)\le 12(fmb)(x_eL).
$$

Combining these estimates with the `lead_exact` inequality yields

$$
\begin{aligned}
&2\Bigl(C(\log k\cdot m\cdot w_s+f k S_e)\log Y
+C k w_s(C/k)+C(mb)\\
&\qquad+\frac{2.04(C k w_s)}{X_2}+(\log 4)Y\Bigr)
+\mathrm{bad}+12(fmb)\\
&\le (4C^2+25C+C_b+12)\,x_e\,(fmbL),
\end{aligned}
$$

which is precisely the conclusion `AbsorbOnExact`.
