---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/CompDeg.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves the component-degree bound for generic column addition in a multivariate polynomial ring. The central idea is that generic column addition of a weighted homogeneous component equals the corresponding weighted homogeneous component of the column-added polynomial (with the adjoined auxiliary variable given weight zero), and passing to a weighted homogeneous component cannot increase the degree in the auxiliary variable. Hence any bound on the auxiliary-variable degree after generic column addition is inherited by every weighted homogeneous component.

<!-- lean: Formalism.GradedWeylDivisibility.componentDegree -->
**Theorem 1 (Component-degree bound).** Let $B$ be a commutative ring, let $r$ and $n$ be natural numbers, and consider the polynomial ring $B[x_{a,b}]$ in variables indexed by $a\in\{0,\ldots,r-1\}$ and $b\in\{0,\ldots,n-1\}$. For column indices $l,j\in\{0,\ldots,n-1\}$, let $C_{l,j}:B[x_{a,b}]\to B[t,x_{a,b}]$ be the generic column-addition algebra homomorphism into the polynomial ring with one adjoined auxiliary indeterminate $t$, sending $x_{a,j}\mapsto x_{a,j}+t\,x_{a,l}$ and fixing $x_{a,b}$ for $b\ne j$. Let $\varepsilon_{a,b}$ denote the exponent vector with $1$ at $(a,b)$ and $0$ elsewhere, let $w_{l,j}$ be the two-column weight map sending $(a,j)\mapsto\varepsilon_{a,l}$ and $(a,b)\mapsto\varepsilon_{a,b}$ for $b\ne j$, and for each exponent vector $\omega$ on the variable set, let $\Pi_{l,j,\omega}$ denote the weighted homogeneous component of weight $\omega$ with respect to $w_{l,j}$. Write $\deg_t(P)$ for the degree of a polynomial $P\in B[t,x_{a,b}]$ in the auxiliary variable $t$. Then for every natural number $s$ and every polynomial $f\in B[x_{a,b}]$,
\[
\deg_t(C_{l,j}f)\le s
\quad\Longrightarrow\quad
\deg_t\bigl(C_{l,j}(\Pi_{l,j,\omega}f)\bigr)\le s .
\]

**Proof.** Extend the weight map $w_{l,j}$ to a weight map $\widetilde{w}_{l,j}$ on the variables of $B[t,x_{a,b}]$ by assigning weight $0$ to the auxiliary variable $t$ and weight $w_{l,j}(a,b)$ to each variable $x_{a,b}$, and let $\widetilde{\Pi}_{l,j,\omega}$ denote the weighted homogeneous component of weight $\omega$ with respect to $\widetilde{w}_{l,j}$. The imported commutation identity for generic column addition and weighted homogeneous components states that
\[
\widetilde{\Pi}_{l,j,\omega}(C_{l,j}f)
=
C_{l,j}(\Pi_{l,j,\omega}f).
\]
Moreover, passing to a weighted homogeneous component only retains a subset of monomials, so for every polynomial $p\in B[t,x_{a,b}]$,
\[
\deg_t\bigl(\widetilde{\Pi}_{l,j,\omega}p\bigr)\le \deg_t(p).
\]
Applying this inequality with $p=C_{l,j}f$ and rewriting via the commutation identity yields
\[
\deg_t\bigl(C_{l,j}(\Pi_{l,j,\omega}f)\bigr)
=
\deg_t\bigl(\widetilde{\Pi}_{l,j,\omega}(C_{l,j}f)\bigr)
\le
\deg_t(C_{l,j}f).
\]
Combining this with the hypothesis $\deg_t(C_{l,j}f)\le s$ gives
\[
\deg_t\bigl(C_{l,j}(\Pi_{l,j,\omega}f)\bigr)\le s,
\]
as claimed.
