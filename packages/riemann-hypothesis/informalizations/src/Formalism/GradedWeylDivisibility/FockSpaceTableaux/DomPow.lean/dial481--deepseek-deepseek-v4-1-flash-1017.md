---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DomPow.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the dominance power-product theorem: for a nonnegative nonincreasing function on a finite initial segment of the natural numbers, if one exponent function has prefix sums dominated by another and the total exponent sums agree, then the product of the base raised to the dominated exponents is at most the product raised to the dominating exponents. The central idea is to first prove a one-dimensional weighted prefix-dominance inequality by induction, then reduce the finite-index statement to that inequality by extending all finite-index functions to the natural numbers by zero.

<!-- lean: Formalism.GradedWeylDivisibility.antitone_prod_pow_dominance -->
**Lemma 1 (Weighted prefix dominance).** Let \(u:\mathbb N\to\mathbb R\) be nonnegative and nonincreasing: \(u_a\ge 0\) for every \(a\), and \(u_b\le u_a\) whenever \(a\le b\). Let \(p,q:\mathbb N\to\mathbb N\), let \(N\in\mathbb N\), and suppose that for every \(k\le N\),
\[
\sum_{a=0}^{k-1} p_a \le \sum_{a=0}^{k-1} q_a .
\]
Let \(c\in\mathbb R\) satisfy \(c\ge 0\) and \(c\le u_a\) for every \(a<N\). Then
\[
\left(\prod_{a=0}^{N-1} u_a^{p_a}\right)
c^{\,\sum_{a=0}^{N-1} q_a-\sum_{a=0}^{N-1} p_a}
\le
\prod_{a=0}^{N-1} u_a^{q_a}.
\]
The exponent is the nonnegative natural difference; the prefix inequality at \(k=N\) ensures \(\sum p_a\le \sum q_a\).

**Proof.** Induct on \(N\). The case \(N=0\) is immediate because both products are empty and the exponent is \(0\). For the induction step, set
\[
M=\sum_{a=0}^{N-1}p_a,\qquad L=\sum_{a=0}^{N-1}q_a,\qquad
P_p=\prod_{a=0}^{N-1}u_a^{p_a},\qquad P_q=\prod_{a=0}^{N-1}u_a^{q_a}.
\]
The prefix hypotheses for \(k\le N\) give the induction hypothesis. Also \(M\le L\) and \(M+p_N\le L+q_N\). If \(p_N\le q_N\), then
\[
P_p\,u_N^{p_N}c^{L+q_N-(M+p_N)}
=
\bigl(P_p c^{L-M}\bigr)\bigl(u_N^{p_N}c^{q_N-p_N}\bigr).
\]
The first factor is at most \(P_q\) by the induction hypothesis. Since \(0\le c\le u_N\), the second factor is at most
\[
u_N^{p_N}u_N^{q_N-p_N}=u_N^{q_N}.
\]
Multiplying the two inequalities, using nonnegativity of all factors, gives the desired bound.

If instead \(q_N<p_N\), apply the induction hypothesis with lower bound \(u_N\) in place of \(c\). This is legitimate because \(u_N\ge 0\) and, by monotonicity, \(u_N\le u_a\) for every \(a<N\). Hence
\[
P_p u_N^{L-M}\le P_q.
\]
Since \(0\le c\le u_N\),
\[
P_p u_N^{p_N}c^{L+q_N-(M+p_N)}
\le
P_p u_N^{p_N}u_N^{L+q_N-(M+p_N)}.
\]
The prefix inequalities give the exponent identity
\[
p_N+\bigl(L+q_N-(M+p_N)\bigr)=(L-M)+q_N,
\]
so the last expression equals
\[
P_p u_N^{L-M}u_N^{q_N}\le P_q u_N^{q_N}.
\]
This completes the induction. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldiag_domPow_nat -->
**Corollary 2 (Equal total exponent weight).** Let \(u:\mathbb N\to\mathbb R\) be nonnegative and nonincreasing, let \(p,q:\mathbb N\to\mathbb N\), and let \(N\in\mathbb N\). Suppose that for every \(k\le N\),
\[
\sum_{a=0}^{k-1} p_a \le \sum_{a=0}^{k-1} q_a,
\]
and suppose that
\[
\sum_{a=0}^{N-1} p_a = \sum_{a=0}^{N-1} q_a.
\]
Then
\[
\prod_{a=0}^{N-1} u_a^{p_a}\le \prod_{a=0}^{N-1} u_a^{q_a}.
\]

