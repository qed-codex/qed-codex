---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockWeightOrth.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the Fock orthogonality of weighted-homogeneous polynomials whose weights are distinct. The central idea is support separation: a nonzero coefficient of a polynomial homogeneous of weight $\mu$ forces the weighted degree of its exponent vector to be $\mu$; if the same monomial appeared with nonzero coefficient in a polynomial homogeneous of a different weight $\nu$, the two weights would be equal. Since the Fock pairing is coefficientwise, no monomial can contribute to the pairing of two such polynomials.

Let $\sigma$ be an index set and let $M$ be an additive commutative monoid. A weight function $w:\sigma\to M$ assigns to each variable $X_i$ a weight $w(i)$. For a finitely supported exponent vector $m=(m_i)$ with $m_i\in\mathbb N$, define the weighted degree
\[
\operatorname{wt}_w(m)=\sum_{i\in\sigma} m_i w(i),
\]
a finite sum because $m$ has finite support. For a polynomial $F=\sum_m F_m X^m$ with complex coefficients, say that $F$ is weighted homogeneous of weight $\mu\in M$ if every exponent $m$ with $F_m\neq 0$ satisfies $\operatorname{wt}_w(m)=\mu$. The Fock pairing on complex polynomials is defined by
\[
\langle F,G\rangle_{\mathrm F}
=
\sum_{m\in\operatorname{supp}(F)} F_m\,\overline{G_m}\prod_{i\in\operatorname{supp}(m)} m_i!.
\]
In particular, each summand indexed by \(m\) contains \(\overline{G_m}\) as a factor.

<!-- lean: Formalism.GradedWeylDivisibility.fischerInnerWeightOrthogonal_holds -->
**Theorem (Fock orthogonality of distinct weighted components).** Let $\sigma$ be an index set, let $M$ be an additive commutative monoid, and let $w:\sigma\to M$ be a weight function. Let $\mu,\nu\in M$ with $\mu\neq\nu$. If $F$ is weighted homogeneous of weight $\mu$ and $G$ is weighted homogeneous of weight $\nu$, then the Fock pairing of $F$ and $G$ is zero.

Proof. Expand the Fock pairing as the finite sum over exponent vectors $m$ in the support of $F$. Fix such an $m$. By definition of support, $F_m\neq 0$, so weighted homogeneity of $F$ gives $\operatorname{wt}_w(m)=\mu$. Suppose for contradiction that $G_m\neq 0$. Then weighted homogeneity of $G$ gives $\operatorname{wt}_w(m)=\nu$. Combining these equalities yields $\mu=\nu$, contradicting the hypothesis $\mu\neq\nu$. Hence $G_m=0$. Therefore the Fock summand indexed by $m$ has the coefficient of $G$ at $m$, up to complex conjugation, as a factor, so it is zero. All summands vanish, and the total Fock pairing is zero. This proves the asserted orthogonality property for all choices of the data.
