---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LCcompLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module studies a column-addition algebra homomorphism between multivariate polynomial rings and its interaction with weighted homogeneity. The central result is that weighted homogeneous components commute with this column-addition map. The proof proceeds by introducing an extended weight on a polynomial ring with one additional variable, showing that column addition sends polynomials homogeneous for the original pair-weight to polynomials homogeneous for the extended weight, and then comparing homogeneous components. The module also records two general facts about weighted components: a reconstruction formula from finitely many occurring weights, and a variable-wise degree bound for a weighted component.

Fix natural numbers $r$ and $n$, and let
\[
P=\operatorname{Fin} r\times \operatorname{Fin} n.
\]
For $p\in P$, write $p=(a,c)$ with row index $a\in \operatorname{Fin} r$ and column index $c\in \operatorname{Fin} n$. For each $s\in P$, let $\varepsilon_s$ be the standard basis vector of the free commutative monoid on $P$, so $\varepsilon_s$ is the finitely supported function $P\to\mathbb N$ taking value $1$ at $s$ and $0$ elsewhere.

Fix columns $l,j\in \operatorname{Fin} n$. The pair-weight map
\[
\beta_{l,j}:P\to (P\to_0\mathbb N)
\]
is defined by
\[
\beta_{l,j}(a,c)=
\begin{cases}
\varepsilon_{(a,l)}, & c=j,\\
\varepsilon_{(a,c)}, & c\neq j.
\end{cases}
\]
This is the weight that replaces a variable in column $j$ by the corresponding variable in column $l$.

<!-- lean: Formalism.GradedWeylDivisibility.lccompW -->
**Definition 1 (Extended weight).** Let $Q=\operatorname{Option} P=\{\star\}\sqcup\iota(P)$ be the disjoint union of a copy $\iota(P)$ of $P$ and one extra element $\star$ corresponding to the adjoined variable. The extended weight
\[
\gamma_{l,j}:Q\to (P\to_0\mathbb N)
\]
is defined by
\[
\gamma_{l,j}(\star)=0,\qquad
\gamma_{l,j}(\iota(p))=\beta_{l,j}(p).
\]
Thus the extra variable has weight $0$, while the variable indexed by $\iota(p)$ has weight $\beta_{l,j}(p)$.

For a commutative ring $B$, let $B[X_p:p\in P]$ be the polynomial ring in variables indexed by $P$, and let $B[Y,Z_p:p\in P]$ be the polynomial ring in variables indexed by $Q$, where $Y$ corresponds to $\star$ and $Z_p$ corresponds to $\iota(p)$. The column-addition homomorphism
\[
\Phi_{l,j}:B[X_p:p\in P]\to B[Y,Z_p:p\in P]
\]
is the $B$-algebra homomorphism defined on variables by
\[
\Phi_{l,j}(X_{(a,c)})=
\begin{cases}
Z_{(a,c)}+Y\,Z_{(a,l)}, & c=j,\\
Z_{(a,c)}, & c\neq j.
\end{cases}
\]
Equivalently, it sends each variable in column $j$ to the sum of the corresponding embedded variable and the extra variable times the variable in column $l$ of the same row.

In general, for a set of variables $\sigma$, an additive commutative monoid $M$, and a weight map $w:\sigma\to M$, a polynomial $f\in B[x_s:s\in\sigma]$ is weighted homogeneous of degree $\omega\in M$ with respect to $w$ if every exponent vector $d\in\operatorname{supp}(f)$ satisfies $\sum_{s\in\sigma} d(s)\,w(s)=\omega$.

<!-- lean: Formalism.GradedWeylDivisibility.lccomp_pairW_col -->
**Lemma 2 (Column evaluation of the pair weight).** For every row $a\in \operatorname{Fin} r$,
\[
\beta_{l,j}(a,l)=\varepsilon_{(a,l)}.
\]
Indeed, if $l=j$ then the first case of the definition applies and gives $\varepsilon_{(a,l)}$; if $l\neq j$ then the second case applies and again gives $\varepsilon_{(a,l)}$.

<!-- lean: Formalism.GradedWeylDivisibility.lccomp_image_var_homog -->
**Lemma 3 (Image of a variable is weighted homogeneous).** Let $B$ be a commutative ring. For every $p=(a,c)\in P$, the polynomial $\Phi_{l,j}(X_p)$ is weighted homogeneous of degree $\beta_{l,j}(p)$ with respect to the extended weight $\gamma_{l,j}$.

