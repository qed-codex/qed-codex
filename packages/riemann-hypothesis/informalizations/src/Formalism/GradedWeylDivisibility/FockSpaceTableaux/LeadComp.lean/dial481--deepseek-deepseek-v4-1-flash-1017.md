---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LeadComp.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the leading-component theorem for multivariate polynomials under the column-lex monomial order. It says that if one takes the weighted homogeneous component of a polynomial whose weight is the weight of its leading monomial, then that component has the same leading monomial as the original polynomial. The central idea is that the leading monomial survives in this selected component, while every other monomial in the component was already present in the original polynomial and hence cannot dominate it.

Fix natural numbers \(r,n\), a commutative ring \(A\), an additive commutative monoid \(G\), and a weight map \(w:\{1,\dots,r\}\times\{1,\dots,n\}\to G\). For an exponent vector \(\alpha\) on the variables \(X_{i,j}\), define its weight by \(\operatorname{wt}_w(\alpha)=\sum_{i,j}\alpha_{i,j}w_{i,j}\in G\), where \(\alpha_{i,j}w_{i,j}\) denotes the \(\alpha_{i,j}\)-fold sum of \(w_{i,j}\) in \(G\). For \(\eta\in G\), the weighted homogeneous component of a polynomial \(f\) of weight \(\eta\) is the sum of all monomial terms of \(f\) whose exponent vector has weight \(\eta\). Order the variable indices in column-major order via the bijection \(\kappa(i,j)=(i-1)+r(j-1)\in\{0,\dots,rn-1\}\) (so column \(1\) precedes column \(2\), and within each column rows are ordered \(1,\dots,r\)). The column-lex monomial order \(\preceq\) on exponent vectors is the lexicographic order induced by \(\kappa\): for distinct exponent vectors \(\alpha,\beta\), we have \(\alpha\prec\beta\) if and only if at the least index \(k=\kappa(i,j)\) where \(\alpha_{i,j}\ne\beta_{i,j}\), we have \(\alpha_{i,j}<\beta_{i,j}\). For a polynomial \(h\), let \(\operatorname{lead}(h)\) be its leading exponent vector with respect to \(\preceq\), defined as the maximum exponent vector in the support of \(h\) when \(h\ne0\), and \(\operatorname{lead}(0)=0\).

<!-- lean: Formalism.GradedWeylDivisibility.leadingComponent -->
**Theorem 1 (Leading component).** Let \(f\) be a polynomial in the variables \(X_{i,j}\) with coefficients in \(A\). If \(f=0\), the assertion is immediate. If \(f\neq0\), put \(\delta=\operatorname{lead}(f)\) and \(\eta=\operatorname{wt}_w(\delta)\). Let \(g\) be the weighted homogeneous component of \(f\) of weight \(\eta\). Then \(\operatorname{lead}(g)=\delta\).

*Proof.* Assume \(f\neq0\). By definition of the leading exponent, the coefficient of the monomial \(X^\delta\) in \(f\) is nonzero. The component \(g\) keeps exactly the monomial terms whose weight is \(\eta\); since the monomial \(X^\delta\) has weight \(\eta\), its coefficient in \(g\) is the same nonzero coefficient as in \(f\). Hence \(\delta\) occurs in \(g\), so \(g\neq0\) and \(\delta\preceq\operatorname{lead}(g)\), because the leading exponent of a nonzero polynomial is at least every exponent occurring in its support.

Conversely, let \(\epsilon=\operatorname{lead}(g)\). Since \(g\neq0\), the monomial \(X^\epsilon\) has nonzero coefficient in \(g\). Every monomial term of \(g\) is a monomial term of \(f\) of weight \(\eta\); therefore \(X^\epsilon\) has nonzero coefficient in \(f\). Thus \(\epsilon\) occurs in \(f\), and by the defining property of the leading exponent \(\delta=\operatorname{lead}(f)\), we have \(\epsilon\preceq\delta\). Combining the two inequalities gives \(\delta\preceq\epsilon\preceq\delta\). Since \(\preceq\) is a linear order, \(\epsilon=\delta\), that is, \(\operatorname{lead}(g)=\delta\). This proves the theorem.
