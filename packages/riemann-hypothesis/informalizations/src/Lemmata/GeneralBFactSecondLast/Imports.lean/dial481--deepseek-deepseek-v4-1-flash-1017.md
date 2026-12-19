---
module: "src/Lemmata/GeneralBFactSecondLast/Imports.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves a single elementary theorem: for an integer \(B\) and integer coefficients \(c_0,\dots,c_{S-1}\), if every coefficient satisfies \(|c_m|<B\) and
\[
c_0+c_1B+\cdots+c_{S-1}B^{S-1}=0,
\]
then all coefficients are zero. Equivalently, under the strict coefficient bound, the powers \(1,B,\dots,B^{S-1}\) have no nontrivial integer linear relation. When \(S>0\), the hypothesis at \(m=0\) forces \(B>0\); when \(S=0\), the assertion is vacuous. The proof proceeds by induction on the number of coefficients, isolating the constant term, using divisibility by \(B\), and then applying the induction hypothesis to the shifted coefficients.

We shall use the elementary fact that if a positive integer \(d\) divides an integer \(a\) and \(|a|<d\), then \(a=0\). Indeed, writing \(a=dq\) gives \(|q|<1\), and since \(q\) is an integer, \(q=0\).

<!-- lean: Bl.general_b_fact_second_last.goal1 -->
**Theorem 1 (Vanishing of bounded integer coefficients in a base expansion).** Let \(B\in\mathbb Z\), let \(S\in\mathbb N\), and let \(c:\{0,\dots,S-1\}\to\mathbb Z\). Suppose that \(|c_m|<B\) for every \(m=0,\dots,S-1\), and that
\[
\sum_{m=0}^{S-1} c_m B^m=0.
\]
Then \(c_m=0\) for every \(m=0,\dots,S-1\).

**Proof.** If \(S=0\), there are no indices \(m\), so the conclusion is vacuous. Now write \(S=n+1\). The hypothesis at \(m=0\) gives \(|c_0|<B\), and since \(|c_0|\ge 0\), it follows that \(B>0\). Decompose the sum as
\[
c_0+\sum_{i=0}^{n-1} c_{i+1}B^{i+1}.
\]
Since \(B^{i+1}=B^iB\), the tail equals \(BT\), where
\[
T=\sum_{i=0}^{n-1} c_{i+1}B^i.
\]
Thus \(c_0+BT=0\), so \(c_0=-BT\), and hence \(B\) divides \(c_0\). Because \(B>0\) and \(|c_0|<B\), the elementary divisibility fact gives \(c_0=0\). The equation then becomes \(BT=0\). Since \(B>0\), we have \(B\ne 0\), so \(T=0\). The shifted coefficients \(d_i=c_{i+1}\) satisfy \(|d_i|<B\) and
\[
\sum_{i=0}^{n-1} d_iB^i=T=0.
\]
By the induction hypothesis applied to the coefficients \(d_i\), we get \(d_i=0\) for all \(i\). Together with \(c_0=0\), this shows that every coefficient \(c_m\) is zero.
