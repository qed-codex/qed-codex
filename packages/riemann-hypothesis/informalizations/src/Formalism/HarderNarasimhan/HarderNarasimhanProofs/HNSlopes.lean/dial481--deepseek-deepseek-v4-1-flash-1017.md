---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/HNSlopes.lean"
declarations: ["Formalism.HN.card_filter_val_lt_alt", "Formalism.HN.sum_ite_val_lt_one", "Formalism.HN.sum_ite_val_lt_sub_mul", "Formalism.HN.sum_ite_val_lt_sub_mul_mono", "Formalism.HN.sum_ite_val_lt_sub_mul_anti", "Formalism.HN.eq_zero_of_abs_le_mul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c8a2d35686ad19bc1392a2cfe926e565ebdad8d80dacafdc7de91551c03b971c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 6, "wrong": 2}
---

# Setting

All declarations are in the namespace `Formalism.HN`. The module opens `Module` and `Submodule` and is a `noncomputable section`. There are no ambient variables or assumptions common to all declarations. The first six theorems concern natural numbers and real numbers. The theorem `Formalism.HN.hnSlopes_of` is universe-polymorphic in three universes $u,v,w$; its hypotheses are the propositions `Formalism.HN.HNStep`, `Formalism.HN.MuChar`, `Formalism.HN.DegSupermod`, and `Formalism.HN.SatBasic` at those universes, and its conclusion is `Formalism.HN.HNSlopes` at those universes. The final theorem `Formalism.HN.polygon_slopes_characterization` has no explicit hypotheses and asserts `Formalism.HN.HNSlopes` for arbitrary universe levels. No type in the module is required to lie specifically in `Type` rather than an arbitrary universe; the universe-polymorphic statements quantify over arbitrary universes.

## D1. `Formalism.HN.card_filter_val_lt_alt`

For natural numbers $n,m$ with $m\le n$, the theorem states

$$
\#\{j:\operatorname{Fin} n \mid (j:\mathbb N)<m\}=m.
$$

Equivalently, among the elements $0,1,\dots,n-1$, exactly $m$ of them are less than $m$.

Proof: The filtered finite set is mapped by the value embedding $j\mapsto (j:\mathbb N)$. Its image is exactly the finite range $\{0,1,\dots,m-1\}$. Indeed, any element in the image is less than $m$, and conversely any $k<m$ satisfies $k<n$ because $m\le n$, so $k$ is an element of `Fin n` satisfying the filter condition. The cardinality of the image is therefore the cardinality of the range $m$, namely $m$. This proves the claim.

## D2. `Formalism.HN.sum_ite_val_lt_one`

For natural numbers $n,m$ with $m\le n$,

$$
\sum_{j:\operatorname{Fin} n}
\begin{cases}
1 & (j:\mathbb N)<m,\\
0 & \text{otherwise}
\end{cases}
= m,
$$

where the sum is a real sum and the right-hand side is the real coercion of the natural number $m$.

Proof: The sum of the indicator function of the condition $(j:\mathbb N)<m$ equals the cardinality of the corresponding filtered set, as a real number. Applying D1 gives the result.

## D3. `Formalism.HN.sum_ite_val_lt_sub_mul`

For natural numbers $n,m$ with $m\le n$, a function $x:\operatorname{Fin} n\to\mathbb R$, and a real number $a$,

$$
\left(\sum_{j:\operatorname{Fin} n}
\begin{cases}
x_j & (j:\mathbb N)<m,\\
0 & \text{otherwise}
\end{cases}\right)-a\,m
=
\sum_{j:\operatorname{Fin} n}
\begin{cases}
x_j-a & (j:\mathbb N)<m,\\
0 & \text{otherwise}.
\end{cases}
$$

Here $m$ on the left is coerced to a real number.

Proof: For each $j$, split on whether $(j:\mathbb N)<m$. In both cases,

$$
\begin{cases}
x_j-a & (j:\mathbb N)<m,\\
0 & \text{otherwise}
\end{cases}
=
\begin{cases}
x_j & (j:\mathbb N)<m,\\
0 & \text{otherwise}
\end{cases}
-
a
\begin{cases}
1 & (j:\mathbb N)<m,\\
0 & \text{otherwise}.
\end{cases}
$$

Summing over $j$, using linearity of finite sums, factoring out $a$, and applying D2 to the sum of indicators gives the stated identity.

## D4. `Formalism.HN.sum_ite_val_lt_sub_mul_mono`

Let $n,m_1,m_2\in\mathbb N$, with $m_1\le m_2$ and $m_2\le n$. Let $x:\operatorname{Fin} n\to\mathbb R$ and $a\in\mathbb R$. Assume that for every $j:\operatorname{Fin} n$,

$$
m_1\le (j:\mathbb N)<m_2 \quad\Longrightarrow\quad a\le x_j.
$$

Then

$$
\left(\sum_{j:\operatorname{Fin} n}
\begin{cases}
x_j & (j:\mathbb N)<m_1,\\
0 & \text{otherwise}
\end{cases}\right)-a\,m_1
\le
\left(\sum_{j:\operatorname{Fin} n}
\begin{cases}
x_j & (j:\mathbb N)<m_2,\\
0 & \text{otherwise}
\end{cases}\right)-a\,m_2.
$$

Here $m_1,m_2$ on the right are coerced to real numbers.

Proof: Rewrite both sides using D3, with $m=m_1$ and $m=m_2$. It remains to compare the sums term by term. For a fixed $j$:

- If $(j:\mathbb N)<m_1$, then both indicator conditions hold, and the summands are equal.
- If $m_1\le (j:\mathbb N)<m_2$, the left summand is $0$ and the right summand is $x_j-a$. The hypothesis gives $a\le x_j$, hence $0\le x_j-a$.
- If $(j:\mathbb N)\ge m_2$, both summands are $0$.

Thus every summand on the left is at most the corresponding summand on the right. Summing gives the inequality.

## D5. `Formalism.HN.sum_ite_val_lt_sub_mul_anti`

Let $n,m_1,m_2\in\mathbb N$, with $m_1\le m_2$ and $m_2\le n$. Let $x:\operatorname{Fin} n\to\mathbb R$ and $a\in\mathbb R$. Assume that for every $j:\operatorname{Fin} n$,

$$
m_1\le (j:\mathbb N)<m_2 \quad\Longrightarrow\quad x_j\le a.
$$

Then

$$
\left(\sum_{j:\operatorname{Fin} n}
\begin{cases}
x_j & (j:\mathbb N)<m_2,\\
0 & \text{otherwise}
\end{cases}\right)-a\,m_2
\le
\left(\sum_{j:\operatorname{Fin} n}
\begin{cases}
x_j & (j:\mathbb N)<m_1,\\
0 & \text{otherwise}
\end{cases}\right)-a\,m_1.
$$

Again $m_1,m_2$ on the right are coerced to real numbers.

Proof: Rewrite both sides using D3. Compare summands term by term. If $(j:\mathbb N)<m_1$, both conditions hold and the summands are equal. If $m_1\le (j:\mathbb N)<m_2$, the left summand is $x_j-a$ and the right summand is $0$; the hypothesis $x_j\le a$ gives $x_j-a\le0$. If $(j:\mathbb N)\ge m_2$, both summands are $0$. Summing gives the inequality.

## D6. `Formalism.HN.eq_zero_of_abs_le_mul`

Let $a\in\mathbb R$ and $n\in\mathbb N$. Suppose that for every real $t>0$,

$$
|a|\le t\,n,
$$

where $n$ is coerced to a real number. Then $a=0$.

Proof: Suppose $a\ne0$. Then $|a|>0$. Choose

$$
t=\frac{|a|}{2(n+1)}>0.
$$

Then $t\cdot 2(n+1)=|a|$. Since $n<2(n+1)$, we have

$$
t\,n<t\cdot 2(n+1)=|a|.
$$

But the hypothesis gives $|a|\le t\,n$, a contradiction. Hence $a=0$.

## D7. `Formalism.HN.hnSlopes_of`

For any universes $u,v,w$, the theorem has four explicit hypotheses:
1. `Formalism.HN.HNStep.{u,v,w}`;
2. `Formalism.HN.MuChar.{u,v,w}`;
3. `Formalism.HN.DegSupermod.{u,v,w}`;
4. `Formalism.HN.SatBasic.{u,v,w}`.

Its conclusion is `Formalism.HN.HNSlopes.{u,v,w}`. Thus, from the four structural propositions `HNStep`, `MuChar`, `DegSupermod`, and `SatBasic`, the theorem derives the five-part slope-list characterization `HNSlopes`.

Proof outline:

Fix a ring $R$, an additive group $V$ with an $R$-module structure, a finite-dimensional real inner-product space $E$, an additive map $\rho:V\to E$, a submodule $L\le V$, and a hypothesis `IsLat ρ L`. Write $r(N)=\operatorname{rk}_\rho(N)$ and $d(N)=\operatorname{deg}_\rho(N)$. Write $H_\theta$ for `hnStep ρ L θ`, $s_j$ for `slopeList ρ L j`, and $P(k)$ for `hnPoly ρ L k`.

From `SatBasic`, the proof extracts:
- every submodule $N\le L$ satisfies `IsLat ρ N`;
- rank is monotone on submodules of $L$, and equal rank implies monotonicity of degree;
- among submodules of $L$, a saturated submodule is determined by its rank;
- for $N\le L$, $r(N)=0$ iff $N=\bot$;
- $d(\bot)=0$.

From `HNStep`, it obtains the defining properties of the submodules $H_\theta$: each is saturated in $L$; if $H_\theta\ne\bot$, then $\theta\le\mu_{\min}(H_\theta)$; any nonzero $N\le L$ with $\theta\le\mu_{\min}(N)$ lies in $H_\theta$; and if $H_\theta<N\le L$, then

$$
d(N)-d(H_\theta)<\theta\,(r(N)-r(H_\theta)).
$$

The proof then establishes the basic monotonicity of $H_\theta$: $H_\theta\le L$, and $\theta\le\theta'$ implies $H_{\theta'}\le H_\theta$, hence $r(H_{\theta'})\le r(H_\theta)$. It also shows $r(H_\theta)\le r(L)$, and the bottom and nonzero consequences needed later.

For each natural number $j$, consider the set

$$
S_j=\{\theta\in\mathbb R\mid j<r(H_\theta)\}.
$$

Using `MuChar`, the proof shows $S_j$ is bounded above by `muMax ρ L`. It then proves the key threshold equivalence: for every $j:\operatorname{Fin}(r(L))$ and every $\theta\in\mathbb R$,

$$
(j:\mathbb N)<r(H_\theta)
\quad\Longleftrightarrow\quad
\theta\le s_j.
$$

The forward direction is by definition of $s_j$ as a supremum. The reverse direction uses a plateau argument: at the supremum of $S_j$, the rank function $r(H_\theta)$ has already increased past $j$. This uses the saturation equality from `SatBasic` and the maximality property in `HNStep`.

From this equivalence, the proof derives that the sequence $s_j$ is antitone: if $i\le j$, then $s_j\le s_i$. It also obtains the cardinality identity

$$
\#\{j:\operatorname{Fin}(r(L))\mid \theta\le s_j\}=r(H_\theta)
$$

by applying D1 with $n=r(L)$ and $m=r(H_\theta)$, after rewriting the filter condition using the threshold equivalence.

Next, the proof establishes the polynomial formula

$$
d(H_\theta)=P(r(H_\theta)).
$$

This is proved by strong induction on $c=r(H_\theta)$. If $c=0$, then $H_\theta=\bot$, and both sides are $0$. If $c>0$, set $j=c-1$ and $t=s_j$. One shows $\theta\le t$, $r(H_t)=c$, and $H_\theta=H_t$ using the saturation equality. For arbitrary $\varepsilon>0$, the proof compares $H_t$ with $H_{t+\varepsilon}$. It uses the strict inequality from `HNStep` at $t+\varepsilon$, the lower bound from `MuChar` at $t$, and the sum-comparison lemmas D4 and D5 to compare the polynomial sums $P(r(H_t))$ and $P(r(H_{t+\varepsilon}))$. This yields, for every $\varepsilon>0$,

$$
|d(H_\theta)-P(c)|\le \varepsilon\,r(L).
$$

D6 then forces $d(H_\theta)-P(c)=0$, giving the polynomial formula.

The proof then shows that some $H_\theta$ equals $L$: if $L=\bot$, take $\theta=0$; otherwise take $\theta=\mu_{\min}(L)$ and use the maximality property in `HNStep`. Applying the polynomial formula at such a $\theta$ gives

$$
\sum_{j:\operatorname{Fin}(r(L))} s_j=d(L).
$$

Finally, the proof establishes the majorization inequality

$$
d(N)\le P(r(N))
$$

for every $N\le L$. If $r(N)=0$, then $N=\bot$ and both sides are $0$. Otherwise, let $t=s_{r(N)-1}$. The proof uses `DegSupermod` to compare $N$ with $H_t$, obtaining an inequality involving degrees and ranks. It then uses D5 to compare $P(r(H_t))$ and $P(r(N))$, and combines these inequalities to get $d(N)\le P(r(N))$.

Combining the antitone property, the cardinality identity, the sum identity, the majorization inequality, and the polynomial formula gives exactly `HNSlopes`. The only earlier declarations of this module used directly in the proof are D1, D4, D5, and D6; D4 and D5 themselves depend on D2 and D3.

## D8. `Formalism.HN.polygon_slopes_characterization`

For arbitrary universe levels $u,v,w$, the theorem asserts `Formalism.HN.HNSlopes.{u,v,w}`. It has no explicit hypotheses.

Proof: The proof applies D7, `Formalism.HN.hnSlopes_of`. Its first input, an instance of `HNStep`, is obtained by applying `Formalism.HN.hnStep_of` to the six reference results
`Formalism.HN.degree_supermodular`,
`Formalism.HN.slope_characterization`,
`Formalism.HN.maximal_slope_ratio`,
`Formalism.HN.finite_supremum_slopes`,
`Formalism.HN.real_saturation_property`, and
`Formalism.HN.saturation_basic_properties`.
The remaining three inputs to D7 are then
`Formalism.HN.slope_characterization` as `MuChar`,
`Formalism.HN.degree_supermodular` as `DegSupermod`, and
`Formalism.HN.saturation_basic_properties` as `SatBasic`.
Applying D7 to these four inputs yields `Formalism.HN.HNSlopes`.
