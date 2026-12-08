---
module: "src/Formalism/SizeWindowBrackets/ChainSlopeWindows/WeightedMeanLemmaNeedsDegree.lean"
declarations: ["Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_mono'", "Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_const'", "Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_add'", "Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_sub", "Formalism.LFunctionChainParameters.WeightedMeanLemmas.weighted_mean_lemma_ge", "Formalism.LFunctionChainParameters.WeightedMeanLemmas.weighted_mean_claimU"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "034e0a62f8c3a83d2040729e6583b0be2c9318f255abd7580c0ccf777f586c2e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.LFunctionChainParameters.WeightedMeanLemmas` and opens `Finset`. All declarations are theorems; none is marked noncomputable. Scalars are real numbers.

There is a section `Means` with an implicit type variable $\iota : \mathrm{Type}^*$ and an implicit typeclass assumption `[Fintype ι]`. Thus $\iota$ may lie in any universe, not specifically in `Type`. Theorems D1–D4 are stated inside this section. D1 and D2 additionally assume `[Nonempty ι]`. Theorems D5 and D6 are stated after the section and take the type $\iota : \mathrm{Type}^*$ explicitly, with implicit instances `[Fintype ι]` and `[Nonempty ι]`.

The reference definitions `wmean`, `umax`, `sF`, `uF`, `rhsU`, `Slopes2`, `Slopes2ge`, `LemmaU`, and `LemmaUge` are used with their reference meanings. Finite sums are over `Finset.univ`.

## D1. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_mono'`

Let $\iota$ be a type with a `Fintype` instance and a `Nonempty` instance. The type $\iota$ and the functions $d,X,Y:\iota\to\mathbb R$ are implicit parameters. For explicit hypotheses

$$
hd : \forall u,\ 0<d(u), \qquad hXY : \forall u,\ X(u)\le Y(u),
$$

the theorem concludes

$$
\operatorname{wmean}(d,X)\le \operatorname{wmean}(d,Y).
$$

Proof: unfold `wmean`. First show

$$
0<\sum_u d(u)
$$

using `Finset.sum_pos`, positivity of each $d(u)$, and `Finset.univ_nonempty`. Then prove the numerator inequality

$$
\sum_u d(u)X(u)\le \sum_u d(u)Y(u)
$$

by `Finset.sum_le_sum`: for each $u$, multiply $X(u)\le Y(u)$ by the nonnegative factor $d(u)$. Finally divide both sides by the nonnegative sum $\sum_u d(u)$, using `div_le_div_of_nonneg_right`.

## D2. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_const'`

Let $\iota$ have `Fintype` and `Nonempty` instances. The function $d:\iota\to\mathbb R$ is an implicit parameter. For an explicit hypothesis

$$
hd : \forall u,\ 0<d(u)
$$

and an explicit real number $c$, the theorem concludes

$$
\operatorname{wmean}(d, u\mapsto c)=c.
$$

Proof: unfold `wmean` and again obtain

$$
0<\sum_u d(u)
$$

from `Finset.sum_pos`, `hd`, and `Finset.univ_nonempty`. Rewrite the numerator as

$$
\sum_u d(u)c = \left(\sum_u d(u)\right)c
$$

using `Finset.sum_mul`. Then cancel the nonzero factor $\sum_u d(u)$, using `mul_div_cancel_left₀` with the nonzero condition from the positive sum.

## D3. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_add'`

Let $\iota$ have a `Fintype` instance. The functions $d,X,Y:\iota\to\mathbb R$ are explicit parameters. The theorem states

$$
\operatorname{wmean}\bigl(d, u\mapsto X(u)+Y(u)\bigr)
  =
  \operatorname{wmean}(d,X)+\operatorname{wmean}(d,Y).
$$

Proof: unfold `wmean`. Rewrite the right-hand side using

$$
\frac{a}{s}+\frac{b}{s}=\frac{a+b}{s}
$$

and then combine the two finite sums by `Finset.sum_add_distrib`. The pointwise identity

$$
d(u)(X(u)+Y(u))=d(u)X(u)+d(u)Y(u)
$$

then identifies the numerators. No positivity or nonemptiness assumption is needed.

## D4. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean_sub`

Let $\iota$ have a `Fintype` instance. The functions $d,X,Y:\iota\to\mathbb R$ are explicit parameters. The theorem states

$$
\operatorname{wmean}\bigl(d, u\mapsto X(u)-Y(u)\bigr)
  =
  \operatorname{wmean}(d,X)-\operatorname{wmean}(d,Y).
$$

Proof: unfold `wmean`. Rewrite the right-hand side using

$$
\frac{a}{s}-\frac{b}{s}=\frac{a-b}{s}
$$

and combine the finite sums by `Finset.sum_sub_distrib`. The pointwise identity

$$
d(u)(X(u)-Y(u))=d(u)X(u)-d(u)Y(u)
$$

then identifies the numerators. No positivity or nonemptiness assumption is needed.

## D5. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.weighted_mean_lemma_ge`

For every type $\iota : \mathrm{Type}^*$ with `Fintype` and `Nonempty` instances, the theorem proves

$$
\operatorname{LemmaUge}(\iota).
$$

Explicitly, it asserts the following. For all functions

$$
d,\ muMaxN,\ muN,\ muMaxM,\ muM,\ h,\ dr,\ BE:\iota\to\mathbb R
$$

and all $Sg0:\mathbb R$, if

1. $\forall u,\ 0<d(u)$;
2. $\forall u,\ 0\le dr(u)$;
3. $\operatorname{Slopes2ge}(muMaxN,muN,muMaxM,muM,dr,BE,Sg0)$,

then

$$
\operatorname{uF}(d,muMaxN,muN,h)
  \le
  \operatorname{rhsU}(d,muMaxM,muM,h,dr,BE).
$$

Here `Slopes2ge` is the conjunction

$$
\forall u,\quad muMaxN(u)\le muMaxM(u)+(Sg0-dr(u))
$$

and

$$
\forall u,\quad muM(u)+(Sg0-dr(u))-BE(u)\le muN(u).
$$

Proof: write the two components of the `Slopes2ge` hypothesis as $hmax$ and $hmu$. The proof establishes two inequalities.

First, it proves

$$
\operatorname{wmean}\bigl(d,u\mapsto muM(u)-h(u)\bigr)+Sg0
  -\operatorname{wmean}\bigl(d,u\mapsto dr(u)+BE(u)\bigr)
  \le
  sF(d,muN,h).
$$

To do this, use D4 to rewrite

$$
\operatorname{wmean}\Bigl(d,u\mapsto
    (muM(u)-h(u)+Sg0)-(dr(u)+BE(u))\Bigr)
$$

as

$$
\operatorname{wmean}\bigl(d,u\mapsto muM(u)-h(u)\bigr)+Sg0
  -\operatorname{wmean}\bigl(d,u\mapsto dr(u)+BE(u)\bigr),
$$

using D3 for the addition of the constant $Sg0$ and D2 to evaluate the weighted mean of the constant function $Sg0$. Then apply D1 with the pointwise inequality obtained from $hmu(u)$ by subtracting $h(u)$:

$$
(muM(u)-h(u)+Sg0)-(dr(u)+BE(u))
  \le
  muN(u)-h(u).
$$

Finally unfold `sF`.

Second, it proves

$$
\operatorname{umax}\bigl(u\mapsto muMaxN(u)-h(u)\bigr)
  \le
  \operatorname{umax}\bigl(u\mapsto muMaxM(u)-h(u)\bigr)+Sg0.
$$

For this, unfold `umax` and apply `Finset.sup'_le`. For each $u$, $hmax(u)$ gives

$$
muMaxN(u)\le muMaxM(u)+(Sg0-dr(u)).
$$

Since $0\le dr(u)$, we have $Sg0-dr(u)\le Sg0$, hence

$$
muMaxN(u)-h(u)\le muMaxM(u)+Sg0-h(u).
$$

Also $muMaxM(u)-h(u)$ is at most the supremum of $u\mapsto muMaxM(u)-h(u)$, by `Finset.le_sup'`. Combining these bounds gives the desired supremum inequality.

Finally, unfold `uF` and `rhsU` and combine the two displayed inequalities by linear arithmetic.

## D6. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.weighted_mean_claimU`

For every type $\iota : \mathrm{Type}^*$ with `Fintype` and `Nonempty` instances, the theorem proves

$$
\operatorname{LemmaU}(\iota).
$$

Explicitly, for all functions

$$
d,\ muMaxN,\ muN,\ muMaxM,\ muM,\ h,\ dr,\ BE:\iota\to\mathbb R
$$

and all $Sg0:\mathbb R$, if

1. $\forall u,\ 0<d(u)$;
2. $\forall u,\ 0\le dr(u)$;
3. $\operatorname{Slopes2}(muMaxN,muN,muMaxM,muM,dr,BE,Sg0)$,

then

$$
\operatorname{uF}(d,muMaxN,muN,h)
  \le
  \operatorname{rhsU}(d,muMaxM,muM,h,dr,BE).
$$

Here `Slopes2` consists of the inequality

$$
\forall u,\quad muMaxN(u)\le muMaxM(u)+(Sg0-dr(u))
$$

and the equality

$$
\forall u,\quad muN(u)=muM(u)+(Sg0-dr(u))-BE(u).
$$

Proof: introduce the functions and hypotheses. From the `Slopes2` hypothesis, keep the first component unchanged. For the second component, use the given equality $muN(u)=muM(u)+(Sg0-dr(u))-BE(u)$ to obtain the inequality

$$
muM(u)+(Sg0-dr(u))-BE(u)\le muN(u)
$$

by symmetry of equality. This constructs the required `Slopes2ge` hypothesis. Then apply D5, `weighted_mean_lemma_ge`, to the same arguments and assumptions.
