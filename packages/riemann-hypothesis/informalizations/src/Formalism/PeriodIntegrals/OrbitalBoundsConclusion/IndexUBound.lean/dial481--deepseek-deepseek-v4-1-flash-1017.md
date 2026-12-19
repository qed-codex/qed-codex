---
module: "src/Formalism/PeriodIntegrals/OrbitalBoundsConclusion/IndexUBound.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves an elementary lower bound for finite products of the form \(\prod_{v\in S}\prod_{1\le i<r}(g(v)^i-1)\). The central idea is to factor each term \(g(v)^i-1\) as \(g(v)^i(1-g(v)^{-i})\), extract the total power \(g(v)^{r(r-1)/2}\), and then compare the remaining product with \(1-y\) using the hypothesis that \(y\) dominates \(\sum_{v\in S}1/(g(v)-1)\).

<!-- lean: product_lowerBound -->
**Theorem 1 (Lower bound for products over index values).** Let \(S\) be a finite set, let \(g\) be a natural-valued function on its elements, let \(r\) be a natural number, and let \(y\) be a real number. Suppose that \(g(v)\ge 2\) for every \(v\in S\), and that
\[
\sum_{v\in S}\frac{1}{g(v)-1}\le y.
\]
Then, interpreting \(g(v)\) as a real number and with the inner product over \(1\le i<r\) empty when \(r\le 1\),
\[
(1-y)\prod_{v\in S}g(v)^{r(r-1)/2}
\le
\prod_{v\in S}\prod_{1\le i<r}\bigl(g(v)^i-1\bigr).
\]
The exponent \(r(r-1)/2\) is the natural number \(\sum_{1\le i<r}i\).

Proof. Fix data satisfying the hypotheses. For each \(v\in S\), put
\[
Q_v=\prod_{1\le i<r}\bigl(1-g(v)^{-i}\bigr),
\qquad
a_v=\frac{1}{g(v)-1}.
\]
Because \(g(v)\ge 2\), we have \(g(v)>0\), \(0\le a_v\le 1\), and each factor \(1-g(v)^{-i}\) lies in \((0,1)\). The finite product estimate gives
\[
1-a_v\le Q_v\le 1.
\]
Indeed, \(Q_v\ge 1-\sum_{1\le i<r}g(v)^{-i}\), and
\[
\sum_{1\le i<r}g(v)^{-i}\le \sum_{i=1}^{\infty}g(v)^{-i}
=\frac{1}{g(v)-1}=a_v.
\]

Applying the elementary inequality
\[
\prod_{v\in S}(1-a_v)\ge 1-\sum_{v\in S}a_v
\]
for numbers \(0\le a_v\le 1\), and using \(1-a_v\le Q_v\), we obtain
\[
1-\sum_{v\in S}a_v
\le \prod_{v\in S}Q_v.
\]
The hypothesis \(\sum_{v\in S}a_v\le y\) therefore yields
\[
1-y\le \prod_{v\in S}Q_v.
\]

For each \(v\in S\), the identity \(g(v)^i-1=g(v)^i(1-g(v)^{-i})\) for \(i\ge 1\) gives
\[
\prod_{1\le i<r}\bigl(g(v)^i-1\bigr)
=
g(v)^{\sum_{1\le i<r}i}\,Q_v
=
g(v)^{r(r-1)/2}Q_v.
\]
Multiplying the inequality \(1-y\le\prod_{v\in S}Q_v\) by the nonnegative number
\[
P=\prod_{v\in S}g(v)^{r(r-1)/2}
\]
preserves the inequality. Hence
\[
(1-y)P
\le
P\prod_{v\in S}Q_v
=
\prod_{v\in S}\prod_{1\le i<r}\bigl(g(v)^i-1\bigr),
\]
which is the desired conclusion. \(\square\)
