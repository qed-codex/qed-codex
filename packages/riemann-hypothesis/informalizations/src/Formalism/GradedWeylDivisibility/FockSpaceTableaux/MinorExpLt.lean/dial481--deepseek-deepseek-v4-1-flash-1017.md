---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/MinorExpLt.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the **minor exponent inequality**. It says that for a strictly increasing placement of \(s\) row indices into \(r\) rows, applying a nonidentity permutation to the placement produces a strictly smaller exponent vector in the column lexicographic order. The central idea is to choose the least index moved by the permutation; that index must move upward, and then the first column-lexicographic difference occurs in the column of that index.

Let
\[
R=\{0,\ldots,r-1\},\qquad C=\{0,\ldots,n-1\},\qquad Q=\{0,\ldots,s-1\}.
\]
For a cell \((a,t)\in R\times C\), let \(e_{(a,t)}\) be the unit exponent vector supported at \((a,t)\). For any map \(\tau:Q\to R\), define
\[
E_\tau=\sum_{q\in Q} e_{(\tau(q),q)},
\]
where \(q\in Q\) is regarded as a column of \(C\) using the hypothesis \(s\le n\).

The column-major order on \(R\times C\) is defined by the index
\[
\kappa(a,t)=a+r t.
\]
Thus \(\kappa\) enumerates the cells column by column: first all rows of column \(0\), then all rows of column \(1\), and so on. For exponent vectors \(u,v:R\times C\to\mathbb N\), write \(u\prec_{\mathrm{col}}v\) if, at the first cell in this column-major enumeration where the coefficients of \(u\) and \(v\) differ, the coefficient of \(u\) is smaller than that of \(v\). Equivalently, after reindexing by \(\kappa\), the coefficient functions are compared lexicographically.

<!-- lean: Formalism.GradedWeylDivisibility.minorExponentLt -->
**Theorem (Minor exponent inequality).** Let \(r,n,s\) be natural numbers, let \(I:Q\to R\) be strictly increasing, let \(s\le n\), and let \(\sigma\) be a permutation of \(Q\). If \(\sigma\) is not the identity, then
\[
E_{I\circ\sigma}\prec_{\mathrm{col}}E_I,
\]
where \(I\circ\sigma\) means: apply \(\sigma\) first, then apply \(I\). Explicitly,
\[
\sum_{q=0}^{s-1} e_{(I(\sigma(q)),q)}
\prec_{\mathrm{col}}
\sum_{q=0}^{s-1} e_{(I(q),q)}.
\]

Proof. Since \(\sigma\) is not the identity, the set
\[
M=\{q\in Q:\sigma(q)\ne q\}
\]
is nonempty. Let \(q_0\) be its least element. Then every \(q<q_0\) is fixed by \(\sigma\).

We first claim that \(q_0<\sigma(q_0)\). If \(\sigma(q_0)<q_0\), then by minimality of \(q_0\),
\[
\sigma(\sigma(q_0))=\sigma(q_0).
\]
Since \(\sigma\) is a permutation, it is injective, so this implies \(\sigma(q_0)=q_0\), contradicting \(q_0\in M\). The alternative \(\sigma(q_0)=q_0\) also contradicts \(q_0\in M\). Hence \(q_0<\sigma(q_0)\). Strict monotonicity of \(I\) now gives
\[
I(q_0)<I(\sigma(q_0)).
\]
This is the point where the strict monotonicity hypothesis on \(I\) is used.

Next, for any map \(\tau:Q\to R\), the coefficient of \(E_\tau\) at a cell \((a,t)\in R\times C\) is
\[
E_\tau(a,t)=
\begin{cases}
1, & t<s\text{ and }\tau(t)=a,\\
0, & \text{otherwise}.
\end{cases}
\]
Here \(t<s\) is interpreted by identifying the natural number \(t\) with the corresponding element of \(Q\); this uses \(s\le n\). The formula holds because the \(q\)-th summand of \(E_\tau\) contributes only to column \(q\).

Consider the cell \((I(q_0),q_0)\). At this cell,
\[
E_{I\circ\sigma}(I(q_0),q_0)=0,
\]
because \(I(\sigma(q_0))\ne I(q_0)\), while
\[
E_I(I(q_0),q_0)=1.
\]

It remains to check that all earlier cells in column-major order have equal coefficients. Let \((a,t)\) satisfy
\[
\kappa(a,t)<\kappa(I(q_0),q_0).
\]
If \(t>q_0\), then
\[
\kappa(a,t)\ge r t\ge r(q_0+1)=r q_0+r>r q_0+I(q_0)=\kappa(I(q_0),q_0),
\]
since \(I(q_0)<r\). Hence \(t\le q_0\). If \(t=q_0\), the inequality gives \(a<I(q_0)\).

If \(t<q_0\), then minimality of \(q_0\) gives \(\sigma(t)=t\). Therefore
\[
E_{I\circ\sigma}(a,t)=1
\iff I(t)=a
\iff E_I(a,t)=1,
\]
so the coefficients agree.

If \(t=q_0\) and \(a<I(q_0)\), then
\[
I(\sigma(q_0))>I(q_0)>a,
\]
so \(E_{I\circ\sigma}(a,q_0)=0\). Also \(I(q_0)\ne a\), so \(E_I(a,q_0)=0\). Thus the coefficients agree here as well.

Therefore the first column-major cell where the two exponent vectors differ is \((I(q_0),q_0)\), and at that cell the coefficient of \(E_{I\circ\sigma}\) is \(0\), while the coefficient of \(E_I\) is \(1\). Hence
\[
E_{I\circ\sigma}\prec_{\mathrm{col}}E_I.
\]
This completes the proof.
