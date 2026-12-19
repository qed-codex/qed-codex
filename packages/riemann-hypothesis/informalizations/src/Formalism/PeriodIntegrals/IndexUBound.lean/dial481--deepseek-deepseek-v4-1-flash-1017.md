---
module: "src/Formalism/PeriodIntegrals/IndexUBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module records a single named proposition, the index upper bound. It is not proved here; the declaration only states the proposition. The bound controls, from below, the product of the factors $g(v)^i-1$ by $(1-y)$ times the product of powers of the values $g(v)$, with the loss factor $1-y$ governed by the reciprocal sum $\sum_{v\in S}1/(g(v)-1)$.

<!-- lean: PI.IndexUBound.IndexUBound -->
**Definition 1 (Index upper bound proposition).** For every set $\iota$, every finite subset $S\subseteq\iota$, every function $g:\iota\to\mathbb N$, every natural number $r$, and every real number $y$, if

1. $g(v)\ge 2$ for every $v\in S$, and
2. $\displaystyle \sum_{v\in S}\frac{1}{g(v)-1}\le y$,

then

$$
(1-y)\prod_{v\in S} g(v)^{r(r-1)/2}
\le
\prod_{v\in S}\prod_{\substack{i\in\mathbb N\\1\le i<r}}\bigl(g(v)^i-1\bigr),
$$

where all arithmetic is interpreted in $\mathbb R$ after identifying natural numbers with real numbers, and the exponent $r(r-1)/2$ is the natural number $\binom r2$.
