---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/ColLexInitMinor.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies the determinant of a matrix of polynomial variables selected by a map \(I\)—the initial minor—and its behavior under the column-lexicographic monomial order. The first result gives the full permutation expansion of the initial minor. The second proves that a purely combinatorial inequality on exponent vectors, saying that every nonidentity row permutation produces a smaller exponent than the identity permutation, forces the initial minor to have degree the identity exponent and leading coefficient \(1\).

We fix notation. For natural numbers \(r,n,s\) with \(s\le n\), let \(x_{a,b}\) be polynomial variables for \(1\le a\le r\) and \(1\le b\le n\). For a map \(I:\{1,\ldots,s\}\to\{1,\ldots,r\}\), form the \(s\times s\) matrix
\[
M_I=(x_{I(p),q})_{p,q=1}^{s},
\]
where \(q\) on the right is viewed as an element of \(\{1,\ldots,n\}\) via \(s\le n\). The initial minor is \(D_I=\det M_I\). For a permutation \(\sigma\in S_s\), define the exponent vector
\[
v_\sigma=\sum_{q=1}^{s}\epsilon_{I(\sigma(q)),q},
\]
where \(\epsilon_{a,b}\) is the exponent vector with a single \(1\) at \((a,b)\) and zeros elsewhere. For an exponent vector \(\alpha\), write \(X^\alpha\) for the corresponding monomial. Let \(\prec_{\mathrm{col}}\) denote the column-lexicographic monomial order (lexicographic comparison of exponent vectors ordered column by column, and by row within each column), and let \(\deg_{\mathrm{col}}\) and \(\operatorname{lc}_{\mathrm{col}}\) denote the associated degree and leading coefficient.

<!-- lean: Formalism.GradedWeylDivisibility.lcminor_initMinor_eq -->
**Lemma 1 (Permutation expansion of the initial minor).** Let \(R\) be a commutative ring, let \(r,n,s\) be natural numbers with \(s\le n\), and let \(I:\{1,\ldots,s\}\to\{1,\ldots,r\}\). With \(D_I\) as above, one has
\[
D_I=\sum_{\sigma\in S_s}\operatorname{sgn}(\sigma)\,X^{v_\sigma},
\]
where the sign \(\operatorname{sgn}(\sigma)\in\{\pm1\}\) is interpreted in \(R\) through its integer value.

**Proof.** Expanding the determinant along rows gives
\[
D_I=\sum_{\sigma\in S_s}\operatorname{sgn}(\sigma)\prod_{q=1}^{s}x_{I(\sigma(q)),q}.
\]
The product is exactly the monomial \(X^{v_\sigma}\), because multiplication of monomials adds exponent vectors. Collecting terms yields the stated expansion. The inequality \(s\le n\) is used only to regard each \(q\in\{1,\ldots,s\}\) as a column index in \(\{1,\ldots,n\}\).

<!-- lean: Formalism.GradedWeylDivisibility.colLexInitMinor_of -->
**Theorem 2 (Column-lexicographic initial minors).** Assume the following minor exponent inequality: for every \(r,n,s\), every strictly increasing map \(I:\{1,\ldots,s\}\to\{1,\ldots,r\}\), every \(s\le n\), and every nonidentity permutation \(\sigma\in S_s\),
\[
v_\sigma\prec_{\mathrm{col}} v_{\operatorname{id}},
\]
where \(v_{\operatorname{id}}=\sum_{q=1}^{s}\epsilon_{I(q),q}\). Then for every nontrivial commutative ring \(R\), every \(r,n,s\), every strictly increasing \(I:\{1,\ldots,s\}\to\{1,\ldots,r\}\), and every \(s\le n\), the initial minor \(D_I\) satisfies
\[
\deg_{\mathrm{col}}(D_I)=v_{\operatorname{id}},
\qquad
\operatorname{lc}_{\mathrm{col}}(D_I)=1.
\]

**Proof.** By Lemma 1,
\[
D_I=X^{v_{\operatorname{id}}}+G,
\]
where
\[
G=\sum_{\substack{\sigma\in S_s\\ \sigma\ne\operatorname{id}}}\operatorname{sgn}(\sigma)\,X^{v_\sigma}.
\]
The identity permutation contributes the monomial \(X^{v_{\operatorname{id}}}\) with coefficient \(1\). By the assumed minor exponent inequality, every monomial occurring in \(G\) has exponent strictly smaller than \(v_{\operatorname{id}}\) in the column-lexicographic order. Since \(G\) is a finite sum, its degree is either below \(v_{\operatorname{id}}\) or \(G=0\). Nontriviality of \(R\) ensures that \(1\ne0\), so \(X^{v_{\operatorname{id}}}\) is a genuine monomial of degree \(v_{\operatorname{id}}\). Therefore the highest-degree term of \(D_I\) is \(X^{v_{\operatorname{id}}}\), and no term from \(G\) can contribute to its coefficient. Hence
\[
\deg_{\mathrm{col}}(D_I)=v_{\operatorname{id}},
\qquad
\operatorname{lc}_{\mathrm{col}}(D_I)=1.
\]
This is precisely the conclusion that the column-lexicographic initial minor has the identity exponent as degree and leading coefficient \(1\).
