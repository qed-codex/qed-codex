---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylRowGraded.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves the row-gradedness of the dual Weyl module: taking the row-homogeneous component of an element of the dual Weyl module again gives an element of the dual Weyl module. The central idea is that row-degree components do not disturb column homogeneity, while the column-addition relations defining the dual Weyl module are preserved because the auxiliary parameter used in a column addition has row weight zero and because the substituted variables remain row-homogeneous of the same row weights as the original variables.

Fix a commutative ring \(R\) and nonnegative integers \(r,n\). Let \(x_{i,j}\) be polynomial variables indexed by \(1\le i\le r\) and \(1\le j\le n\). For a monomial
\[
m=\prod_{i,j} x_{i,j}^{a_{i,j}},
\]
define its row-degree vector by
\[
\operatorname{rowdeg}(m)=\left(\sum_{j=1}^{n} a_{i,j}\right)_{i=1}^{r}
\]
and its column-degree vector by
\[
\operatorname{coldeg}(m)=\left(\sum_{i=1}^{r} a_{i,j}\right)_{j=1}^{n}.
\]

For \(\nu\in\mathbb N^n\), let \(D_{r,n}(\nu)\subseteq R[x_{i,j}]\) be the dual Weyl submodule consisting of those polynomials \(f\) such that:

1. every monomial occurring with nonzero coefficient in \(f\) has column-degree vector \(\nu\);
2. for every pair of columns \(l<j\), and with an auxiliary indeterminate \(t\), the polynomial \(f\) is unchanged under the substitution
\[
x_{i,j}\mapsto x_{i,j}+t\,x_{i,l}\qquad (1\le i\le r),
\]
leaving all other variables fixed.

Thus condition 2 says
\[
f\bigl(\ldots,x_{i,j}+t x_{i,l},\ldots\bigr)
=
f\bigl(\ldots,x_{i,j},\ldots\bigr)
\]
as a polynomial in the \(x_{i,j}\) and \(t\).

For \(\mu\in\mathbb N^r\), let \(f_\mu\) denote the \(\mu\)-th row-homogeneous component of \(f\): the sum of all monomials of \(f\) whose row-degree vector is \(\mu\). Equivalently, \(f_\mu\) is the weighted homogeneous component of \(f\) with respect to the row grading in which \(x_{i,j}\) has row weight the \(i\)-th standard basis vector.

We use the following elementary fact. Suppose an enlarged polynomial ring contains the original variables \(x_{i,j}\) together with possibly an extra variable \(t\), and assign \(t\) row weight \(0\) and each \(x_{i,j}\) its usual row weight. If a substitution \(F\) assigns to each variable \(x_{i,j}\) a row-homogeneous polynomial of the same row-degree vector as \(x_{i,j}\), then for every polynomial \(g\) and every \(\mu\),
\[
\operatorname{rowcomp}_{\mu}\bigl(g(F)\bigr)
=
\bigl(\operatorname{rowcomp}_{\mu}g\bigr)(F).
\]
Indeed, by linearity it suffices to check monomials. Since \(F\) is an \(R\)-algebra homomorphism sending each variable to a row-homogeneous polynomial of the same row degree, any monomial \(m\) of row degree \(\mu'\) is sent to a row-homogeneous polynomial \(m(F)\) of row degree \(\mu'\). Thus \(\operatorname{rowcomp}_\mu(m(F))\) equals \(m(F)\) if \(\mu'=\mu\) and \(0\) otherwise, which matches \((\operatorname{rowcomp}_\mu m)(F)\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylModuleRowGraded -->
**Theorem 1 (Row-gradedness of the dual Weyl module).** Let \(R\) be a commutative ring, let \(r,n\ge 0\), let \(\nu\in\mathbb N^n\), let \(\mu\in\mathbb N^r\), and let \(f\in R[x_{i,j}]\). If \(f\in D_{r,n}(\nu)\), then its row-homogeneous component \(f_\mu\) also belongs to \(D_{r,n}(\nu)\). Equivalently, the dual Weyl module is graded by row degree.

**Proof.** First consider the column-homogeneity condition. The component \(f_\mu\) is obtained from \(f\) by selecting those monomials whose row-degree vector is \(\mu\) and discarding the rest. Hence any monomial that occurs with nonzero coefficient in \(f_\mu\) already occurs with nonzero coefficient in \(f\). Since \(f\) is column-homogeneous of degree \(\nu\), every such monomial has column-degree vector \(\nu\). Therefore \(f_\mu\) is also column-homogeneous of degree \(\nu\).

Now fix columns \(l<j\). Let \(t\) be an auxiliary indeterminate of row weight \(0\), and let \(\Phi\) be the substitution
\[
\Phi(x_{i,j})=x_{i,j}+t\,x_{i,l},\qquad
\Phi(x_{i,k})=x_{i,k}\quad(k\ne j).
\]
Let \(\iota\) be the standard inclusion of the original variables into the enlarged ring, sending each \(x_{i,k}\) to itself. For every \((i,k)\), both \(\Phi(x_{i,k})\) and \(\iota(x_{i,k})\) are row-homogeneous of the same row weight as \(x_{i,k}\): when \(k=j\), the term \(x_{i,j}\) has row weight the \(i\)-th basis vector, and \(t x_{i,l}\) has the same row weight because \(t\) has weight \(0\) and \(x_{i,l}\) lies in row \(i\).

Since \(f\in D_{r,n}(\nu)\), the column-addition invariance gives
\[
f(\Phi)=f(\iota).
\]
Apply the \(\mu\)-th row component to both sides. By the auxiliary fact, taking row components commutes with both substitutions, because both \(\Phi\) and \(\iota\) send each variable to a row-homogeneous polynomial of the same row weight. Thus
\[
\operatorname{rowcomp}_{\mu}(f)(\Phi)
=
\operatorname{rowcomp}_{\mu}(f)(\iota).
\]
That is, \(f_\mu\) is unchanged under the substitution \(x_{i,j}\mapsto x_{i,j}+t x_{i,l}\). Since \(l<j\) was arbitrary, \(f_\mu\) satisfies all column-addition invariances. Together with the column-homogeneity proved above, this shows \(f_\mu\in D_{r,n}(\nu)\). Hence the dual Weyl module is row-graded. \(\square\)
