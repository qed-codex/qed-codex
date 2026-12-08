---
module: "src/Formalism/SizeWindowBrackets/RealSlopeBoundsSplit.lean"
declarations: ["Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean", "Formalism.LFunctionChainParameters.WeightedMeanLemmas.sF", "Formalism.LFunctionChainParameters.WeightedMeanLemmas.Slopes2", "Formalism.LFunctionChainParameters.WeightedMeanLemmas.Slopes2ge"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bd225667fa39cd09c597780a21c4ef0a0adfce2102ccfc68c19873969d0f4270", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 9, "verified": 4, "wrong": 0}
---

# Setting

The module lives in the namespace `Formalism.LFunctionChainParameters.WeightedMeanLemmas`, opens `Finset`, and all declarations are in a `noncomputable` section. Thus every declaration is noncomputable.

Throughout, $\mathbb R$ denotes the real numbers. An arbitrary index type $\iota$ is universe-polymorphic unless it is fixed to be `Unit` or `Bool`; no declaration requires an arbitrary index type to lie specifically in `Type`. Finite sums are taken over the whole finite index type via `Finset.univ`. The notation $\operatorname{wmean}$ denotes a weighted mean with denominator the sum of weights; no nonzero-denominator assumption is included in the definition itself. For a finite nonempty index type, $\operatorname{umax}$ denotes the maximum of a real-valued function over all indices. The absolute value is the usual real absolute value.

The declarations named `LemmaU`, `LemmaUge`, `LemmaUNeedsDr`, `LemmaUSharp`, `RealSlopeBounds`, and `RealSlopeBoundsSplit` are definitions of propositions, not theorems with proofs. No proofs are part of this module.

## D1. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.wmean`

For an implicit universe-polymorphic type $\iota$ with an implicit finite-type instance, and explicit functions $d:\iota\to\mathbb R$ and $X:\iota\to\mathbb R$, define

$$
\operatorname{wmean}(d,X)
=
\frac{\sum_{u:\iota} d(u)X(u)}{\sum_{u:\iota} d(u)}.
$$

There is no nonempty assumption on $\iota$, and no assumption that $\sum_u d(u)\neq 0$. The result is a real number.

## D2. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.umax`

For an implicit universe-polymorphic type $\iota$ with implicit finite-type and nonempty instances, and an explicit function $X:\iota\to\mathbb R$, define

$$
\operatorname{umax}(X)
=
\max_{u:\iota} X(u),
$$

the maximum value of $X$ over the finite nonempty index type. The result is a real number.

## D3. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.sF`

For an implicit universe-polymorphic type $\iota$ with an implicit finite-type instance, and explicit functions $d,\mu_N,h:\iota\to\mathbb R$, define

$$
\operatorname{sF}(d,\mu_N,h)
=
\operatorname{wmean}\bigl(d,\;u\mapsto \mu_N(u)-h(u)\bigr).
$$

Thus it is the weighted mean of the pointwise differences $\mu_N(u)-h(u)$. No nonempty assumption on $\iota$ is required.

## D4. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.uF`

For an implicit universe-polymorphic type $\iota$ with implicit finite-type and nonempty instances, and explicit functions $d,\mu_{\max N},\mu_N,h:\iota\to\mathbb R$, define

$$
\operatorname{uF}(d,\mu_{\max N},\mu_N,h)
=
\operatorname{umax}\bigl(u\mapsto \mu_{\max N}(u)-h(u)\bigr)
-
\operatorname{sF}(d,\mu_N,h).
$$

Equivalently,

$$
\operatorname{uF}(d,\mu_{\max N},\mu_N,h)
=
\max_{u:\iota}\bigl(\mu_{\max N}(u)-h(u)\bigr)
-
\operatorname{wmean}\bigl(d,\;u\mapsto \mu_N(u)-h(u)\bigr).
$$

## D5. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.Slopes2`

For an implicit universe-polymorphic type $\iota$, with no finite-type or nonempty assumption, and explicit functions

$$
\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,dr,BE:\iota\to\mathbb R
$$

and an explicit real number $Sg0$, the proposition $\operatorname{Slopes2}(\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,dr,BE,Sg0)$ is the conjunction

$$
\bigl(\forall u:\iota,\;
\mu_{\max N}(u)\le \mu_{\max M}(u)+(Sg0-dr(u))\bigr)
$$

and

$$
\bigl(\forall u:\iota,\;
\mu_N(u)=\mu_M(u)+(Sg0-dr(u))-BE(u)\bigr).
$$

The second condition is an equality.

## D6. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.Slopes2ge`

For an implicit universe-polymorphic type $\iota$, with no finite-type or nonempty assumption, and explicit functions

$$
\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,dr,BE:\iota\to\mathbb R
$$

and an explicit real number $Sg0$, the proposition $\operatorname{Slopes2ge}(\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,dr,BE,Sg0)$ is the conjunction

$$
\bigl(\forall u:\iota,\;
\mu_{\max N}(u)\le \mu_{\max M}(u)+(Sg0-dr(u))\bigr)
$$

and

$$
\bigl(\forall u:\iota,\;
\mu_M(u)+(Sg0-dr(u))-BE(u)\le \mu_N(u)\bigr).
$$

Thus the first inequality is the same as in `Slopes2`, while the second condition is the reverse inequality rather than an equality.

## D7. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.rhsU`

For an implicit universe-polymorphic type $\iota$ with implicit finite-type and nonempty instances, and explicit functions

$$
d,\mu_{\max M},\mu_M,h,dr,BE:\iota\to\mathbb R,
$$

define

$$
\begin{aligned}
\operatorname{rhsU}(d,\mu_{\max M},\mu_M,h,dr,BE)
&=
\operatorname{umax}\bigl(u\mapsto \mu_{\max M}(u)-h(u)\bigr)\\
&\quad
-
\operatorname{wmean}\bigl(d,\;u\mapsto \mu_M(u)-h(u)\bigr)\\
&\quad
+
\operatorname{wmean}\bigl(d,\;u\mapsto dr(u)+BE(u)\bigr).
\end{aligned}
$$

The result is a real number. No positivity assumptions are included in this definition.

## D8. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.LemmaU`

For an explicit universe-polymorphic type $\iota$ with implicit finite-type and nonempty instances, `LemmaU ι` is the proposition:

For every choice of functions

$$
d,\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,h,dr,BE:\iota\to\mathbb R
$$

and every real number $Sg0$, if

1. $\forall u:\iota,\;0<d(u)$,
2. $\forall u:\iota,\;0\le dr(u)$,
3. $\operatorname{Slopes2}(\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,dr,BE,Sg0)$,

then

$$
\operatorname{uF}(d,\mu_{\max N},\mu_N,h)
\le
\operatorname{rhsU}(d,\mu_{\max M},\mu_M,h,dr,BE).
$$

This is a definition of a proposition; it contains no proof.

## D9. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.LemmaUge`

For an explicit universe-polymorphic type $\iota$ with implicit finite-type and nonempty instances, `LemmaUge ι` is the proposition:

For every choice of functions

$$
d,\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,h,dr,BE:\iota\to\mathbb R
$$

and every real number $Sg0$, if

1. $\forall u:\iota,\;0<d(u)$,
2. $\forall u:\iota,\;0\le dr(u)$,
3. $\operatorname{Slopes2ge}(\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,dr,BE,Sg0)$,

then

$$
\operatorname{uF}(d,\mu_{\max N},\mu_N,h)
\le
\operatorname{rhsU}(d,\mu_{\max M},\mu_M,h,dr,BE).
$$

This is a definition of a proposition; it contains no proof.

## D10. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.LemmaUNeedsDr`

`LemmaUNeedsDr` is the proposition that it is not the case that, for every choice of functions

$$
d,\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,h,dr,BE:\operatorname{Unit}\to\mathbb R
$$

and every real number $Sg0$, if

1. $\forall u:\operatorname{Unit},\;0<d(u)$,
2. $\operatorname{Slopes2}(\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,dr,BE,Sg0)$,

then

$$
\operatorname{uF}(d,\mu_{\max N},\mu_N,h)
\le
\operatorname{rhsU}(d,\mu_{\max M},\mu_M,h,dr,BE).
$$

Thus it is the negation of a universal statement over functions on the one-element type `Unit`. There is no hypothesis that $dr$ is nonnegative. This is a definition of a proposition; it contains no proof.

## D11. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.LemmaUSharp`

`LemmaUSharp` is the proposition asserting the existence of functions

$$
d,\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,h,dr,BE:\operatorname{Bool}\to\mathbb R
$$

and a real number $Sg0$ such that all of the following hold, in order:

1. $\forall u:\operatorname{Bool},\;0<d(u)$;
2. $\forall u:\operatorname{Bool},\;0\le dr(u)$;
3. $\forall u:\operatorname{Bool},\;0<BE(u)$;
4. $\exists u:\operatorname{Bool},\;0<dr(u)$;
5. $\operatorname{Slopes2}(\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,dr,BE,Sg0)$;
6. $\operatorname{uF}(d,\mu_{\max N},\mu_N,h) = \operatorname{rhsU}(d,\mu_{\max M},\mu_M,h,dr,BE)$.

The index type is the two-element type `Bool`. This is a definition of a proposition; it contains no proof.

## D12. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.RealSlopeBounds`

For an explicit universe-polymorphic type $\iota$ with implicit finite-type and nonempty instances, `RealSlopeBounds ι` is the proposition:

For every choice of functions

$$
d,\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,h,dr,BE:\iota\to\mathbb R
$$

and every tuple of real numbers $Sg0,A,A',V$, if

1. $\forall u:\iota,\;0<d(u)$,
2. $\forall u:\iota,\;0\le dr(u)$,
3. $\operatorname{Slopes2ge}(\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,dr,BE,Sg0)$,
4. $\forall u:\iota,\;\mu_{\max M}(u)\le A$,
5. $\forall u:\iota,\;-A'\le \mu_M(u)$,
6. $\forall u,u':\iota,\;|h(u)-h(u')|\le V$,

