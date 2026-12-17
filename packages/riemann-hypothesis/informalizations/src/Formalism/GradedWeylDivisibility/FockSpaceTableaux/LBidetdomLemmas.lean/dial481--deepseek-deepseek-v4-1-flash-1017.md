---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LBidetdomLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops elementary row statistics on exponent vectors and uses them to analyze supports of initial minors. The main result is that if an exponent vector occurs in the support of an initial minor, then every truncated row sum is at most the minimum of the truncation point and the minor size, and the total row sum equals the minor size. The proof rests on two general product-support lemmas for additive functions and on the fact that a single variable has support contained in one basis exponent vector. A separate combinatorial identity expresses a sum of truncated shape entries as a sum of shape degrees.

## Product-support lemmas

Let \(C\) be a commutative semiring, let \(V\) be a set of variables, and let \(\Phi\) be a function from finitely supported exponent vectors on \(V\) to \(\mathbb N\) satisfying \(\Phi(0)=0\) and \(\Phi(a+b)=\Phi(a)+\Phi(b)\) for all exponent vectors \(a,b\). For a polynomial \(g\), write \(\operatorname{supp}(g)\) for the set of exponent vectors whose coefficient in \(g\) is nonzero.

<!-- lean: Formalism.GradedWeylDivisibility.support_prod_le_of_additive -->
**Lemma 1 (Subadditive bound for supports of finite products).** Let \(J\) be a finite set, let \(g_j\) be a polynomial for each \(j\in J\), and let \(\beta_j\in\mathbb N\). Suppose that for every \(j\in J\) and every exponent vector \(m\in\operatorname{supp}(g_j)\), one has \(\Phi(m)\le \beta_j\). Then for every exponent vector \(m\in\operatorname{supp}\bigl(\prod_{j\in J}g_j\bigr)\),
\[
\Phi(m)\le \sum_{j\in J}\beta_j.
\]

**Proof.** Induct on \(J\). For the empty product, the polynomial is \(1\); the only possible exponent vector in its support is \(0\), and \(\Phi(0)=0\) by hypothesis. For the insertion step, write the product as \(g_{j_0}\) times the product over the remaining indices. If \(m\) lies in the support of this product, then the standard support property of multiplication gives a decomposition \(m=a+c\), where \(a\) lies in the support of \(g_{j_0}\) and \(c\) lies in the support of the remaining product. By additivity, \(\Phi(m)=\Phi(a)+\Phi(c)\). The bound for \(a\) is the hypothesis for \(j_0\); the bound for \(c\) is the induction hypothesis applied to the remaining indices. Adding gives the claim. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.support_prod_eq_of_additive -->
**Lemma 2 (Exact additive value on supports of finite products).** Let \(J\) be a finite set, let \(g_j\) be a polynomial for each \(j\in J\), and let \(\beta_j\in\mathbb N\). Suppose that for every \(j\in J\) and every exponent vector \(m\in\operatorname{supp}(g_j)\), one has \(\Phi(m)=\beta_j\). Then for every exponent vector \(m\in\operatorname{supp}\bigl(\prod_{j\in J}g_j\bigr)\),
\[
\Phi(m)=\sum_{j\in J}\beta_j.
\]

**Proof.** The argument is the same induction as in Lemma 1. The empty product again has only the zero exponent vector in its support, and \(\Phi(0)=0\). In the insertion step, write \(m=a+c\) with \(a\) in the support of the inserted factor and \(c\) in the support of the remaining product. Additivity gives \(\Phi(m)=\Phi(a)+\Phi(c)\); the inserted factor contributes \(\beta_{j_0}\) by hypothesis, and the remaining product contributes the corresponding sum by induction. \(\square\)

## Row statistics on exponent vectors

Fix natural numbers \(r,n\). Let \(m\) be a finitely supported exponent vector on \(\mathrm{Fin}(r)\times\mathrm{Fin}(n)\). For a row index \(a\in\mathrm{Fin}(r)\), define the row sum
\[
d_a(m)=\sum_{u\in\mathrm{Fin}(n)} m(a,u).
\]
Here \(\operatorname{val}(a)\) denotes the natural number represented by \(a\), so \(\operatorname{val}(a)\in\{0,\dots,r-1\}\).