**Proof.** Apply Lemma 1 with \(c=0\). The lower-bound hypothesis \(0\le u_a\) for \(a<N\) is exactly nonnegativity. The total equality makes the exponent \(\sum q_a-\sum p_a\) equal to \(0\), so the extra factor is \(0^0=1\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldiagExt -->
**Definition 3 (Diagonal extension by zero).** Let \(r\in\mathbb N\), let \(I_r=\{0,1,\dots,r-1\}\), let \(\alpha\) be a type with a distinguished zero, and let \(f:I_r\to\alpha\). The diagonal extension \(E_f:\mathbb N\to\alpha\) is defined by
\[
E_f(a)=
\begin{cases}
f(a), & a\in I_r,\\
0, & a\notin I_r.
\end{cases}
\]
In the first case \(a\) is regarded as the element of \(I_r\) determined by \(a<r\).

<!-- lean: Formalism.GradedWeylDivisibility.ldiag_ext_fin -->
**Lemma 4 (Agreement on the finite index set).** For every \(f:I_r\to\alpha\) and every \(a\in I_r\),
\[
E_f(a)=f(a).
\]

**Proof.** Since \(a\in I_r\), the defining condition \(a<r\) holds, so the first branch of Definition 3 applies. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldiag_sum_filter_lt_eq_range -->
**Lemma 5 (Filtered sums as prefix sums).** Let \(f:I_r\to\mathbb N\) and let \(k\le r\). Then
\[
\sum_{\substack{a\in I_r\\ a<k}} f(a)
=
\sum_{a=0}^{k-1} E_f(a).
\]

**Proof.** Both sides enumerate the same values \(f(0),f(1),\dots,f(k-1)\). The hypothesis \(k\le r\) ensures that all these indices belong to \(I_r\), where \(E_f\) agrees with \(f\) by Lemma 4. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldiag_sum_univ_eq_range -->
**Lemma 6 (Total sums as range sums).** For every \(f:I_r\to\mathbb N\),
\[
\sum_{a\in I_r} f(a)=\sum_{a=0}^{r-1} E_f(a).
\]

**Proof.** This is Lemma 5 with \(k=r\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldiag_prod_univ_eq_range -->
**Lemma 7 (Products via diagonal extension).** Let \(v:I_r\to\mathbb R\) and let \(\nu:I_r\to\mathbb N\). Then
\[
\prod_{a\in I_r} v(a)^{\nu(a)}
=
\prod_{a=0}^{r-1} E_v(a)^{E_\nu(a)}.
\]

**Proof.** Rewrite the product over \(I_r\) as a product over the range \(0,\dots,r-1\). On that range, Lemma 4 gives \(E_v(a)=v(a)\) and \(E_\nu(a)=\nu(a)\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.dominancePowerProduct_holds -->
**Theorem 8 (Dominance power-product theorem).** Let \(r\in\mathbb N\), let \(I_r=\{0,1,\dots,r-1\}\), let \(t:I_r\to\mathbb R\), and let \(\mu,\lambda:I_r\to\mathbb N\). Assume:

1. \(t(a)\ge 0\) for every \(a\in I_r\).
2. \(t\) is nonincreasing: if \(a\le b\) in \(I_r\), then \(t(b)\le t(a)\).
3. For every \(k\in\mathbb N\),
\[
\sum_{\substack{a\in I_r\\ a<k}} \mu(a)
\le
\sum_{\substack{a\in I_r\\ a<k}} \lambda(a).
\]
4. The total exponent sums agree:
\[
\sum_{a\in I_r}\mu(a)=\sum_{a\in I_r}\lambda(a).
\]

Then
\[
\prod_{a\in I_r} t(a)^{\mu(a)}
\le
\prod_{a\in I_r} t(a)^{\lambda(a)}.
\]

**Proof.** Extend \(t,\mu,\lambda\) by zero to functions \(E_t,E_\mu,E_\lambda\) on \(\mathbb N\), as in Definition 3. First, \(E_t(a)\ge 0\) for every \(a\): for \(a\in I_r\) this is hypothesis 1, and for \(a\notin I_r\) it is the zero value. Second, \(E_t\) is nonincreasing. Indeed, if \(a\le b\) and \(b\in I_r\), then \(a\in I_r\) and the claim is hypothesis 2. If \(b\notin I_r\), then \(E_t(b)=0\), while \(E_t(a)\ge 0\), so \(E_t(b)\le E_t(a)\). This is where nonnegativity of \(t\) is used.

For every \(k\le r\), Lemma 5 converts the finite filtered sums of \(\mu\) and \(\lambda\) into prefix sums of \(E_\mu\) and \(E_\lambda\). Thus hypothesis 3 gives
\[
\sum_{a=0}^{k-1} E_\mu(a)\le \sum_{a=0}^{k-1} E_\lambda(a)
\]
for every \(k\le r\). Lemma 6 converts the total sums over \(I_r\) into range sums over \(0,\dots,r-1\), so hypothesis 4 gives
\[
\sum_{a=0}^{r-1} E_\mu(a)=\sum_{a=0}^{r-1} E_\lambda(a).
\]
Corollary 2, applied to the nonnegative nonincreasing sequence \(E_t\), the exponent sequences \(E_\mu,E_\lambda\), and \(N=r\), therefore yields
\[
\prod_{a=0}^{r-1} E_t(a)^{E_\mu(a)}
\le
\prod_{a=0}^{r-1} E_t(a)^{E_\lambda(a)}.
\]
Finally, Lemma 7 identifies the left and right sides with the original products over \(I_r\). Hence
\[
\prod_{a\in I_r} t(a)^{\mu(a)}
\le
\prod_{a\in I_r} t(a)^{\lambda(a)}.
\]
This proves the dominance power-product theorem. \(\square\)
