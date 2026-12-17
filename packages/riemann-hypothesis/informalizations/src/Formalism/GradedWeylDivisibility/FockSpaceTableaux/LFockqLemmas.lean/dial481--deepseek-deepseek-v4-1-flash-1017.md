---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LFockqLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $\sigma$ be an index set. Write a multivariate polynomial over $\mathbb Q$ as a finite formal sum $F=\sum_a F_a X^a$, where $a:\sigma\to\mathbb N$ is finitely supported and $F_a\in\mathbb Q$. For such an exponent vector $a$, put
$$ \operatorname{fin}(a)=\{k\in\sigma : a(k)\neq 0\} $$
and define the weight
$$ W(a)=\prod_{k\in\operatorname{fin}(a)} a(k)!, $$
viewed as a positive rational number. Let $\operatorname{Exp}(F)=\{a : F_a\neq 0\}$ be the finite set of exponent vectors occurring in $F$. Define the rational weighted coefficient pairing
$$ \langle F,G\rangle
   =\sum_{a\in\operatorname{Exp}(F)} F_a\,G_a\,W(a). $$
This finite weighted pairing is the central object. The main results show that its defining sum can be enlarged to any finite set containing the exponent support of the first polynomial, that it is symmetric, that it is strictly positive on the diagonal away from zero, and that it is additive and rational-homogeneous in its first argument. By symmetry, the additivity and homogeneity also hold in the second argument.

**Lemma (enlarging the summation set).** Let $S$ be a finite set of finitely supported exponent vectors such that $\operatorname{Exp}(F)\subseteq S$. Then
$$ \langle F,G\rangle
   =\sum_{a\in S} F_a\,G_a\,W(a). $$
The inclusion hypothesis is used precisely to view the defining sum over $\operatorname{Exp}(F)$ as a sub-sum of the sum over $S$. For every $a\in S\setminus \operatorname{Exp}(F)$, the coefficient $F_a$ is zero by definition of $\operatorname{Exp}(F)$, so the extra terms vanish.

**Proposition (symmetry).** For all polynomials $F,G$,
$$ \langle F,G\rangle=\langle G,F\rangle. $$
Apply the enlargement lemma to both sides with the common finite set $S=\operatorname{Exp}(F)\cup\operatorname{Exp}(G)$. Both sums then run over the same finite set, and for each $a$ the summands satisfy
$$ F_a\,G_a\,W(a)=G_a\,F_a\,W(a) $$
by commutativity of multiplication in $\mathbb Q$.

**Proposition (strict positivity on the diagonal).** If $F\neq 0$, then
$$ 0<\langle F,F\rangle. $$
The hypothesis $F\neq 0$ implies that $\operatorname{Exp}(F)$ is nonempty. For each $a\in\operatorname{Exp}(F)$, the coefficient $F_a$ is nonzero, so $F_a^2>0$ in $\mathbb Q$. Also $W(a)>0$, because it is a product of positive factorials, with the empty product equal to $1$. Hence every summand
$$ F_a^2\,W(a) $$
is strictly positive. A finite sum of strictly positive rational numbers over a nonempty index set is strictly positive.

**Proposition (additivity in the first argument).** For all polynomials $F,F',G$,
$$ \langle F+F',G\rangle
   =\langle F,G\rangle+\langle F',G\rangle. $$
Let $S=\operatorname{Exp}(F)\cup\operatorname{Exp}(F')$. The exponent support of $F+F'$ is contained in $S$, because a coefficient of $F+F'$ can be nonzero only if at least one of the corresponding coefficients of $F$ and $F'$ is nonzero. Apply the enlargement lemma to $\langle F+F',G\rangle$, $\langle F,G\rangle$, and $\langle F',G\rangle$ with this common finite set $S$. For each $a\in S$, the coefficient of $F+F'$ at $a$ is $F_a+F'_a$, so the summand is
$$ (F_a+F'_a)G_aW(a)
   =F_aG_aW(a)+F'_aG_aW(a). $$
Summing over $S$ gives the asserted identity.

**Proposition (homogeneity in the first argument).** For every $c\in\mathbb Q$ and all polynomials $F,G$,
$$ \langle cF,G\rangle=c\,\langle F,G\rangle. $$
The exponent support of $cF$ is contained in $\operatorname{Exp}(F)$, with equality when $c\neq 0$ and with empty support when $c=0$. Apply the enlargement lemma to both sides with the finite set $S=\operatorname{Exp}(F)$. For each $a\in S$, the coefficient of $cF$ at $a$ is $cF_a$, so
$$ (cF_a)G_aW(a)=c\bigl(F_aG_aW(a)\bigr). $$
Factoring the rational scalar $c$ out of the finite sum yields the result. This argument includes the case $c=0$.