<!-- lean: Formalism.GradedWeylDivisibility.rowDeg_add -->
**Lemma 3.** For all exponent vectors \(m,m'\) and every row \(a\),
\[
d_a(m+m')=d_a(m)+d_a(m').
\]

**Proof.** Pointwise addition of exponent vectors gives \((m+m')(a,u)=m(a,u)+m'(a,u)\). Summing over \(u\in\mathrm{Fin}(n)\) and splitting the sum gives the identity. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.rowDeg_zero -->
**Lemma 4.** For every row \(a\), \(d_a(0)=0\).

**Proof.** Every coefficient of the zero exponent vector is zero, so the finite sum is zero. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.rowDeg_single -->
**Lemma 5.** For row indices \(e,a\in\mathrm{Fin}(r)\) and a column \(u\in\mathrm{Fin}(n)\), let \(\delta_{e,u}\) be the standard basis exponent vector with coefficient \(1\) at \((e,u)\) and \(0\) elsewhere. Then
\[
d_a(\delta_{e,u})=
\begin{cases}
1,& e=a,\\
0,& e\neq a.
\end{cases}
\]

**Proof.** The sum defining \(d_a(\delta_{e,u})\) ranges over columns \(u'\). The only nonzero term occurs when \(a=e\) and \(u'=u\). Thus the sum is \(1\) exactly when \(e=a\), and is \(0\) otherwise. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.rowPart -->
**Definition 6 (Truncated row part).** For \(\kappa\in\mathbb N\) and an exponent vector \(m\), define
\[
P_\kappa(m)=\sum_{\substack{a\in\mathrm{Fin}(r)\\\operatorname{val}(a)<\kappa}} d_a(m).
\]
This is the part of the total row degree supported in rows whose index is less than \(\kappa\).

<!-- lean: Formalism.GradedWeylDivisibility.rowPart_zero -->
**Lemma 7.** For every \(\kappa\in\mathbb N\), \(P_\kappa(0)=0\).

**Proof.** This follows from Lemma 4 and the fact that a finite sum of zeros is zero. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.rowPart_add -->
**Lemma 8.** For every \(\kappa\in\mathbb N\) and all exponent vectors \(m,m'\),
\[
P_\kappa(m+m')=P_\kappa(m)+P_\kappa(m').
\]

**Proof.** Apply Lemma 3 to each row in the filtered sum and then split the finite sum. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.rowPart_single -->
**Lemma 9.** For every \(\kappa\in\mathbb N\), \(e\in\mathrm{Fin}(r)\), and \(u\in\mathrm{Fin}(n)\),
\[
P_\kappa(\delta_{e,u})=
\begin{cases}
1,& \operatorname{val}(e)<\kappa,\\
0,& \operatorname{val}(e)\ge \kappa.
\end{cases}
\]

**Proof.** Sum the values from Lemma 5 over all rows \(a\) with \(\operatorname{val}(a)<\kappa\). The sum is \(1\) precisely when \(e\) itself belongs to that filtered set, i.e. precisely when \(\operatorname{val}(e)<\kappa\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.rowTot -->
**Definition 10 (Total row degree).** For an exponent vector \(m\), define
\[
\mathcal T(m)=\sum_{a\in\mathrm{Fin}(r)} d_a(m).
\]
This is the sum of all row sums, equivalently the total degree of the exponent vector.

<!-- lean: Formalism.GradedWeylDivisibility.rowTot_zero -->
**Lemma 11.** \(\mathcal T(0)=0\).

**Proof.** This follows from Lemma 4 and the finite sum of zeros. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.rowTot_add -->
**Lemma 12.** For all exponent vectors \(m,m'\),
\[
\mathcal T(m+m')=\mathcal T(m)+\mathcal T(m').
\]

**Proof.** Apply Lemma 3 to each row and split the finite sum. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.rowTot_single -->
**Lemma 13.** For \(e\in\mathrm{Fin}(r)\) and \(u\in\mathrm{Fin}(n)\),
\[
\mathcal T(\delta_{e,u})=1.
\]

**Proof.** Sum the values from Lemma 5 over all rows \(a\). Exactly one row, namely \(a=e\), contributes \(1\). \(\square\)

## Single-variable supports

<!-- lean: Formalism.GradedWeylDivisibility.support_X_subset' -->
**Lemma 14.** Let \(C\) be a commutative semiring, let \(v\) be a variable, and let \(X_v\) be the corresponding variable polynomial. Then
\[
\operatorname{supp}(X_v)\subseteq\{\delta_v\},
\]
where \(\delta_v\) is the basis exponent vector with coefficient \(1\) at \(v\) and \(0\) elsewhere.

**Proof.** The polynomial \(X_v\) is the monomial with exponent vector \(\delta_v\) and coefficient \(1\). Hence all coefficients at exponent vectors different from \(\delta_v\) are zero. The coefficient at \(\delta_v\) may be zero in the zero ring, but the support is still contained in the singleton. \(\square\)

## Initial minors and their supports

Let \(C\) be a commutative ring. For natural numbers \(r,n,s\), a map \(I:\mathrm{Fin}(s)\to\mathrm{Fin}(r)\), and a proof \(\eta:s\le n\), define the initial minor \(\mathcal M_{I,\eta}\) to be the determinant of the \(s\times s\) matrix whose \((p,w)\)-entry is
\[
A_{p,w}=X_{(I(p),\operatorname{castLE}_\eta(w))},
\]
where \(\operatorname{castLE}_\eta(w)\in\mathrm{Fin}(n)\) is the element corresponding to \(w\in\mathrm{Fin}(s)\) under the inequality \(s\le n\). Expanding the determinant gives
\[
\mathcal M_{I,\eta}
=
\sum_{\pi\in\mathfrak S_s}
\operatorname{sgn}(\pi)\prod_{i\in\mathrm{Fin}(s)}
X_{(I(\pi(i)),\operatorname{castLE}_\eta(i))}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.initMinor_term_support -->
**Lemma 15 (Support of a determinant term).** Let \(C\) be a commutative ring, let \(r,n,s\) be natural numbers, let \(I:\mathrm{Fin}(s)\to\mathrm{Fin}(r)\), let \(\eta:s\le n\), and let \(\pi\) be a permutation of \(\mathrm{Fin}(s)\). If an exponent vector \(m\) lies in the support of
\[
\prod_{i\in\mathrm{Fin}(s)}
X_{(I(\pi(i)),\operatorname{castLE}_\eta(i))},
\]
then for every \(\kappa\in\mathbb N\),
\[
P_\kappa(m)=\#\{p\in\mathrm{Fin}(s):\operatorname{val}(I(p))<\kappa\},
\]
and
\[
\mathcal T(m)=s.
\]

**Proof.** By Lemma 14, every exponent vector in the support of a single factor \(X_{(I(\pi(i)),\operatorname{castLE}_\eta(i))}\) is exactly the basis vector \(\delta_{(I(\pi(i)),\operatorname{castLE}_\eta(i))}\). Apply Lemma 2 with the additive function \(\Phi=P_\kappa\). Its zero value is Lemma 7, its additivity is Lemma 8, and on each factor its value is the indicator of \(\operatorname{val}(I(\pi(i)))<\kappa\) by Lemma 9. Hence
\[
P_\kappa(m)=\sum_{i\in\mathrm{Fin}(s)}
\mathbf 1_{\operatorname{val}(I(\pi(i)))<\kappa}.
\]
Because \(\pi\) is a permutation of \(\mathrm{Fin}(s)\), reindexing this sum gives
\[
P_\kappa(m)=\sum_{p\in\mathrm{Fin}(s)}
\mathbf 1_{\operatorname{val}(I(p))<\kappa},
\]
which is the stated cardinality.

Similarly, apply Lemma 2 with the additive function \(\Phi=\mathcal T\). Its zero value is Lemma 11, its additivity is Lemma 12, and on each factor its value is \(1\) by Lemma 13. Therefore
\[
\mathcal T(m)=\sum_{i\in\mathrm{Fin}(s)}1=s.
\]
The inequality \(\eta:s\le n\) is used to regard each column index \(i\in\mathrm{Fin}(s)\) as an element of \(\mathrm{Fin}(n)\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.initMinor_support -->
**Theorem 16 (Support bounds for initial minors).** Let \(C\) be a commutative ring, let \(r,n,s\) be natural numbers, let \(I:\mathrm{Fin}(s)\to\mathrm{Fin}(r)\), and let \(\eta:s\le n\). If an exponent vector \(m\) lies in the support of the initial minor \(\mathcal M_{I,\eta}\), then for every \(\kappa\in\mathbb N\),
\[
P_\kappa(m)\le \min(\kappa,s),
\]
and
\[
\mathcal T(m)=s.
\]

**Proof.** First suppose that \(I\) is not injective. Choose \(p\neq q\) with \(I(p)=I(q)\). Then the \(p\)-th and \(q\)-th rows of the matrix \(A\) are equal, because for every column \(w\),
\[
A_{p,w}=X_{(I(p),\operatorname{castLE}_\eta(w))}
=
X_{(I(q),\operatorname{castLE}_\eta(w))}=A_{q,w}.
\]
Hence the determinant is zero, so its support is empty, contradicting \(m\in\operatorname{supp}(\mathcal M_{I,\eta})\). Thus \(I\) must be injective.

Now expand the determinant as a sum over permutations. Since \(m\) lies in the support of this finite sum, it lies in the support of at least one signed term
\[
\operatorname{sgn}(\pi)\prod_{i\in\mathrm{Fin}(s)}
X_{(I(\pi(i)),\operatorname{castLE}_\eta(i))}.
\]
The sign is a unit, so membership in the support of the signed term is equivalent to membership in the support of the corresponding product. By Lemma 15, for every \(\kappa\),
\[
P_\kappa(m)=\#\{p\in\mathrm{Fin}(s):\operatorname{val}(I(p))<\kappa\},
\]
and \(\mathcal T(m)=s\).

Because \(I\) is injective, it maps the set \(\{p\in\mathrm{Fin}(s):\operatorname{val}(I(p))<\kappa\}\) injectively into
\[
\{a\in\mathrm{Fin}(r):\operatorname{val}(a)<\kappa\}.
\]
Therefore
\[
P_\kappa(m)\le \#\{a\in\mathrm{Fin}(r):\operatorname{val}(a)<\kappa\}
=\min(r,\kappa)\le \kappa.
\]
On the other hand, \(\{p\in\mathrm{Fin}(s):\operatorname{val}(I(p))<\kappa\}\) is a subset of \(\mathrm{Fin}(s)\), so its cardinality is at most \(s\). Thus \(P_\kappa(m)\le s\) as well, and hence \(P_\kappa(m)\le\min(\kappa,s)\). The equality \(\mathcal T(m)=s\) is exactly Lemma 15. \(\square\)

## A shape-degree identity

For a vector \(\mathbf z:\mathrm{Fin}(K)\to\mathbb N\), define the shape degree at \(t\in\mathrm{Fin}(n)\) by
\[
\operatorname{shapeDeg}(\mathbf z,t)
=
\#\{k'\in\mathrm{Fin}(K):\operatorname{val}(t)<\mathbf z(k')\}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.sum_min_eq_shapeDeg -->
**Theorem 17 (Shape-degree identity).** Let \(n,K\) be natural numbers and let \(\mathbf z:\mathrm{Fin}(K)\to\mathbb N\) satisfy \(\mathbf z(k')\le n\) for every \(k'\in\mathrm{Fin}(K)\). Then for every \(q\in\mathbb N\),
\[
\sum_{k'\in\mathrm{Fin}(K)}\min(q,\mathbf z(k'))
=
\sum_{\substack{t\in\mathrm{Fin}(n)\\\operatorname{val}(t)<q}}
\operatorname{shapeDeg}(\mathbf z,t).
\]

**Proof.** Expand \(\operatorname{shapeDeg}\) as a sum of indicators:
\[
\operatorname{shapeDeg}(\mathbf z,t)
=
\sum_{k'\in\mathrm{Fin}(K)}
\mathbf 1_{\operatorname{val}(t)<\mathbf z(k')}.
\]
The right-hand side of the desired identity becomes
\[
\sum_{\substack{t\in\mathrm{Fin}(n)\\\operatorname{val}(t)<q}}
\sum_{k'\in\mathrm{Fin}(K)}
\mathbf 1_{\operatorname{val}(t)<\mathbf z(k')}.
\]
Interchanging the two finite sums gives
\[
\sum_{k'\in\mathrm{Fin}(K)}
\#\{t\in\mathrm{Fin}(n):
\operatorname{val}(t)<q
\text{ and }
\operatorname{val}(t)<\mathbf z(k')\}.
\]
The two inequalities on \(\operatorname{val}(t)\) are equivalent to
\[
\operatorname{val}(t)<\min(q,\mathbf z(k')).
\]
Since \(\mathbf z(k')\le n\), the minimum \(\min(q,\mathbf z(k'))\) is at most \(n\). The number of \(t\in\mathrm{Fin}(n)\) with \(\operatorname{val}(t)<L\) is exactly \(L\) whenever \(L\le n\). Hence the \(k'\)-th summand is \(\min(q,\mathbf z(k'))\). Summing over \(k'\) yields the claimed identity. The hypothesis \(\mathbf z(k')\le n\) is used precisely in this last counting step. \(\square\)
