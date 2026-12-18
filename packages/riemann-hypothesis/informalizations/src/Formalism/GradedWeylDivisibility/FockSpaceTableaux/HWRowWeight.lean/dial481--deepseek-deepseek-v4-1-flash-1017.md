---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/HWRowWeight.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the highest-weight vector row-weight theorem: for every commutative ring, every pair of natural numbers \(r,n\) with \(n\le r\), and every antitone sequence \(\nu\) of length \(n\), the highest-weight polynomial \(H_{R,r,n,\nu}\) is weighted homogeneous under the row weighting, with weight equal to the row weight vector of \(\nu\). The central idea is to extend \(\nu\) by zero, express the row weight vector as a telescoping sum of successive differences of that extension, and then match those differences with powers of known homogeneous row-minor polynomials.

Throughout, for \(n\in\mathbb N\) we regard an element of \(\{0,\ldots,n-1\}\) as an index in the natural order. A sequence \(\nu:\{0,\ldots,n-1\}\to\mathbb N\) is antitone if \(i\le j\) implies \(\nu(j)\le\nu(i)\).

<!-- lean: Formalism.GradedWeylDivisibility.hwrowExtNu -->
**Definition 1 (Zero extension).** For \(n\in\mathbb N\) and \(\nu:\{0,\ldots,n-1\}\to\mathbb N\), define \(\tilde\nu:\mathbb N\to\mathbb N\) by
\[
\tilde\nu_i=
\begin{cases}
\nu(i), & i<n,\\
0, & i\ge n.
\end{cases}
\]
Thus \(\tilde\nu\) is the extension of \(\nu\) by zero beyond its original length.

<!-- lean: Formalism.GradedWeylDivisibility.extNu_anti -->
**Lemma 2 (Antitonicity of the zero extension).** If \(\nu\) is antitone, then \(\tilde\nu\) is antitone on \(\mathbb N\): whenever \(i\le j\), one has \(\tilde\nu_j\le\tilde\nu_i\).

