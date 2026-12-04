---
module: "src/Formalism/LogFactorialBounds/LocalFactorSplitDv.lean"
declarations: ["Formalism.LogFactorialBounds.LocalFactorTameDv", "Formalism.LogFactorialBounds.LocalFactorSplitDv", "Formalism.LogFactorialBounds.laguerre", "Formalism.LogFactorialBounds.LaguerreCoeffBound", "Formalism.LogFactorialBounds.PrimeSetLogSum"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f505a3674f1ffb606a007c49873ceefb5cdb69322763c0974244400a6b141bc2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 1, "verified": 5, "wrong": 0}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.LogFactorialBounds`, with `Finset` and `Real` opened. No ambient variables or hypotheses are declared once for all; each declaration below carries its own quantifiers. All listed declarations are definitions, not theorems or instances. The formulas use the previously defined constants `Formalism.LogFactorialBounds.qE` and `Formalism.LogFactorialBounds.blockUpper`; these are not redefined here. In D2 the field type $F$ is an explicit type parameter in `Type`; no other declaration quantifies over a type.

## D1. `Formalism.LogFactorialBounds.LocalFactorTameDv`

This defines the proposition `LocalFactorTameDv`. It states that for every real number $q$, if $1<q$, then for all natural numbers $r,t,j$, if $1\le j$, then for every real number $L$,

$$
\left(
\frac{q^{rjt}\,\mathrm{qE}(q,1,r+jt)}
{\mathrm{qE}(q,1,r)\,\mathrm{qE}(q,1,jt)}
\right)
\left(\mathrm{qE}(q,t+1,r+jt)\right)^{-1}
\left(
\frac{q^{-(jtr)}\,\mathrm{qE}(q,1,r)\,L}
{\left(\mathrm{qE}(q,t+1,jt)\right)^{-1}}
\right)
= L .
$$

Here the exponent $-(jtr)$ is the integer obtained by negating the natural product $j\cdot t\cdot r$, and $\mathrm{qE}$ denotes `Formalism.LogFactorialBounds.qE`. The quantifier order is: $q:\mathbb R$, the hypothesis $1<q$, then $r,t,j:\mathbb N$, the hypothesis $1\le j$, then $L:\mathbb R$.

## D2. `Formalism.LogFactorialBounds.LocalFactorSplitDv`

This defines the proposition `LocalFactorSplitDv`. It states that for every type $F$ in `Type` with a field structure and a finite type structure, for all natural numbers $a,t$, and for every subgroup

$$
J' \le \mathrm{GL}(\mathrm{Fin}\,a,F),
$$

if

$$
q = |F|_{\mathbb R}
$$

is the cardinality of $F$ regarded as a real number, then

$$
\left(
\frac{|\mathrm{GL}(\mathrm{Fin}\,a\oplus \mathrm{Fin}\,t,F)|_{\mathbb R}}
{|\mathrm{blockUpper}(a,t,J')|_{\mathbb R}}
\right)
\left(
|J'|_{\mathbb R}\, q^{-a^2}\, q^{-at}
\right)
=
\mathrm{qE}(q,t+1,a+t).
$$

The cardinalities denoted by vertical bars are the corresponding `Nat.card` values, coerced to real numbers. The term `blockUpper(a,t,J')` is the set of matrices defined by `Formalism.LogFactorialBounds.blockUpper` from the subgroup $J'$ viewed as a set. The exponent $-a^2$ means the integer negative of $a\cdot a$, and $-at$ means the integer negative of $a\cdot t$.

## D3. `Formalism.LogFactorialBounds.laguerre`

This defines a real-valued function `laguerre` of two natural numbers $n,\alpha$ and a real number $x$. Its value is

$$
\operatorname{laguerre}(n,\alpha,x)
=
\sum_{k=0}^{n}
(-1)^k
\binom{n+\alpha}{n-k}
\frac{x^k}{k!},
$$

where the binomial coefficient is regarded as a real number, $k!$ is regarded as a real number, and the sum is over the finite range $k=0,\dots,n$. All three arguments $n,\alpha,x$ are explicit.

## D4. `Formalism.LogFactorialBounds.LaguerreCoeffBound`

This defines the proposition `LaguerreCoeffBound`. It states that for all natural numbers $i,j,D$, if $i\le j$ and $j\le D$, then for every real number $s$, if $0\le s$, then

$$
e^{-s^2/2}
\sqrt{\frac{i!}{j!}}\,
s^{j-i}\,
\left|\operatorname{laguerre}(i,j-i,s^2)\right|
\le
e^{-s^2/2}
\left(2(1+s^2)\right)^D .
$$

Here the factorials and the exponent $j-i$ are natural-number quantities, cast where necessary to real numbers, and $\operatorname{laguerre}$ is `Formalism.LogFactorialBounds.laguerre`. The quantifier order is $i,j,D:\mathbb N$, the hypotheses $i\le j$ and $j\le D$, then $s:\mathbb R$, then the hypothesis $0\le s$.

## D5. `Formalism.LogFactorialBounds.ExpPowAbsorb`

This defines the proposition `ExpPowAbsorb`. It states that for all real numbers $R,P$, if $0<R$ and $0<P$, then

$$
e^{-\pi R} R^P
\le
e^{-(\pi-1)R} P^P .
$$

The powers $R^P$ and $P^P$ are real powers. The quantifier order is $R:\mathbb R$, $P:\mathbb R$, the hypothesis $0<R$, then the hypothesis $0<P$.

## D6. `Formalism.LogFactorialBounds.PrimeSetLogSum`

This defines the proposition `PrimeSetLogSum`. It states that for every natural number $B$, if $2\le B$, then for every finite set $P$ of natural numbers, if every element of $P$ is prime and the cardinality of $P$ is at most $B$, then

$$
\sum_{p\in P}
\frac{\log p}{p-1}
\le
10\log B .
$$

Here $p$ and $B$ are regarded as real numbers inside the logarithms and the denominator $p-1$, and the sum is over the finite set $P$. The quantifier order is $B:\mathbb N$, the hypothesis $2\le B$, then $P:\mathrm{Finset}\,\mathbb N$, the hypothesis that every $p\in P$ is prime, then the hypothesis $|P|\le B$.