then

$$
\operatorname{uF}(d,\mu_{\max N},\mu_N,h)
\le
A+A'+V+
\operatorname{wmean}\bigl(d,\;u\mapsto dr(u)+BE(u)\bigr).
$$

There are no additional sign assumptions on $A,A',V$. This is a definition of a proposition; it contains no proof.

## D13. `Formalism.LFunctionChainParameters.WeightedMeanLemmas.RealSlopeBoundsSplit`

For an explicit universe-polymorphic type $\iota$ with implicit finite-type and nonempty instances, `RealSlopeBoundsSplit ι` is the proposition:

For every choice of functions

$$
d,\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,h,dr,BE,l_T:\iota\to\mathbb R
$$

and every tuple of real numbers

$$
Sg0,A,A',sa,V1,Lk,
$$

if

1. $\forall u:\iota,\;0<d(u)$,
2. $\forall u:\iota,\;0\le dr(u)$,
3. $\operatorname{Slopes2ge}(\mu_{\max N},\mu_N,\mu_{\max M},\mu_M,dr,BE,Sg0)$,
4. $\forall u:\iota,\;\mu_{\max M}(u)\le A$,
5. $\forall u:\iota,\;-A'\le \mu_M(u)$,
6. $\forall u,u':\iota,\; |(h(u)+sa\,l_T(u))-(h(u')+sa\,l_T(u'))|\le V1$,
7. $\forall u,u':\iota,\;|l_T(u)-l_T(u')|\le Lk$,

then

$$
\operatorname{uF}(d,\mu_{\max N},\mu_N,h)
\le
A+A'+(V1+|sa|\,Lk)+
\operatorname{wmean}\bigl(d,\;u\mapsto dr(u)+BE(u)\bigr).
$$

There are no additional sign assumptions on $A,A',sa,V1,Lk$. This is a definition of a proposition; it contains no proof.
