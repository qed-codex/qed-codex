---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/HalfSumRootsStandard.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves two elementary counting estimates for a finite ordered set with a two-coloring, a half-sum identity relating the two color imbalances, a squared-norm expansion for root vectors, an eigenvalue identity, and a spectral-gap estimate. The central idea is to split the index set according to order and color, express the resulting counts as simple differences, and combine them with the elementary expansion of the squared Euclidean norm under adding a root vector \(e_a-e_b\). The main named results are the standard half-sum identity, the eigenvalue identity, and the unitary spectral gap.

**Notation and standing objects.** Let \(I_n=\{0,1,\ldots,n-1\}\), ordered as usual. In arithmetic formulas, \(n\) is identified with its image in \(\mathbb R\), and an index \(a\in I_n\) is also identified with its numerical value. Let \(\varepsilon:I_n\to\{\text{two colors}\}\) be a coloring. For \(a\in I_n\), define
\[
\nu_\varepsilon(a)=\frac{\#\{b\in I_n:a<b,\ \varepsilon(b)\ne\varepsilon(a)\}
-\#\{b\in I_n:b<a,\ \varepsilon(b)\ne\varepsilon(a)\}}{2},
\]
\[
\chi_\varepsilon(a)=\frac{\#\{b\in I_n:a<b,\ \varepsilon(b)=\varepsilon(a)\}
-\#\{b\in I_n:b<a,\ \varepsilon(b)=\varepsilon(a)\}}{2},
\]
where cardinalities are regarded as real numbers in the fractions. We also write \(\nu_\varepsilon\) and \(\chi_\varepsilon\) for the corresponding functions on \(I_n\). For \(u:I_n\to\mathbb R\), set
\[
Q(u)=\sum_{i\in I_n} u_i^2.
\]
For \(a\in I_n\), let \(e_a\) be the unit vector at \(a\), and for \(a,b\in I_n\) put \(R_{a,b}=e_a-e_b\). All vector operations are pointwise.

<!-- lean: Formalism.REAL.rho_card_le -->
**Lemma 1 (Counting bound).** For every \(n\) and every subset \(P\subseteq I_n\), the cardinality of \(P\), regarded as a real number, is at most \(n\).

*Proof.* Since \(P\subseteq I_n\) and \(I_n\) has \(n\) elements, \(\#P\le n\). Casting this inequality to \(\mathbb R\) preserves it. \(\square\)

<!-- lean: Formalism.REAL.rho_rhoN_bound -->
**Lemma 2 (Imbalance bound).** For every coloring \(\varepsilon\) and every \(a\in I_n\),
\[
-\frac n2\le \nu_\varepsilon(a)\le \frac n2.
\]

*Proof.* Let
\[
D_+=\#\{b\in I_n:a<b,\ \varepsilon(b)\ne\varepsilon(a)\},\qquad
D_-=\#\{b\in I_n:b<a,\ \varepsilon(b)\ne\varepsilon(a)\}.
\]
Then \(\nu_\varepsilon(a)=(D_+-D_-)/2\). By Lemma 1, \(D_+\le n\) and \(D_-\le n\), and both \(D_+\) and \(D_-\) are nonnegative. Hence
\[
D_+-D_-\ge -D_-\ge -n,\qquad D_+-D_-\le D_+\le n.
\]
Dividing by \(2\) gives the claimed two-sided bound. \(\square\)

<!-- lean: Formalism.REAL.half_sum_roots_standard -->
**Theorem 3 (Standard half-sum identity).** For every \(n\), every coloring \(\varepsilon\), and every \(a\in I_n\),
\[
\chi_\varepsilon(a)+\nu_\varepsilon(a)=\frac{n-1}{2}-a.
\]

*Proof.* Let
\[
E_+=\#\{b\in I_n:a<b,\ \varepsilon(b)=\varepsilon(a)\},\qquad
E_-=\#\{b\in I_n:b<a,\ \varepsilon(b)=\varepsilon(a)\},
\]
and let \(D_+,D_-\) be the different-color counts from Lemma 2. Then
\[
\chi_\varepsilon(a)=\frac{E_+-E_-}{2},\qquad
\nu_\varepsilon(a)=\frac{D_+-D_-}{2}.
\]
For each \(b\) with \(a<b\), exactly one of \(\varepsilon(b)=\varepsilon(a)\) and \(\varepsilon(b)\ne\varepsilon(a)\) holds, so
\[
E_++D_+=\#\{b\in I_n:a<b\}.
\]
Similarly,
\[
E_-+D_-=\#\{b\in I_n:b<a\}.
\]
In \(I_n\), the number of indices above \(a\) is \(n-1-a\), and the number of indices below \(a\) is \(a\). Therefore
\[
\chi_\varepsilon(a)+\nu_\varepsilon(a)
=\frac{(n-1-a)-a}{2}
=\frac{n-1}{2}-a.
\]
This proves the identity. \(\square\)

<!-- lean: Formalism.REAL.rho_nsq_root -->
**Lemma 4 (Effect of a root on squared norm).** Let \(x:I_n\to\mathbb R\), and let \(a,b\in I_n\) be distinct. Then
\[
Q(x+R_{a,b})=Q(x)+2(x_a-x_b)+2.
\]

*Proof.* Since \(R_{a,b}=e_a-e_b\), the \(a\)-th coordinate of \(x+R_{a,b}\) is \(x_a+1\), the \(b\)-th coordinate is \(x_b-1\), and all other coordinates are unchanged. The distinctness \(a\ne b\) ensures these are two different coordinates. Hence
\[
Q(x+R_{a,b})
=\sum_{i\ne a,b} x_i^2+(x_a+1)^2+(x_b-1)^2
=Q(x)+2x_a+1-2x_b+1,
\]
which is \(Q(x)+2(x_a-x_b)+2\). \(\square\)

<!-- lean: Formalism.REAL.omega_eigenvalue_holds -->
**Theorem 5 (Eigenvalue identity).** Let \(\lambda:I_n\to\mathbb R\), let \(\varepsilon\) be a coloring, and let \(a,b\in I_n\) be distinct. Then
\[
\frac{
\bigl(Q(((\lambda+\nu_\varepsilon-\chi_\varepsilon)+R_{a,b})+\chi_\varepsilon)-Q(\chi_\varepsilon)-n\bigr)
-\bigl(Q((\lambda+\nu_\varepsilon-\chi_\varepsilon)+\chi_\varepsilon)-Q(\chi_\varepsilon)\bigr)
}{2}
=
\bigl((\lambda_a+\nu_\varepsilon(a))-(\lambda_b+\nu_\varepsilon(b))+1\bigr)-\frac n2.
\]

*Proof.* Put \(Y=\lambda+\nu_\varepsilon\). Since \(-\chi_\varepsilon+\chi_\varepsilon=0\) pointwise,
\[
((\lambda+\nu_\varepsilon-\chi_\varepsilon)+R_{a,b})+\chi_\varepsilon=Y+R_{a,b},
\]
and
\[
(\lambda+\nu_\varepsilon-\chi_\varepsilon)+\chi_\varepsilon=Y.
\]
By Lemma 4 applied to \(Y\), using \(a\ne b\),
\[
Q(Y+R_{a,b})=Q(Y)+2(Y_a-Y_b)+2.
\]
Substituting this into the numerator gives
\[
\bigl(Q(Y)+2(Y_a-Y_b)+2-Q(\chi_\varepsilon)-n\bigr)
-\bigl(Q(Y)-Q(\chi_\varepsilon)\bigr)
=2(Y_a-Y_b)+2-n.
\]
Dividing by \(2\) yields
\[
Y_a-Y_b+1-\frac n2.
\]
Finally \(Y_a-Y_b=(\lambda_a+\nu_\varepsilon(a))-(\lambda_b+\nu_\varepsilon(b))\), which is the right-hand side. \(\square\)

<!-- lean: Formalism.REAL.unitary_spectral_gap -->
**Theorem 6 (Unitary spectral gap).** Let \(\lambda:I_n\to\mathbb R\), let \(\varepsilon\) be a coloring, let \(g\in\mathbb R\), and let \(a,b\in I_n\). If \(a<b\), \(\varepsilon(a)\ne\varepsilon(b)\), and \(g\le\lambda_a-\lambda_b\), then
\[
g-2n\le \bigl((\lambda_a+\nu_\varepsilon(a))-(\lambda_b+\nu_\varepsilon(b))+1\bigr)-\frac n2.
\]

*Proof.* By Lemma 2,
\[
\nu_\varepsilon(a)\ge -\frac n2,\qquad \nu_\varepsilon(b)\le \frac n2,
\]
so \(\nu_\varepsilon(a)-\nu_\varepsilon(b)\ge -n\). The hypothesis \(g\le\lambda_a-\lambda_b\) gives \(\lambda_a-\lambda_b\ge g\). Therefore
\[
(\lambda_a+\nu_\varepsilon(a))-(\lambda_b+\nu_\varepsilon(b))+1-\frac n2
=(\lambda_a-\lambda_b)+(\nu_\varepsilon(a)-\nu_\varepsilon(b))+1-\frac n2
\ge g-n+1-\frac n2.
\]
Thus the right-hand side is at least \(g+1-\frac{3n}{2}\). Since \(n\ge0\), we have \(1+\frac n2\ge0\), and hence
\[
g+1-\frac{3n}{2}
=g-2n+\left(1+\frac n2\right)
\ge g-2n.
\]
This proves the claimed lower bound. \(\square\)
