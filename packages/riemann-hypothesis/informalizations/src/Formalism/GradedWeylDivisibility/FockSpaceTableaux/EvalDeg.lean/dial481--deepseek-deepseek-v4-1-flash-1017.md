---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/EvalDeg.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is an evaluation-degree bound. Let \(B\) be a commutative ring, let \(\tau\) be a type of variables equipped with decidable equality, and let \(x,y,c\in\tau\) be pairwise distinct. Write \(B[\tau]\) for the polynomial ring over \(B\) in the variables \(X_v\) for \(v\in\tau\), and let \(\deg_v(q)\) denote the degree of a polynomial \(q\) in the variable \(X_v\), with the convention that the zero polynomial has degree \(0\) in every variable. Consider the substitution homomorphism \(\varphi:B[\tau]\to B[\tau]\) determined on variables by
\[
\varphi(X_x)=1,\qquad \varphi(X_y)=-X_c,\qquad \varphi(X_v)=X_v \quad (v\notin\{x,y\}).
\]
Then for every \(p\in B[\tau]\),
\[
\deg_c(\varphi(p))\le \deg_c(p)+\deg_y(p).
\]
The central idea is that the only ways the \(c\)-degree can increase are the replacement of \(y\) by \(-X_c\), which costs at most one power of \(c\) per occurrence of \(y\), and the fact that \(c\) itself is fixed, which is already measured by \(\deg_c(p)\). The argument is purely algebraic and works over an arbitrary commutative ring.

<!-- lean: Formalism.GradedWeylDivisibility.evalDegree -->
**Theorem 1 (Evaluation degree bound).** Let \(B\) be a commutative ring, let \(\tau\) be a type of variables with decidable equality, and let \(x,y,c\in\tau\) satisfy \(x\ne y\), \(x\ne c\), and \(y\ne c\). Define \(\varphi:B[\tau]\to B[\tau]\) by \(\varphi(X_x)=1\), \(\varphi(X_y)=-X_c\), and \(\varphi(X_v)=X_v\) for every \(v\notin\{x,y\}\). Then for every \(p\in B[\tau]\),
\[
\deg_c(\varphi(p))\le \deg_c(p)+\deg_y(p).
\]

**Proof.** If \(p=0\), then \(\varphi(p)=0\) and the inequality is immediate. Otherwise write
\[
p=\sum_{\alpha\in S} a_\alpha X^\alpha,
\]
where \(S\) is the support of \(p\) and each \(a_\alpha\) is nonzero. For a fixed exponent vector \(\alpha\in S\), the image of the monomial \(a_\alpha X^\alpha\) is
\[
a_\alpha\prod_{v\in\tau}\varphi(X_v)^{\alpha_v}.
\]
The \(c\)-degree of a product is at most the sum of the \(c\)-degrees of its factors, counted with multiplicity, and the coefficient \(a_\alpha\) cannot increase the \(c\)-degree. Hence
\[
\deg_c\bigl(a_\alpha\varphi(X^\alpha)\bigr)
\le \sum_{v\in\tau}\alpha_v\deg_c(\varphi(X_v)).
\]
For every variable \(v\in\tau\), we have
\[
\deg_c(\varphi(X_v))\le \mathbf{1}_{v=y}+\mathbf{1}_{v=c}.
\]
Indeed, if \(v=x\) then \(\varphi(X_x)=1\), which has \(c\)-degree \(0\); if \(v\ne x\) and \(v=y\) then \(\varphi(X_y)=-X_c\), which has \(c\)-degree \(\deg_c(X_c)\le 1\) (equal to \(0\) in the zero ring and \(1\) otherwise); and if \(v\notin\{x,y\}\) then \(\varphi(X_v)=X_v\), which has \(c\)-degree \(0\) when \(v\ne c\) and at most \(1\) when \(v=c\). Therefore
\[
\deg_c\bigl(a_\alpha\varphi(X^\alpha)\bigr)\le \alpha_y+\alpha_c.
\]
Since \(\alpha\) belongs to the support of \(p\), we have \(\alpha_y\le \deg_y(p)\) and \(\alpha_c\le \deg_c(p)\). Thus every monomial summand in \(\varphi(p)\) has \(c\)-degree at most \(\deg_y(p)+\deg_c(p)\). The \(c\)-degree of a finite sum is at most the maximum of the \(c\)-degrees of its summands, so the same bound holds for \(\varphi(p)\). Hence
\[
\deg_c(\varphi(p))\le \deg_c(p)+\deg_y(p).
\]
This proves the theorem.
