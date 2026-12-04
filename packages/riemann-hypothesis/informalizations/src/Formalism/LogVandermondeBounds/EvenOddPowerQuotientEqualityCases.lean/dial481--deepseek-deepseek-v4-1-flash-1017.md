---
module: "src/Formalism/LogVandermondeBounds/EvenOddPowerQuotientEqualityCases.lean"
declarations: ["Formalism.LogVandermondeBounds.TaylorLogMetric.EvenOddPowerQuotientLowerBound", "Formalism.LogVandermondeBounds.TaylorLogMetric.EvenOddPowerQuotientEqualityCases", "Formalism.LogVandermondeBounds.TaylorLogMetric.LegendreFactorialBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "86ccdf3cfdb6dba0ffef6c22d1ffdcad3ca7b71ae898618ef94d0d5ff9bb9cc3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 2, "verified": 3, "wrong": 4}
---

# Setting

The module is in the namespace `Formalism.LogVandermondeBounds.TaylorLogMetric` and has `open Finset` in force. There are no ambient variables or global assumptions stated once for all declarations; every quantified variable is introduced inside the relevant definition.

The declarations are definitions only. D1–D3 and D8–D9 define propositions. D4–D7 define noncomputable rational-valued coefficient functions; D4–D6 use classical choice to select existential witnesses, and D7 is noncomputable because it calls D6. All arithmetic in D1–D8 is in $\mathbb Q$ unless explicitly stated as natural-number arithmetic; all arithmetic in D9 is in $\mathbb C$. The types $\mathbb N$, $\mathbb Q$, $\mathbb C$, and the matrix types appearing are in `Type`; the proposition-valued definitions have result sort `Prop`.

## D1. `Formalism.LogVandermondeBounds.TaylorLogMetric.EvenOddPowerQuotientLowerBound`

This definition introduces a proposition with no explicit parameters. It states that for all natural numbers $p,i,j$, if $2\le p$, $i\le j$, and $(i,j)\ne(0,0)$, then, in $\mathbb Q$,

$$
(p-2)+\frac{1}{p-1}
\le
\frac{(p^2)^i+p\,(p^2)^j}{p^2-1}-(i+j+1).
$$

Here $p,i,j$ are coerced to $\mathbb Q$ where they occur in rational arithmetic, while the exponents $i,j$ remain natural numbers.

## D2. `Formalism.LogVandermondeBounds.TaylorLogMetric.EvenOddPowerQuotientEqualityCases`

This definition introduces a proposition with no explicit parameters. It states that for every natural number $p$, if $2\le p$, then both of the following rational equalities hold:

$$
\frac{(p^2)^0+p\,(p^2)^1}{p^2-1}-(0+1+1)
=
(p-2)+\frac{1}{p-1},
$$

and

$$
\frac{(p^2)^1+p\,(p^2)^1}{p^2-1}-(1+1+1)
=
(p-2)+\frac{1}{p-1}.
$$

The numbers $0,1$ appearing in the subtracted sums and the exponents are interpreted in the appropriate rational expression; the exponents themselves are natural-number powers.

## D3. `Formalism.LogVandermondeBounds.TaylorLogMetric.LegendreFactorialBound`

This definition introduces a proposition with no explicit parameters. It states that for all natural numbers $p,i$, if $p$ is prime and $1\le i$, then, in $\mathbb N$,

$$
(p-1)\cdot \operatorname{padicValNat}_p(i!)
\le i-1.
$$

Here $i!$ is the factorial of $i$, and $\operatorname{padicValNat}_p(i!)$ is the $p$-adic valuation of $i!$ given by `padicValNat p i.factorial`. The multiplication and subtraction are natural-number operations.

## D4. `Formalism.LogVandermondeBounds.TaylorLogMetric.coefL`

This is a noncomputable definition of a rational-valued function with explicit parameters $p:\mathbb N$ and $a:\mathbb N$:

$$
\operatorname{coefL}(p,a):\mathbb Q.
$$

If there exists a natural number $j$ such that $a=(p^2)^j$, then choose such a $j$ by classical choice and define

$$
\operatorname{coefL}(p,a)=\frac{1}{p^j},
$$

