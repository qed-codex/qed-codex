---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/RowNuSum.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves a single finite-sum identity: extending a finite sequence of natural numbers by zeros does not change any initial partial sum. The central idea is to compare both sides with a common truncated sequence, then use the hypothesis that the new length is at least the old length to see that the extra terms are all zero.

<!-- lean: Formalism.GradedWeylDivisibility.rowPartSum -->
**Theorem 1 (Partial sums of a zero-padded sequence).** Let \(r,n\in\mathbb N\), and let \(\nu=(\nu_0,\ldots,\nu_{n-1})\) be a finite sequence of natural numbers. Extend it to a sequence \(\widehat\nu^{(r)}=(\widehat\nu^{(r)}_0,\ldots,\widehat\nu^{(r)}_{r-1})\) by setting \(\widehat\nu^{(r)}_a=\nu_a\) when \(a<n\), and \(\widehat\nu^{(r)}_a=0\) when \(n\le a<r\). If \(n\le r\), then for every \(k\in\mathbb N\),
\[
\sum_{\substack{a\in\mathbb N\\ a<r,\ a<k}}\widehat\nu^{(r)}_a
=
\sum_{\substack{t\in\mathbb N\\ t<n,\ t<k}}\nu_t.
\]

**Proof.** Define an auxiliary sequence \(g:\mathbb N\to\mathbb N\) by
\[
g(i)=
\begin{cases}
\nu_i, & i<k \text{ and } i<n,\\
0, & \text{otherwise}.
\end{cases}
\]
For the left-hand sum, an index \(a<r\) contributes exactly when \(a<k\). Under that condition, \(\widehat\nu^{(r)}_a\) equals \(g(a)\): if \(a<n\), both are \(\nu_a\), while if \(a\ge n\), both are \(0\). Hence the left-hand side equals \(\sum_{i=0}^{r-1}g(i)\).

For the right-hand sum, an index \(t<n\) contributes exactly when \(t<k\), and then its contribution is \(\nu_t=g(t)\). Thus the right-hand side equals \(\sum_{i=0}^{n-1}g(i)\).

It remains to compare these two sums. Since \(n\le r\), the range \(0\le i<n\) is contained in \(0\le i<r\). Moreover, for every \(i\ge n\), the definition of \(g\) gives \(g(i)=0\), independently of \(k\). Therefore the additional terms \(n\le i<r\) in the longer sum are all zero, so
\[
\sum_{i=0}^{n-1}g(i)=\sum_{i=0}^{r-1}g(i).
\]
Both sides of the desired identity are therefore equal to \(\sum_{i=0}^{r-1}g(i)\), which proves the claim. The hypothesis \(n\le r\) is used precisely in this final extension of the summation range; \(k\) enters only through the definition of the common truncation \(g\).