If $c\neq j$, then $\Phi_{l,j}(X_p)=Z_p$, whose weight is $\gamma_{l,j}(\iota(p))=\beta_{l,j}(p)$. If $c=j$, then
\[
\Phi_{l,j}(X_p)=Z_p+Y\,Z_{(a,l)}.
\]
The first summand $Z_p$ has weight $\beta_{l,j}(p)=\varepsilon_{(a,l)}$. The second summand is the product of $Y$, of weight $0$, and $Z_{(a,l)}$, whose weight is $\beta_{l,j}(a,l)=\varepsilon_{(a,l)}$ by Lemma 2; hence the product has weight $\varepsilon_{(a,l)}$. Both summands therefore have the same weight, so their sum is weighted homogeneous of degree $\beta_{l,j}(p)$.

<!-- lean: Formalism.GradedWeylDivisibility.lccomp_colAddGen_monomial_homog -->
**Lemma 4 (Image of a monomial is weighted homogeneous).** Let $B$ be a commutative ring. For every exponent vector $d:P\to_0\mathbb N$ and every coefficient $\alpha\in B$, the image under $\Phi_{l,j}$ of the monomial $\alpha X^d$ is weighted homogeneous of degree
\[
\sum_{p\in P} d(p)\,\beta_{l,j}(p)
\]
with respect to $\gamma_{l,j}$. Here $X^d=\prod_{p\in P}X_p^{d(p)}$.

The image is
\[
\Phi_{l,j}(\alpha X^d)=\alpha\prod_{p\in P}\Phi_{l,j}(X_p)^{d(p)}.
\]
By Lemma 3, each factor $\Phi_{l,j}(X_p)$ is weighted homogeneous of degree $\beta_{l,j}(p)$. Taking the $d(p)$-th power multiplies the degree by $d(p)$, and the product over $p$ adds the degrees. The constant coefficient $\alpha$ has degree $0$. Hence the total degree is $\sum_{p}d(p)\beta_{l,j}(p)$.

<!-- lean: Formalism.GradedWeylDivisibility.lccomp_colAddGen_homog -->
**Theorem 5 (Column addition preserves weighted homogeneity).** Let $B$ be a commutative ring, let $l,j\in \operatorname{Fin} n$, let $\omega:P\to_0\mathbb N$, and let $f\in B[X_p:p\in P]$. If $f$ is weighted homogeneous of degree $\omega$ with respect to $\beta_{l,j}$, then $\Phi_{l,j}(f)$ is weighted homogeneous of degree $\omega$ with respect to $\gamma_{l,j}$.

Write $f$ as the finite sum of its monomials,
\[
f=\sum_{d\in\operatorname{supp}(f)} \alpha_d X^d,
\]
where $\alpha_d$ is the coefficient of $X^d$. Since $f$ is $\beta_{l,j}$-homogeneous of degree $\omega$, every exponent vector $d$ occurring in the support of $f$ satisfies $\sum_p d(p)\beta_{l,j}(p)=\omega$. By Lemma 4, each image $\Phi_{l,j}(\alpha_d X^d)$ is $\gamma_{l,j}$-homogeneous of degree $\omega$. A finite sum of polynomials that are all weighted homogeneous of the same degree is again weighted homogeneous of that degree. Therefore $\Phi_{l,j}(f)$ is $\gamma_{l,j}$-homogeneous of degree $\omega$.

Now let $R$ be a commutative ring, let $\sigma$ be a set of variables, let $M$ be an additive commutative monoid, and let $w:\sigma\to M$ be a weight. For $\eta\in M$ and a polynomial $p\in R[x_s:s\in\sigma]$, the weighted homogeneous component $C_w^\eta(p)$ is the sum of all monomials of $p$ whose exponent vector $d$ satisfies $\sum_s d(s)w(s)=\eta$. Equivalently, its coefficient at a monomial $x^d$ is the coefficient of $x^d$ in $p$ when the weight of $d$ is $\eta$, and is $0$ otherwise.

<!-- lean: Formalism.GradedWeylDivisibility.lccomp_sum_components -->
**Theorem 6 (Reconstruction from weighted components).** Let $R$ be a commutative ring, let $\sigma$ be a set, let $M$ be an additive commutative monoid with decidable equality, let $w:\sigma\to M$, let $f\in R[x_s:s\in\sigma]$, and let $T\subseteq M$ be a finite set. Suppose that for every exponent vector $d$ in the support of $f$, the weight $\sum_s d(s)w(s)$ belongs to $T$. Then
\[
f=\sum_{\eta\in T} C_w^\eta(f).
\]
Indeed, compare coefficients at an arbitrary monomial $x^d$. The coefficient of $x^d$ in the right-hand side is the coefficient of $x^d$ in $f$ if the weight of $d$ lies in $T$, and is $0$ otherwise. If $d$ is in the support of $f$, the hypothesis guarantees that its weight lies in $T$. If $d$ is not in the support of $f$, then its coefficient in $f$ is already $0$, and the coefficient on the right is also $0$. Hence the two polynomials have the same coefficients.