**Proof.** Fix \(i\le j\). If \(j<n\), then also \(i<n\), and the inequality is exactly the antitonicity of \(\nu\). If \(j\ge n\), then \(\tilde\nu_j=0\), so \(\tilde\nu_j\le\tilde\nu_i\) is immediate because values lie in \(\mathbb N\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.sum_range_tsub_from -->
**Lemma 3 (Telescoping from a lower cutoff).** Let \(g:\mathbb N\to\mathbb N\) be antitone. For all \(p,M\in\mathbb N\),
\[
\sum_{i=0}^{M-1}
\begin{cases}
g(i)-g(i+1), & p\le i,\\
0, & p>i,
\end{cases}
=
\begin{cases}
g(p)-g(M), & p<M,\\
0, & p\ge M.
\end{cases}
\]
Here subtraction is natural subtraction; since \(g\) is antitone, each displayed difference is the usual nonnegative difference.

**Proof.** Induct on \(M\). The case \(M=0\) is the empty sum. For the step from \(M\) to \(M+1\), add the new term for \(i=M\). If \(p<M\), the induction hypothesis gives \(g(p)-g(M)\), and the new term is \(g(M)-g(M+1)\); since \(g(M+1)\le g(M)\le g(p)\), these add to \(g(p)-g(M+1)\). If \(p=M\), the old sum is \(0\) and the new term is \(g(M)-g(M+1)\), which is the required value for cutoff \(p<M+1\). If \(p>M\), both the old formula and the new term vanish, while \(p<M+1\) is false. \(\square\)

We now state the main theorem. Let \(R[x_{a,j} : 0\le a<r,\ 0\le j<n]\) be the polynomial ring in \(r n\) variables over a commutative ring \(R\), and let \(W_{r,n}\) denote the row weight map assigning to each variable \(x_{a,j}\) the \(a\)-th standard basis vector \(e_a\in\mathbb N^r\). A polynomial \(f\in R[x_{a,j}]\) is weighted homogeneous under \(W_{r,n}\) with weight \(w\in\mathbb N^r\) if every monomial \(x^m\) occurring with nonzero coefficient in \(f\) satisfies \(\sum_{a,j} m_{a,j} e_a = w\) (that is, total degree \(w_a\) in the variables of row \(a\) for each \(a\)). For an antitone \(\nu\) of length \(n\), let \(\rho_r(\nu)\in\mathbb N^r\) be its row weight vector, namely the zero extension of \(\nu\) to \(r\) coordinates:
\[
\rho_r(\nu)_a=\tilde\nu_a,\qquad a=0,\ldots,r-1.
\]
For \(k\le r\) and \(k\le n\), let \(P_{R,k}=\det(x_{p,q})_{0\le p,q<k}\) denote the leading principal \(k\times k\) minor over \(R\). The row-minor homogeneity input used below says that whenever \(1\le k\le r\) and \(1\le k\le n\), the polynomial \(P_{R,k}\) is weighted homogeneous under \(W_{r,n}\) with weight \(\mathbf 1_k\), where
\[
(\mathbf 1_k)_a=
\begin{cases}
1, & a<k,\\
0, & a\ge k.
\end{cases}
\]
For \(0\le s<n\), put \(\eta_s=\tilde\nu_{s+1}\). Define the highest-weight polynomial \(H_{R,r,n,\nu}\) by
\[
H_{R,r,n,\nu}
=
\prod_{s=0}^{n-1} P_{R,s+1}^{\,\nu_s-\eta_s}.
\]
Antitonicity of \(\nu\) ensures that \(\eta_s\le\nu_s\), so the exponents are the usual differences.

<!-- lean: Formalism.GradedWeylDivisibility.highestWeightVectorRowWeight -->
**Theorem 4 (Highest-weight vector has row weight).** For every commutative ring \(R\), every \(r,n\in\mathbb N\) with \(n\le r\), and every antitone \(\nu:\{0,\ldots,n-1\}\to\mathbb N\), the highest-weight polynomial \(H_{R,r,n,\nu}\) is weighted homogeneous under the row weight map \(W_{r,n}\) with weight \(\rho_r(\nu)\). Equivalently, the row-weight homogeneity assertion holds for all such data.

**Proof.** Fix \(R,r,n,\nu\) with \(n\le r\) and \(\nu\) antitone. Let \(\tilde\nu\) be the zero extension of \(\nu\). By Lemma 2, \(\tilde\nu\) is antitone. Set \(\eta_s=\tilde\nu_{s+1}\) for \(0\le s<n\). We first prove the row-weight identity
\[
\rho_r(\nu)
=
\sum_{s=0}^{n-1} (\nu_s-\eta_s)\,\mathbf 1_{s+1}.
\]
Fix a coordinate \(a\in\{0,\ldots,r-1\}\). Since \(\mathbf 1_{s+1}\) is \(1\) exactly when \(a<s+1\), equivalently \(a\le s\), the \(a\)-th coordinate of the right-hand side is
\[
\sum_{s=0}^{n-1}
\begin{cases}
\tilde\nu_s-\tilde\nu_{s+1}, & a\le s,\\
0, & a>s.
\end{cases}
\]
Applying Lemma 3 to \(g=\tilde\nu\), lower cutoff \(p=a\), and upper bound \(M=n\), this sum equals \(\tilde\nu_a-\tilde\nu_n\) when \(a<n\), and \(0\) when \(a\ge n\). Since \(\tilde\nu_n=0\), it equals \(\tilde\nu_a\) when \(a<n\), and \(0\) when \(a\ge n\). This is precisely \(\rho_r(\nu)_a\). Thus the row-weight identity holds.

Next, for each \(s=0,\ldots,n-1\), we have \(s<n\) and \(n\le r\), so \(1\le s+1\le r\) and \(1\le s+1\le n\). Hence the row-minor homogeneity input applies to \(P_{R,s+1}\), giving that \(P_{R,s+1}\) is weighted homogeneous with weight \(\mathbf 1_{s+1}\). The elementary power rule for weighted homogeneous polynomials says that if a polynomial has weight \(w\), then its \(k\)-th power has weight \(k w\); here \(k=\nu_s-\eta_s\). Therefore \(P_{R,s+1}^{\,\nu_s-\eta_s}\) has weight \((\nu_s-\eta_s)\mathbf 1_{s+1}\). The finite product rule for weighted homogeneous polynomials says that the weight of a product is the sum of the weights of its factors. Consequently \(H_{R,r,n,\nu}\) has weight
\[
\sum_{s=0}^{n-1} (\nu_s-\eta_s)\mathbf 1_{s+1},
\]
which by the row-weight identity is \(\rho_r(\nu)\). Thus \(H_{R,r,n,\nu}\) is weighted homogeneous with weight \(\rho_r(\nu)\), as required. \(\square\)