where $p$ in the denominator is regarded as a rational number and the exponent is the chosen natural number $j$. If no such $j$ exists, then $\operatorname{coefL}(p,a)=0$. No assumption on $p$ is imposed.

## D5. `Formalism.LogVandermondeBounds.TaylorLogMetric.coefG`

This is a noncomputable definition of a rational-valued function with explicit parameters $p:\mathbb N$ and $a:\mathbb N$:

$$
\operatorname{coefG}(p,a):\mathbb Q.
$$

If there exists a natural number $j$ such that $a=p\,(p^2)^j$, then choose such a $j$ by classical choice and define

$$
\operatorname{coefG}(p,a)=\frac{1}{p^{j+1}},
$$

with $p$ regarded as a rational number and the exponent $j+1$ natural. If no such $j$ exists, then $\operatorname{coefG}(p,a)=0$. No assumption on $p$ is imposed.

## D6. `Formalism.LogVandermondeBounds.TaylorLogMetric.coefA`

This is a noncomputable definition of a rational-valued function with explicit parameters $p:\mathbb N$, $a:\mathbb N$, and $b:\mathbb N$:

$$
\operatorname{coefA}(p,a,b):\mathbb Q.
$$

If there exist natural numbers $i,j$ such that

$$
i\le j,\qquad a=(p^2)^i,\qquad b=p\,(p^2)^j,
$$

then choose such a pair $(i,j)$ by classical choice. Let $i_0$ be the chosen $i$ and $j_0$ the chosen $j$. Define

$$
\operatorname{coefA}(p,a,b)=\frac{1}{p^{i_0+j_0+1}},
$$

with $p$ regarded as a rational number and the exponent natural. If no such pair $(i,j)$ exists, then $\operatorname{coefA}(p,a,b)=0$. No assumption on $p$ is imposed.

## D7. `Formalism.LogVandermondeBounds.TaylorLogMetric.coefB`

This is a noncomputable definition of a rational-valued function with explicit parameters $p:\mathbb N$, $a:\mathbb N$, and $b:\mathbb N$. It is defined by swapping the second and third arguments of D6:

$$
\operatorname{coefB}(p,a,b)=\operatorname{coefA}(p,b,a).
$$

No further assumptions are imposed.

## D8. `Formalism.LogVandermondeBounds.TaylorLogMetric.LogarithmSeriesIdentities`

This definition introduces a proposition with no explicit parameters. It states that for every natural number $p$, if $p$ is prime, then both of the following hold.

First, for every natural number $a$,

$$
\left(\text{if }p\mid a\text{ then }\operatorname{coefG}\!\left(p,\frac{a}{p}\right)\text{ else }0\right)
=
\operatorname{coefL}(p,a)
-
\left(\text{if }a=1\text{ then }1\text{ else }0\right).
$$

Second, for all natural numbers $a,b$,

$$
\left(\text{if }p\mid a\text{ and }p\mid b
\text{ then }\operatorname{coefA}\!\left(p,\frac{a}{p},\frac{b}{p}\right)
\text{ else }0\right)
=
p\cdot\bigl(\operatorname{coefG}(p,a)\operatorname{coefL}(p,b)-\operatorname{coefB}(p,a,b)\bigr).
$$

Here $a/p$ and $b/p$ are natural-number divisions, divisibility is natural-number divisibility, and the right-hand sides are interpreted in $\mathbb Q$, with $p$ coerced to $\mathbb Q$.

## D9. `Formalism.LogVandermondeBounds.TaylorLogMetric.UnitaryDeterminantPhase`

This definition introduces a proposition with no explicit parameters. It states that for every natural number $n$ and every $n\times n$ complex matrix $\delta$, if $\delta$ belongs to the unitary group of $n\times n$ complex matrices, and if

$$
\det(I-\delta^{-1})\ne 0,
$$

then, in $\mathbb C$,

$$
\frac{\overline{\det(I-\delta^{-1})}}{\det(I-\delta^{-1})}
=
(-1)^n\det(\delta).
$$

Here $I$ is the identity matrix, $\delta^{-1}$ is the matrix inverse, $\det$ is the determinant, and the bar denotes complex conjugation, given by `starRingEnd ℂ`.