We will use the following elementary property of weighted components: if a polynomial $q$ is weighted homogeneous of degree $\eta$ with respect to $w$, then $C_w^\eta(q)=q$ and $C_w^\theta(q)=0$ for every $\theta\neq\eta$. This follows directly from the coefficient description of $C_w^\theta$: all monomials of $q$ have weight $\eta$, so they are retained exactly by the component of degree $\eta$ and are discarded by every other component.

<!-- lean: Formalism.GradedWeylDivisibility.lccomp_component_colAddGen -->
**Theorem 7 (Weighted components commute with column addition).** Let $B$ be a commutative ring, let $l,j\in \operatorname{Fin} n$, let $\omega:P\to_0\mathbb N$, and let $f\in B[X_p:p\in P]$. Then
\[
C_{\gamma_{l,j}}^\omega\bigl(\Phi_{l,j}(f)\bigr)
=
\Phi_{l,j}\bigl(C_{\beta_{l,j}}^\omega(f)\bigr).
\]

Let $T$ be the finite set of weights $\sum_{p\in P} d(p)\,\beta_{l,j}(p)$ occurring for exponent vectors $d$ in the support of $f$. By Theorem 6,
\[
f=\sum_{\eta\in T} C_{\beta_{l,j}}^\eta(f).
\]
Applying the algebra homomorphism $\Phi_{l,j}$ and using its linearity gives
\[
\Phi_{l,j}(f)=\sum_{\eta\in T}\Phi_{l,j}\bigl(C_{\beta_{l,j}}^\eta(f)\bigr).
\]
By Theorem 5, each summand $\Phi_{l,j}(C_{\beta_{l,j}}^\eta(f))$ is $\gamma_{l,j}$-homogeneous of degree $\eta$. Therefore, by the elementary property of weighted components, its $\gamma_{l,j}$-component of degree $\omega$ is itself when $\eta=\omega$ and is $0$ when $\eta\neq\omega$. Hence
\[
C_{\gamma_{l,j}}^\omega\bigl(\Phi_{l,j}(f)\bigr)
=
\sum_{\substack{\eta\in T\\ \eta=\omega}}
\Phi_{l,j}\bigl(C_{\beta_{l,j}}^\eta(f)\bigr).
\]
If $\omega\in T$, this is exactly $\Phi_{l,j}(C_{\beta_{l,j}}^\omega(f))$. If $\omega\notin T$, then no monomial of $f$ has $\beta_{l,j}$-weight $\omega$, so $C_{\beta_{l,j}}^\omega(f)=0$; the sum above is empty, so the left-hand side is also $0$. Thus the equality holds in all cases.

<!-- lean: Formalism.GradedWeylDivisibility.lccomp_degreeOf_component_le -->
**Theorem 8 (Degree bound for weighted components).** Let $R$ be a commutative ring, let $\sigma$ be a set, let $M$ be an additive commutative monoid, let $w:\sigma\to M$, let $\theta\in M$, let $p\in R[x_s:s\in\sigma]$, and let $i\in\sigma$. Let $\deg_i(q)$ denote the largest exponent of $x_i$ among the monomials of a polynomial $q$, with the zero polynomial assigned degree $0$. Then
\[
\deg_i\bigl(C_w^\theta(p)\bigr)\leq \deg_i(p).
\]
Let $d$ be an exponent vector in the support of $C_w^\theta(p)$. By the coefficient formula for the weighted component, the coefficient of $x^d$ in $C_w^\theta(p)$ is nonzero only if the weight of $d$ is $\theta$, and in that case it equals the coefficient of $x^d$ in $p$. Hence $d$ is in the support of $p$. Therefore $d(i)\leq \deg_i(p)$ by the definition of $\deg_i(p)$. Taking the supremum over all monomials occurring in $C_w^\theta(p)$ gives $\deg_i(C_w^\theta(p))\leq \deg_i(p)$. If the component is zero, the left-hand side is $0$, so the inequality is immediate.
